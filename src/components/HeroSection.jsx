import React, { useState } from 'react';
import { Github, Linkedin, Mail, Sparkles, Star } from 'lucide-react';
import profilePic from '../assets/profile.jpg';

const HeroSection = ({ scrollToSection }) => {
  const [isHovering, setIsHovering] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);

  const handleSpinKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setIsSpinning(true);
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20 relative overflow-hidden">
      <div className="hero-aura hero-aura-one" aria-hidden="true"></div>
      <div className="hero-aura hero-aura-two" aria-hidden="true"></div>
      <div className="hero-aura hero-aura-three" aria-hidden="true"></div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Profile picture with scrapbook-style motion */}
        <div className="mb-8 relative">
          <div 
            className="profile-photo-interaction relative w-48 h-64 md:w-56 md:h-72 mx-auto mb-6 cursor-pointer"
            role="button"
            tabIndex={0}
            aria-label="Spin the profile Polaroid"
            onClick={() => setIsSpinning(true)}
            onKeyDown={handleSpinKeyDown}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            <div
              className={`profile-polaroid-frame${isSpinning ? ' is-spinning' : ''}`}
              onAnimationEnd={() => setIsSpinning(false)}
            >
              <div className="profile-polaroid-photo">
                <img 
                  src={profilePic} 
                  alt="Yu Xuan" 
                  className="profile-polaroid-image"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = '<div class="w-full h-full flex items-center justify-center bg-gradient-to-br from-pink-400 to-purple-400"><span class="text-white text-4xl font-bold">YX</span></div>';
                  }}
                />
              </div>
              <p className="profile-polaroid-caption">
                <span className="profile-polaroid-caption-copy">
                  <span className="profile-polaroid-quote profile-polaroid-quote-open">“</span>
                  Curiosity into code.
                  <span className="profile-polaroid-quote profile-polaroid-quote-close">”</span>
                </span>
              </p>
            </div>

            {/* Doodle effects on hover */}
            {isHovering && (
              <>
                <Sparkles
                  className="profile-sticker profile-sticker-sparkles"
                  size={24}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <Star
                  className="profile-sticker profile-sticker-star"
                  size={16}
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </>
            )}
          </div>
        </div>
        
        <h1 className="hero-title text-5xl md:text-7xl mb-6 text-gray-900">
          Hi, I'm <span className="text-pink-500">Yu Xuan</span>.
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-600 mb-4 animate-fade-in">
          Software Engineering Student
        </p>
        
        <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-12 animate-fade-in-delay">
          I build thoughtful, reliable applications with clean, user-focused design.
          <br />
        </p>
        
        <div className="flex flex-wrap justify-center gap-4 mb-20 animate-fade-in-delay-2">
          <a href="https://github.com/buttoboo" target="_blank" rel="noopener noreferrer" 
             className="group flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition-all hover:scale-105 hover:shadow-lg">
            <Github size={20} className="group-hover:rotate-12 transition-transform" />
            <span>GitHub</span>
          </a>
          <a href="https://www.linkedin.com/in/lee-yu-xuan/" target="_blank" rel="noopener noreferrer"
             className="group flex items-center gap-2 px-6 py-3 bg-pink-500 text-white rounded-lg font-medium hover:bg-pink-600 transition-all hover:scale-105 hover:shadow-lg">
            <Linkedin size={20} className="group-hover:rotate-12 transition-transform" />
            <span>LinkedIn</span>
          </a>
          <a href="mailto:nicoleleeyuxuan@gmail.com"
             className="group flex items-center gap-2 px-6 py-3 border-2 border-gray-200 text-gray-700 rounded-lg font-medium hover:border-pink-500 hover:text-pink-500 transition-all hover:scale-105">
            <Mail size={20} className="group-hover:rotate-12 transition-transform" />
            <span>Email</span>
          </a>
        </div>

        <button
          onClick={() => scrollToSection('about')}
          className="text-gray-400 hover:text-pink-500 transition-colors animate-bounce-slow"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-sm">Scroll to explore</span>
            <div className="w-6 h-10 border-2 border-gray-300 rounded-full flex items-center justify-center hover:border-pink-500 transition-colors">
              <div className="w-1 h-2 bg-gray-400 rounded-full animate-bounce"></div>
            </div>
          </div>
        </button>
      </div>

    </section>
  );
};

export default HeroSection;