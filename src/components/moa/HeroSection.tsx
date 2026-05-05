'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { AnimatedCounter } from './AnimatedCounter';
import { RippleButton } from './RippleButton';

export function HeroSection() {
  const scrollToWhy = () => {
    const el = document.getElementById('why');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* Background Image with Ken Burns */}
      <div className="absolute inset-0">
        <img
          src="/images/moa-hero.png"
          alt="Mall of America aerial view"
          className="animate-ken-burns h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A1A]/80 via-[#0A0A1A]/60 to-[#0A0A1A]" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 text-center">
        {/* Animated line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
          className="mx-auto mb-8 h-[2px] w-16 bg-gradient-to-r from-moa-primary to-moa-accent origin-center"
        />

        {/* Main text */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-heading text-4xl sm:text-5xl md:text-7xl font-semibold leading-tight tracking-tight text-white"
        >
          This isn&apos;t a mall.
          <br />
          <span className="text-gradient-moa">It&apos;s a destination.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mx-auto mt-6 max-w-xl text-base md:text-lg text-moa-text-muted leading-relaxed"
        >
          The nation&apos;s premier retail and entertainment destination in the heart of Bloomington, Minnesota.
        </motion.p>

        {/* Animated counters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-8 md:gap-16"
        >
          {[
            { value: 500, suffix: '+', label: 'Stores' },
            { value: 30, suffix: 'M+', label: 'Visitors / Year' },
            { value: 1, prefix: '#', label: 'Indoor Theme Park in US' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-heading text-3xl md:text-4xl font-semibold text-white">
                <AnimatedCounter
                  end={stat.value}
                  suffix={stat.suffix}
                  prefix={stat.prefix || ''}
                  duration={2000}
                />
              </div>
              <div className="mt-1 text-xs md:text-sm tracking-wider uppercase text-moa-text-muted">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          <RippleButton variant="filled" onClick={scrollToWhy}>
            Explore the Opportunity
          </RippleButton>
          <RippleButton variant="outlined" onClick={() => {
            const el = document.getElementById('video-section');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}>
            Watch the Story
          </RippleButton>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        onClick={scrollToWhy}
        className="absolute bottom-8 left-1/2 animate-bounce-chevron text-moa-text-muted hover:text-white transition-colors"
        aria-label="Scroll down"
      >
        <ChevronDown className="h-6 w-6" />
      </motion.button>
    </section>
  );
}
