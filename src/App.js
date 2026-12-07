import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import EducationExperienceSection from './components/EducationExperienceSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ScrapbookCursor from './components/ScrapbookCursor';

const App = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [cursorEffectsEnabled, setCursorEffectsEnabled] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = ['home', 'about', 'skills', 'projects', 'education', 'experience', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) return undefined;

    const sections = document.querySelectorAll('#about, #skills, #projects, #education, #contact, footer');
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('section-reveal-pending');
          entry.target.classList.add('section-revealed');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    sections.forEach((section) => {
      section.classList.add('section-reveal-pending');
      observer.observe(section);
    });

    return () => {
      observer.disconnect();
      sections.forEach((section) => {
        section.classList.remove('section-reveal-pending', 'section-revealed');
      });
    };
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation 
        isScrolled={isScrolled} 
        activeSection={activeSection} 
        scrollToSection={scrollToSection} 
        cursorEffectsEnabled={cursorEffectsEnabled}
        onToggleCursorEffects={() => setCursorEffectsEnabled((enabled) => !enabled)}
      />
      
      <HeroSection scrollToSection={scrollToSection} />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <EducationExperienceSection />
      <ContactSection />
      <Footer />
      {cursorEffectsEnabled && <ScrapbookCursor />}
    </div>
  );
};

export default App;
