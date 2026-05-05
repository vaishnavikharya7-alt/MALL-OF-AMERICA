'use client';

import React, { useEffect, useState, useRef } from 'react';

export function CursorGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const rafRef = useRef<number>(0);
  const posRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const handleMouseMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX - 150, y: e.clientY - 150 };
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const animate = () => {
      setPosition(posRef.current);
      rafRef.current = requestAnimationFrame(animate);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(rafRef.current);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      className="fixed z-0 pointer-events-none"
      style={{
        left: 0,
        top: 0,
        width: '300px',
        height: '300px',
        background:
          'radial-gradient(circle, rgba(108,60,225,0.07) 0%, rgba(59,130,246,0.03) 40%, transparent 70%)',
        transform: `translate(${position.x}px, ${position.y}px)`,
        willChange: 'transform',
      }}
    />
  );
}
