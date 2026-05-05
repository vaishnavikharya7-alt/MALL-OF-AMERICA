'use client';

import React from 'react';
import { SectionReveal } from './SectionReveal';
import { GlassCard } from './GlassCard';
import { RippleButton } from './RippleButton';

const brands = [
  'Apple Store',
  'Microsoft Store',
  'Coach',
  'Michael Kors',
  'Sephora',
  'Lindt',
  'Swarovski',
  'Victoria\'s Secret',
  'Calvin Klein',
  'Tommy Hilfiger',
  'Pandora',
  'Lego Store',
];

export function LuxurySection() {
  return (
    <section id="luxury" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/images/moa-luxury.png"
          alt="MOA luxury wing"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[#0A0A1A]/85" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6 md:px-10 text-center">
        <SectionReveal>
          <p className="text-sm tracking-[0.3em] uppercase text-moa-primary-light mb-4">
            Premier Collection
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-semibold text-white mb-6">
            Elevated Shopping Experience
          </h2>
          <p className="text-moa-text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
            MOA&apos;s premium retail wing showcases the world&apos;s most coveted brands in an
            environment designed for discerning shoppers. With high-end finishes, personalized
            service, and an atmosphere of exclusivity, our luxury corridor delivers exceptional
            results for premium brands.
          </p>
        </SectionReveal>

        {/* Brand Tags */}
        <SectionReveal delay={0.2}>
          <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
            {brands.map((brand) => (
              <span
                key={brand}
                className="rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm text-moa-text-muted backdrop-blur-sm transition-all duration-300 hover:border-moa-primary/30 hover:text-white hover:bg-moa-primary/10"
              >
                {brand}
              </span>
            ))}
          </div>
        </SectionReveal>

        {/* Stat */}
        <SectionReveal delay={0.3}>
          <GlassCard hover className="inline-block px-10 py-6">
            <p className="text-moa-text-muted text-sm mb-1">Avg. Spend</p>
            <p className="font-heading text-2xl font-semibold text-white">
              2.5x <span className="text-moa-primary-light">higher than general retail</span>
            </p>
          </GlassCard>
        </SectionReveal>

        {/* CTA */}
        <SectionReveal delay={0.4}>
          <div className="mt-12">
            <RippleButton variant="outlined">Request Premium Placement</RippleButton>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
