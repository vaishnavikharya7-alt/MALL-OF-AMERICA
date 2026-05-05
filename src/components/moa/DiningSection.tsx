'use client';

import React from 'react';
import {
  UtensilsCrossed,
  Coffee,
  Cookie,
  Globe,
  Sandwich,
  ChefHat,
} from 'lucide-react';
import { SectionReveal } from './SectionReveal';
import { GlassCard } from './GlassCard';
import { RippleButton } from './RippleButton';

const categories = [
  {
    icon: Sandwich,
    title: 'Quick Bites & Food Court',
    description: 'Classic American fare, food court staples, and grab-and-go options for busy shoppers.',
    examples: 'A&W, Panda Express, Subway, Taco Bell',
  },
  {
    icon: UtensilsCrossed,
    title: 'Casual Dining',
    description: 'Sit-down restaurants perfect for families and group gatherings.',
    examples: 'Rainforest Cafe, Hard Rock Cafe, Bubba Gump',
  },
  {
    icon: Globe,
    title: 'International Cuisine',
    description: 'A world tour of flavors from authentic global kitchens.',
    examples: 'Kiku Japanese, Twin Cities Grill, RC\'s Pizzeria',
  },
  {
    icon: Cookie,
    title: 'Sweet Treats & Desserts',
    description: 'Indulgent desserts, artisan chocolates, and frozen treats.',
    examples: 'Ghirardelli, Sweet Factory, Cinnabon',
  },
  {
    icon: Coffee,
    title: 'Coffee & Beverages',
    description: 'Premium coffee, smoothies, and specialty drinks for every taste.',
    examples: 'Starbucks, Caribou Coffee, Jamba Juice',
  },
  {
    icon: ChefHat,
    title: 'Upscale Dining',
    description: 'Fine dining experiences for special occasions and business meetings.',
    examples: 'Twin Cities Grill, The Kitchen, Cantina Laredo',
  },
];

export function DiningSection() {
  return (
    <section id="dining" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Section Header */}
        <SectionReveal>
          <div className="text-center mb-16">
            <p className="text-sm tracking-[0.3em] uppercase text-moa-primary-light mb-4">
              Food & Lifestyle
            </p>
            <h2 className="font-heading text-3xl md:text-5xl font-semibold text-white">
              A Culinary Destination
            </h2>
          </div>
        </SectionReveal>

        {/* Hero Image with Overlay Stats */}
        <SectionReveal>
          <div className="relative overflow-hidden rounded-2xl mb-16">
            <img
              src="/images/moa-dining.png"
              alt="MOA dining area"
              className="w-full h-[300px] md:h-[400px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A1A] via-[#0A0A1A]/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
              <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
                {[
                  { value: '50+', label: 'Dining Options' },
                  { value: '15+', label: 'Cuisines' },
                  { value: '∞', label: 'Something for Every Taste' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="font-heading text-2xl md:text-3xl font-semibold text-white">
                      {stat.value}
                    </p>
                    <p className="text-xs tracking-wider uppercase text-moa-text-muted mt-1">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SectionReveal>

        {/* Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {categories.map((cat, index) => (
            <SectionReveal key={cat.title} delay={index * 0.08}>
              <GlassCard hover className="h-full">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-moa-primary/15 text-moa-primary-light mb-4">
                  <cat.icon className="h-5 w-5" />
                </div>
                <h4 className="font-heading text-base font-medium text-white mb-2">
                  {cat.title}
                </h4>
                <p className="text-sm text-moa-text-muted mb-3 leading-relaxed">
                  {cat.description}
                </p>
                <p className="text-xs text-moa-primary-light/70">
                  {cat.examples}
                </p>
              </GlassCard>
            </SectionReveal>
          ))}
        </div>

        {/* CTA */}
        <SectionReveal>
          <div className="mt-12 text-center">
            <RippleButton variant="filled">Explore F&amp;B Opportunities</RippleButton>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
