'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Store,
  Calendar,
  UtensilsCrossed,
  Monitor,
  Sparkles,
} from 'lucide-react';
import { SectionReveal } from './SectionReveal';
import { GlassCard } from './GlassCard';
import { RippleButton } from './RippleButton';

const recommendations = [
  {
    icon: Store,
    tag: 'Retail',
    title: 'Pop-Up Retail Space',
    description: 'High-traffic pop-up locations available monthly in premium corridor spaces.',
    color: 'from-moa-primary/20 to-moa-primary/5',
  },
  {
    icon: Calendar,
    tag: 'Seasonal',
    title: 'Holiday Season Activation',
    description: 'Prime placement for Q4 campaigns during peak holiday shopping season.',
    color: 'from-moa-accent/20 to-moa-accent/5',
  },
  {
    icon: UtensilsCrossed,
    tag: 'F&B',
    title: 'Food Hall Expansion',
    description: 'New F&B corridor opening 2025 with modern dining concepts.',
    color: 'from-moa-primary-light/20 to-moa-primary-light/5',
  },
  {
    icon: Monitor,
    tag: 'Digital',
    title: 'Digital Advertising',
    description: '360° LED screen in Grand Rotunda — reach millions of visitors.',
    color: 'from-moa-accent-light/20 to-moa-accent-light/5',
  },
  {
    icon: Sparkles,
    tag: 'Experience',
    title: 'Experiential Retail',
    description: 'Interactive brand experience zones designed for engagement and conversion.',
    color: 'from-moa-primary/20 to-moa-primary/5',
  },
];

export function PersonalizedFeed() {
  return (
    <section id="feed" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Section Header */}
        <SectionReveal>
          <div className="text-center mb-16">
            <p className="text-sm tracking-[0.3em] uppercase text-moa-primary-light mb-4">
              Opportunities
            </p>
            <h2 className="font-heading text-3xl md:text-5xl font-semibold text-white">
              Recommended For You
            </h2>
            <p className="mt-4 text-moa-text-muted max-w-2xl mx-auto">
              Based on industry trends and visitor analytics — curated opportunities for your brand.
            </p>
          </div>
        </SectionReveal>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {recommendations.map((rec, index) => (
            <SectionReveal key={rec.title} delay={index * 0.1}>
              <GlassCard hover className="h-full flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${rec.color} text-moa-primary-light`}
                  >
                    <rec.icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-moa-primary/10 px-3 py-1 text-xs font-medium text-moa-primary-light">
                    {rec.tag}
                  </span>
                </div>
                <h4 className="font-heading text-base font-medium text-white mb-2">
                  {rec.title}
                </h4>
                <p className="text-sm text-moa-text-muted leading-relaxed flex-1">
                  {rec.description}
                </p>
                <button className="mt-4 text-xs font-medium tracking-wider uppercase text-moa-primary-light hover:text-white transition-colors text-left">
                  Learn More →
                </button>
              </GlassCard>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
