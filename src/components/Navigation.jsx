import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const CursorEffectsToggle = ({ enabled, onToggle }) => (
  <button
    type="button"
    role="switch"
    aria-checked={enabled}
    aria-label="Cursor effects"
    title="Cursor effects"
    onClick={onToggle}
    className="inline-flex items-center gap-1 rounded-full border border-pink-200 bg-white p-1 text-gray-700 transition-colors hover:bg-pink-50 sm:gap-2 sm:p-1.5 lg:px-3 lg:py-2"
  >
    <span className="text-xs font-medium sm:text-sm">Cursor effects</span>
    <span
      className={`relative inline-flex h-4 w-7 items-center rounded-full transition-colors sm:h-5 sm:w-8 ${
        enabled ? 'bg-pink-400' : 'bg-gray-300'
      }`}
      aria-hidden="true"
    >
      <span
        className={`absolute left-0.5 h-3 w-3 rounded-full bg-white shadow-sm transition-transform sm:h-4 sm:w-4 ${
          enabled ? 'translate-x-3' : 'translate-x-0'
        }`}
      />
    </span>
  </button>
);

const Navigation = ({
  isScrolled,
  activeSection,
  scrollToSection,
  cursorEffectsEnabled,
  onToggleCursorEffects
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = ['home', 'about', 'skills', 'projects', 'education', 'experience', 'contact'];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'
    }`}>
      <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">LY</span>
            </div>
            <span className="text-lg font-semibold text-gray-900 sm:text-xl">Lee Yu Xuan</span>
          </div>
          
          <div className="hidden lg:mr-40 lg:flex items-center gap-1">
            {menuItems.map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`px-2 py-2 rounded-lg transition-all duration-200 capitalize text-sm font-medium ${
                  activeSection === item
                    ? 'text-pink-500 bg-pink-50'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
              className="p-2 text-gray-700 hover:bg-gray-100 rounded-lg"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <CursorEffectsToggle
              enabled={cursorEffectsEnabled}
              onToggle={onToggleCursorEffects}
            />
          </div>
        </div>
      </div>

      <div className="absolute right-6 top-1/2 hidden -translate-y-1/2 lg:block">
        <CursorEffectsToggle
          enabled={cursorEffectsEnabled}
          onToggle={onToggleCursorEffects}
        />
      </div>

      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100">
          <div className="px-6 py-4 space-y-1">
            {menuItems.map((item) => (
              <button
                key={item}
                onClick={() => {
                  scrollToSection(item);
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-3 rounded-lg capitalize text-gray-700 hover:bg-pink-50 hover:text-pink-500 transition-colors"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;