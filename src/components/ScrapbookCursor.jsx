import React, { useEffect, useRef } from 'react';
import { Pencil } from 'lucide-react';

const TRAIL_DURATION = 160;
const MAX_TRAIL_POINTS = 48;

const ScrapbookCursor = () => {
  const canvasRef = useRef(null);
  const pencilRef = useRef(null);

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return undefined;

    const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!hasFinePointer || prefersReducedMotion) return undefined;

    const canvas = canvasRef.current;
    const pencil = pencilRef.current;
    const context = canvas.getContext('2d');

    if (!context) return undefined;

    let pixelRatio = 1;
    let previousPoint = null;
    let points = [];
    let animationFrame = null;

    const resizeCanvas = () => {
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * pixelRatio);
      canvas.height = Math.round(window.innerHeight * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const drawTrail = () => {
      animationFrame = null;
      const now = performance.now();
      points = points.filter((point) => now - point.time < TRAIL_DURATION);
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      context.lineWidth = 10;
      context.lineCap = 'round';
      context.lineJoin = 'round';

      if (points.length > 1) {
        context.globalAlpha = (1 - (now - points[points.length - 1].time) / TRAIL_DURATION) * 0.65;
        context.strokeStyle = '#ffd2e1';
        context.beginPath();
        context.moveTo(points[0].x, points[0].y);

        for (let index = 1; index < points.length - 1; index += 1) {
          const midpoint = {
            x: (points[index].x + points[index + 1].x) / 2,
            y: (points[index].y + points[index + 1].y) / 2
          };
          context.quadraticCurveTo(points[index].x, points[index].y, midpoint.x, midpoint.y);
        }

        const lastPoint = points[points.length - 1];
        context.lineTo(lastPoint.x, lastPoint.y);
        context.stroke();
      }

      context.globalAlpha = 1;

      if (points.length > 1) {
        animationFrame = window.requestAnimationFrame(drawTrail);
      }
    };

    const handlePointerMove = (event) => {
      if (event.pointerType === 'touch') return;

      const point = { x: event.clientX, y: event.clientY };
      const dx = previousPoint ? point.x - previousPoint.x : 0;
      const dy = previousPoint ? point.y - previousPoint.y : 0;

      pencil.style.opacity = '1';
      pencil.style.transform = `translate3d(${point.x - 2}px, ${point.y - 22}px, 0)`;

      if (previousPoint && (dx !== 0 || dy !== 0)) {
        const time = performance.now();
        if (points.length === 0) points.push({ ...previousPoint, time });
        points.push({ ...point, time });
        if (points.length > MAX_TRAIL_POINTS) points.shift();
        if (animationFrame === null) {
          animationFrame = window.requestAnimationFrame(drawTrail);
        }
      }

      previousPoint = point;
    };

    const hidePencil = () => {
      previousPoint = null;
      points = [];
      pencil.style.opacity = '0';
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = null;
      }
    };

    resizeCanvas();
    document.body.classList.add('scrapbook-pencil-active');
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('blur', hidePencil);
    document.documentElement.addEventListener('mouseleave', hidePencil);

    return () => {
      document.body.classList.remove('scrapbook-pencil-active');
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('blur', hidePencil);
      document.documentElement.removeEventListener('mouseleave', hidePencil);
      if (animationFrame !== null) window.cancelAnimationFrame(animationFrame);
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="scrapbook-ink-layer" aria-hidden="true" />
      <Pencil ref={pencilRef} className="scrapbook-pencil" size={24} aria-hidden="true" />
    </>
  );
};

export default ScrapbookCursor;
