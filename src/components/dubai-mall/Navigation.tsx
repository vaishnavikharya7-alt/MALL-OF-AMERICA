'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const sections = [
  { id: 'hero', label: 'Home' },
  { id: 'why', label: 'Why Dubai Mall' },
  { id: 'retail', label: 'Retail' },
  { id: 'luxury', label: 'Fashion Avenue' },
  { id: 'dining', label: 'Dining' },
  { id: 'attractions', label: 'Attractions' },
  { id: 'events', label: 'Events' },
  { id: 'cta', label: 'Contact' },
];

export default function Navigation() {
  const [activeSection, setActiveSection] = useState('hero');
  const [hoveredDot, setHoveredDot] = useState<string | null>(null);
  const [showTopBar, setShowTopBar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const handleScroll = useCallback(() => {
    const scrollY = window.scrollY;

    // Hide on scroll down, show on scroll up
    if (scrollY > lastScrollY && scrollY > 100) {
      setShowTopBar(false);
    } else {
      setShowTopBar(true);
    }
    setLastScrollY(scrollY);

    // Determine active section
    const sectionElements = sections.map((s) => ({
      id: s.id,
      el: document.getElementById(s.id),
    }));

    for (let i = sectionElements.length - 1; i >= 0; i--) {
      const el = sectionElements[i].el;
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight / 2) {
          setActiveSection(sectionElements[i].id);
          break;
        }
      }
    }
  }, [lastScrollY]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Bar */}
      <AnimatePresence>
        {showTopBar && (
          <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            exit={{ y: -100 }}
            transition={{ duration: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
            className="fixed top-0 left-0 right-0 z-50"
          >
            <div className="bg-dubai-black/80 backdrop-blur-xl border-b border-dubai-gray-light/20">
              <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                <button
                  onClick={() => scrollToSection('hero')}
                  className="text-white text-sm font-semibold tracking-[0.3em] uppercase hover:text-dubai-gold transition-colors"
                >
                  The Dubai Mall
                </button>
                <button
                  onClick={() => scrollToSection('cta')}
                  className="px-5 py-2 text-sm font-medium text-dubai-gold border border-dubai-gold/40 rounded-none hover:bg-dubai-gold hover:text-dubai-black transition-all duration-300"
                >
                  Contact Us
                </button>
              </div>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Side Dot Navigation - Desktop only */}
      <nav className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col items-center gap-5">
        {sections.map((section) => (
          <div key={section.id} className="relative flex items-center">
            {/* Label tooltip */}
            <AnimatePresence>
              {hoveredDot === section.id && (
                <motion.span
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-8 whitespace-nowrap text-xs font-medium tracking-wider uppercase text-dubai-text-muted"
                >
                  {section.label}
                </motion.span>
              )}
            </AnimatePresence>

            {/* Dot */}
            <button
              onClick={() => scrollToSection(section.id)}
              onMouseEnter={() => setHoveredDot(section.id)}
              onMouseLeave={() => setHoveredDot(null)}
              className="group relative flex items-center justify-center"
              aria-label={`Navigate to ${section.label}`}
            >
              <motion.div
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  activeSection === section.id
                    ? 'bg-dubai-gold scale-125'
                    : 'bg-white/30 group-hover:bg-white/60'
                }`}
                whileHover={{ scale: 1.5 }}
                transition={{ duration: 0.2 }}
              />
              {activeSection === section.id && (
                <motion.div
                  layoutId="activeSection"
                  className="absolute w-2.5 h-2.5 rounded-full bg-dubai-gold/30"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  style={{ scale: 2.5 }}
                />
              )}
            </button>
          </div>
        ))}
      </nav>
    </>
  );
}
