'use client';

import React from 'react';
import {
  Music,
  Rocket,
  PartyPopper,
  Building2,
  Star,
  Globe,
} from 'lucide-react';
import { SectionReveal } from './SectionReveal';
import { GlassCard } from './GlassCard';
import { AnimatedCounter } from './AnimatedCounter';
import { RippleButton } from './RippleButton';

const eventTypes = [
  {
    icon: Music,
    title: 'Concerts & Live Music',
    description: 'Host unforgettable live performances in our iconic event spaces.',
  },
  {
    icon: Rocket,
    title: 'Brand Activations',
    description: 'Product launches and immersive brand experiences at scale.',
  },
  {
    icon: PartyPopper,
    title: 'Seasonal Celebrations',
    description: 'Halloween, Holiday, and themed events that draw massive crowds.',
  },
  {
    icon: Building2,
    title: 'Corporate Events',
    description: 'Conferences, meetings, and team-building in a unique setting.',
  },
  {
    icon: Star,
    title: 'Celebrity Appearances',
    description: 'Meet-and-greets, autograph sessions, and exclusive showcases.',
  },
  {
    icon: Globe,
    title: 'Cultural Festivals',
    description: 'Diverse cultural celebrations reflecting our global audience.',
  },
];

const mediaStats = [
  { value: 30, suffix: 'M+', label: 'Annual Foot Traffic' },
  { value: 2.5, suffix: 'M+', label: 'Social Media Reach', decimals: 1 },
  { value: 500, suffix: '+', label: 'Events Annually' },
];

export function EventsSection() {
  return (
    <section id="events" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Top Background Section */}
        <SectionReveal>
          <div className="relative overflow-hidden rounded-2xl mb-16">
            <img
              src="/images/moa-events.png"
              alt="MOA events stage"
              className="w-full h-[250px] md:h-[350px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A1A] via-[#0A0A1A]/70 to-[#0A0A1A]/30" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 text-center">
              <h2 className="font-heading text-3xl md:text-5xl font-semibold text-white mb-3">
                Your Stage. Your Audience.
              </h2>
              <p className="text-moa-text-muted max-w-xl mx-auto">
                500+ events annually with 30M+ visitors — your brand gets guaranteed exposure at the nation&apos;s most visited retail destination.
              </p>
            </div>
          </div>
        </SectionReveal>

        {/* Media Platform Stats */}
        <SectionReveal>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16">
            {mediaStats.map((stat) => (
              <GlassCard key={stat.label} className="text-center p-6">
                <div className="font-heading text-3xl md:text-4xl font-semibold text-white">
                  <AnimatedCounter
                    end={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals || 0}
                  />
                </div>
                <div className="mt-1 text-xs tracking-wider uppercase text-moa-text-muted">
                  {stat.label}
                </div>
              </GlassCard>
            ))}
          </div>
        </SectionReveal>

        {/* Event Type Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-12">
          {eventTypes.map((event, index) => (
            <SectionReveal key={event.title} delay={index * 0.08}>
              <GlassCard hover className="h-full">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-moa-primary/15 text-moa-primary-light mb-4">
                  <event.icon className="h-5 w-5" />
                </div>
                <h4 className="font-heading text-base font-medium text-white mb-2">
                  {event.title}
                </h4>
                <p className="text-sm text-moa-text-muted leading-relaxed">
                  {event.description}
                </p>
              </GlassCard>
            </SectionReveal>
          ))}
        </div>

        {/* Past Highlights */}
        <SectionReveal>
          <GlassCard className="text-center p-8">
            <p className="text-sm tracking-[0.2em] uppercase text-moa-primary-light mb-3">
              Trusted by World-Class Brands
            </p>
            <p className="text-moa-text-muted">
              Hosted activations for{' '}
              <span className="text-white font-medium">Nike</span>,{' '}
              <span className="text-white font-medium">Samsung</span>,{' '}
              <span className="text-white font-medium">Disney</span>,{' '}
              <span className="text-white font-medium">Nickelodeon</span>, and many more.
            </p>
          </GlassCard>
        </SectionReveal>

        {/* CTA */}
        <SectionReveal>
          <div className="mt-12 text-center">
            <RippleButton variant="filled">Book Your Event</RippleButton>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
