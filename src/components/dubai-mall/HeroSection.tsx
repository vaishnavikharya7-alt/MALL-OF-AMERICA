'use client';

import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import VideoPlayer from './VideoPlayer';

export default function HeroSection() {
  const scrollToWhy = () => {
    document.getElementById('why')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative h-screen w-full overflow-hidden flex items-center justify-center"
    >
      {/* Background Video */}
      <VideoPlayer
        videoId="u4bR7mFHBLc"
        isBackground
        autoplay
        muted
        loop
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-dubai-black/70 via-dubai-black/50 to-dubai-black z-10" />

      {/* Subtle grain texture overlay */}
      <div className="absolute inset-0 z-10 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
      }} />

      {/* Content */}
      <div className="relative z-20 text-center px-6 max-w-5xl">
        {/* Gold line accent */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
          className="w-16 h-[1px] bg-dubai-gold mx-auto mb-8"
        />

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
          className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-light tracking-[0.15em] sm:tracking-[0.2em] text-white mb-6"
        >
          THE DUBAI MALL
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
          className="text-lg sm:text-xl md:text-2xl font-light text-dubai-text-muted tracking-wider mb-8"
        >
          Where the World Comes Together
        </motion.p>

        {/* Subtitle Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1, ease: [0.25, 0.4, 0.25, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm text-dubai-text-muted tracking-wider uppercase mb-12"
        >
          <span>105 Million Visitors Annually</span>
          <span className="hidden sm:block w-1 h-1 rounded-full bg-dubai-gold" />
          <span>1,200+ Retail Outlets</span>
          <span className="hidden sm:block w-1 h-1 rounded-full bg-dubai-gold" />
          <span>13 Million Sq Ft</span>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.4, ease: [0.25, 0.4, 0.25, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={() => document.getElementById('why')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-3.5 bg-dubai-gold text-dubai-black text-sm font-semibold tracking-wider uppercase hover:bg-dubai-gold-light transition-all duration-300 hover:shadow-[0_0_30px_rgba(200,169,110,0.3)]"
          >
            Explore Opportunity
          </button>
          <button
            onClick={() => {
              const videoEl = document.getElementById('hero-video-dialog');
              if (videoEl) videoEl.showModal();
            }}
            className="px-8 py-3.5 border border-white/30 text-white text-sm font-medium tracking-wider uppercase hover:bg-white/10 hover:border-white/60 transition-all duration-300"
          >
            Watch The Story
          </button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 cursor-pointer"
        onClick={scrollToWhy}
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-dubai-text-muted">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-4 h-4 text-dubai-gold" />
        </motion.div>
      </motion.div>
    </section>
  );
}
