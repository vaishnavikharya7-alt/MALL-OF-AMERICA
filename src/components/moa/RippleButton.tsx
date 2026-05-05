'use client';

import React, { useCallback, useRef } from 'react';
import { cn } from '@/lib/utils';

interface RippleButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: 'filled' | 'outlined';
}

export function RippleButton({
  children,
  className,
  onClick,
  variant = 'outlined',
}: RippleButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      const button = buttonRef.current;
      if (!button) return;

      const rect = button.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const ripple = document.createElement('span');
      ripple.className = 'animate-ripple-expand absolute rounded-full bg-white/30 pointer-events-none';
      ripple.style.width = '100px';
      ripple.style.height = '100px';
      ripple.style.left = `${x - 50}px`;
      ripple.style.top = `${y - 50}px`;

      button.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);

      onClick?.();
    },
    [onClick]
  );

  return (
    <button
      ref={buttonRef}
      onClick={handleClick}
      className={cn(
        'relative overflow-hidden rounded-xl px-8 py-3.5 font-heading text-sm font-medium tracking-wider uppercase transition-all duration-300',
        variant === 'filled' &&
          'bg-gradient-to-r from-moa-primary to-moa-accent text-white glow-purple-sm hover:shadow-[0_0_40px_rgba(108,60,225,0.4)]',
        variant === 'outlined' &&
          'border-2 border-moa-primary/50 text-white hover:bg-moa-primary/10 hover:border-moa-primary',
        className
      )}
    >
      {children}
    </button>
  );
}
