'use client';

import React from 'react';
import {
  RollerCoaster,
  Fish,
  PlaneTakeoff,
  Lock,
  TreePine,
} from 'lucide-react';
import { SectionReveal } from './SectionReveal';
import { GlassCard } from './GlassCard';
import { RippleButton } from './RippleButton';

const attractions = [
  {
    icon: RollerCoaster,
    title: 'Nickelodeon Universe',
    description:
      'The largest indoor theme park in the United States. 7 acres of thrills featuring 27+ rides and attractions, including fan favorites with SpongeBob SquarePants and the Teenage Mutant Ninja Turtles.',
    stat: '27+ rides',
    direction: 'left' as const,
  },
  {
    icon: Fish,
    title: 'SEA LIFE Minnesota Aquarium',
    description:
      'A spectacular 1.3 million gallon aquarium featuring over 10,000 sea creatures. Walk through the amazing 300-foot underwater tunnel and experience marine life up close.',
    stat: '1.3M gallons',
    direction: 'right' as const,
  },
  {
    icon: PlaneTakeoff,
    title: 'FlyOver America',
    description:
      'An immersive flight simulation experience that takes you on a breathtaking journey across America\'s most iconic landscapes. Feel the wind, mist, and scents as you soar.',
    stat: 'Immersive 4D',
    direction: 'left' as const,
  },
  {
    icon: Lock,
    title: 'The Escape Game',
    description:
      'Premier escape room experiences with multiple themed rooms. Perfect for team building, family fun, and corporate groups looking for interactive entertainment.',
    stat: '60 min adventures',
    direction: 'right' as const,
  },
  {
    icon: TreePine,
    title: 'Mini Golf Adventure',
    description:
      'An 18-hole miniature golf course with creative themes and challenging obstacles. Fun for all ages and a great addition to any MOA visit.',
    stat: '18 holes',
    direction: 'left' as const,
  },
];

export function AttractionsSection() {
  return (
    <section id="attractions" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/images/moa-attractions.png"
          alt="MOA attractions"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[#0A0A1A]/90" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
        {/* Section Header */}
        <SectionReveal>
          <div className="text-center mb-16">
            <p className="text-sm tracking-[0.3em] uppercase text-moa-accent mb-4">
              Beyond Shopping
            </p>
            <h2 className="font-heading text-3xl md:text-5xl font-semibold text-white">
              World-Class Entertainment
            </h2>
            <p className="mt-4 text-moa-text-muted max-w-2xl mx-auto">
              Home to Nickelodeon Universe — the largest indoor theme park in the United States,
              plus SEA LIFE Aquarium, FlyOver America, and more.
            </p>
          </div>
        </SectionReveal>

        {/* Feature Cards */}
        <div className="space-y-6">
          {attractions.map((attraction, index) => (
            <SectionReveal
              key={attraction.title}
              direction={attraction.direction}
              delay={index * 0.1}
            >
              <GlassCard hover className="flex flex-col md:flex-row items-start gap-6 p-6 md:p-8">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-moa-primary/20 to-moa-accent/20 text-moa-primary-light">
                  <attraction.icon className="h-7 w-7" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h3 className="font-heading text-xl font-semibold text-white">
                      {attraction.title}
                    </h3>
                    <span className="rounded-full bg-moa-accent/10 border border-moa-accent/20 px-3 py-1 text-xs font-medium text-moa-accent-light">
                      {attraction.stat}
                    </span>
                  </div>
                  <p className="text-sm text-moa-text-muted leading-relaxed">
                    {attraction.description}
                  </p>
                </div>
              </GlassCard>
            </SectionReveal>
          ))}
        </div>

        {/* CTA */}
        <SectionReveal>
          <div className="mt-12 text-center">
            <RippleButton variant="filled">Partner on Attractions</RippleButton>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
