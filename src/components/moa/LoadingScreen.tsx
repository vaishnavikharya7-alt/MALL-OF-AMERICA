'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0A0A1A]"
        >
          <h1 className="font-heading text-6xl font-semibold tracking-wider text-white animate-loading-pulse">
            MOA
          </h1>
          <p className="mt-3 text-sm tracking-[0.3em] uppercase text-moa-text-muted">
            Mall of America
          </p>
          <div className="mt-8 h-[2px] w-48 overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-gradient-to-r from-moa-primary to-moa-accent animate-progress-fill" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
