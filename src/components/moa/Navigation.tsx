'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RippleButton } from './RippleButton';

const sections = [
  { id: 'home', label: 'Home' },
  { id: 'why', label: 'Why' },
  { id: 'retail', label: 'Retail' },
  { id: 'luxury', label: 'Luxury' },
  { id: 'dining', label: 'Dining' },
  { id: 'attractions', label: 'Attractions' },
  { id: 'events', label: 'Events' },
  { id: 'map', label: 'Map' },
  { id: 'feed', label: 'Feed' },
  { id: 'contact', label: 'Contact' },
];

export function Navigation() {
  const [activeSection, setActiveSection] = useState('home');
  const [showNav, setShowNav] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [hoveredDot, setHoveredDot] = useState<string | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkDesktop = () => setIsDesktop(window.innerWidth >= 1024);
    checkDesktop();
    window.addEventListener('resize', checkDesktop);
    return () => window.removeEventListener('resize', checkDesktop);
  }, []);

  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY;

    if (currentScrollY > lastScrollY && currentScrollY > 100) {
      setShowNav(false);
    } else {
      setShowNav(true);
    }
    setLastScrollY(currentScrollY);

    // Update active section based on scroll position
    for (let i = sections.length - 1; i >= 0; i--) {
      const el = document.getElementById(sections[i].id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 200) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    }
  }, [lastScrollY]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Bar */}
      <AnimatePresence>
        {showNav && (
          <motion.header
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -80, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 left-0 z-40 w-full backdrop-blur-xl bg-[#0A0A1A]/70 border-b border-white/5"
          >
            <div className="flex items-center justify-between px-6 md:px-10 py-4">
              <button
                onClick={() => scrollTo('home')}
                className="font-heading text-sm font-semibold tracking-[0.2em] text-white hover:text-moa-primary-light transition-colors"
              >
                MALL OF AMERICA
              </button>
              <RippleButton onClick={() => scrollTo('contact')} className="text-xs px-6 py-2.5">
                Get in Touch
              </RippleButton>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Side Dots Navigation */}
      {isDesktop && (
        <nav className="fixed right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center gap-3">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => scrollTo(section.id)}
              onMouseEnter={() => setHoveredDot(section.id)}
              onMouseLeave={() => setHoveredDot(null)}
              className="group relative flex items-center"
              aria-label={`Navigate to ${section.label}`}
            >
              <span
                className={`absolute right-8 whitespace-nowrap text-xs font-medium tracking-wider uppercase transition-all duration-300 ${
                  hoveredDot === section.id
                    ? 'opacity-100 translate-x-0'
                    : 'opacity-0 translate-x-2'
                } ${activeSection === section.id ? 'text-moa-primary-light' : 'text-moa-text-muted'}`}
              >
                {section.label}
              </span>
              <span
                className={`block h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                  activeSection === section.id
                    ? 'bg-moa-primary glow-purple-sm scale-125'
                    : 'bg-white/30 hover:bg-white/60'
                }`}
              />
              {activeSection === section.id && (
                <span className="absolute block h-2.5 w-2.5 rounded-full bg-moa-primary animate-pulse-ring" />
              )}
            </button>
          ))}
        </nav>
      )}
    </>
  );
}
