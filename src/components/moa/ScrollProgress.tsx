'use client';

import React, { useCallback, useEffect, useState } from 'react';

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  const updateProgress = useCallback(() => {
    const scrollY = window.scrollY;
    const scrollHeight = document.documentElement.scrollHeight;
    const clientHeight = document.documentElement.clientHeight;
    const scrollable = scrollHeight - clientHeight;
    if (scrollable > 0) {
      setProgress((scrollY / scrollable) * 100);
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => updateProgress();
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [updateProgress]);

  return (
    <div className="fixed top-0 left-0 z-50 h-[2px] w-full">
      <div
        className="h-full bg-gradient-to-r from-moa-primary to-moa-accent transition-[width] duration-100 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
