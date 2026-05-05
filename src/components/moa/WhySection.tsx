'use client';

import React from 'react';
import { MapPin, Plane, Car, Users } from 'lucide-react';
import { SectionReveal } from './SectionReveal';
import { GlassCard } from './GlassCard';
import { AnimatedCounter } from './AnimatedCounter';
import { RippleButton } from './RippleButton';

const stats = [
  { value: 500, suffix: '+', label: 'Stores & Outlets', icon: '🛍️' },
  { value: 30, suffix: 'M+', label: 'Annual Visitors', icon: '👥' },
  { value: 5.6, suffix: 'M', label: 'Sq Ft Total Area', icon: '📐', decimals: 1 },
  { value: 50, suffix: '+', label: 'Dining Options', icon: '🍽️' },
  { value: 1, prefix: '#', suffix: '', label: 'Tourist Attraction in MN', icon: '⭐' },
  { value: 15, suffix: ' min', label: 'from MSP Airport', icon: '✈️' },
];

export function WhySection() {
  return (
    <section id="why" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Section Header */}
        <SectionReveal>
          <div className="text-center mb-16">
            <p className="text-sm tracking-[0.3em] uppercase text-moa-primary-light mb-4">
              Discover MOA
            </p>
            <h2 className="font-heading text-3xl md:text-5xl font-semibold text-white">
              Why Mall of America
            </h2>
            <p className="mt-4 text-moa-text-muted max-w-2xl mx-auto">
              The Nation&apos;s Premier Retail &amp; Entertainment Destination
            </p>
          </div>
        </SectionReveal>

        {/* Main Content - Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-20">
          {/* Left - Text */}
          <SectionReveal direction="left">
            <div className="space-y-6">
              <h3 className="font-heading text-2xl md:text-3xl font-semibold text-white">
                Unmatched Location &amp; Connectivity
              </h3>
              <p className="text-moa-text-muted leading-relaxed">
                Strategically located in Bloomington, Minnesota, Mall of America sits at the crossroads of
                the American Midwest. Just 15 minutes from Minneapolis–Saint Paul International Airport,
                the mall is a premier destination for both domestic and international travelers.
              </p>
              <p className="text-moa-text-muted leading-relaxed">
                With direct highway access via I-494 and MN-77, and serving a metro population of 3.5
                million+, MOA draws visitors from across the region and around the globe. It&apos;s not just
                a shopping center — it&apos;s the most visited tourist attraction in Minnesota.
              </p>
              <p className="text-moa-text-muted leading-relaxed">
                Spanning 5.6 million square feet, the property houses over 500 stores, 50+ dining
                options, and world-class entertainment including Nickelodeon Universe — the largest
                indoor theme park in the United States.
              </p>
            </div>
          </SectionReveal>

          {/* Right - Stats Grid */}
          <SectionReveal direction="right">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {stats.map((stat, index) => (
                <GlassCard key={stat.label} hover className="text-center">
                  <div className="text-2xl mb-2">{stat.icon}</div>
                  <div className="font-heading text-2xl md:text-3xl font-semibold text-white">
                    <AnimatedCounter
                      end={stat.value}
                      suffix={stat.suffix}
                      prefix={stat.prefix || ''}
                      decimals={stat.decimals || 0}
                      delay={index * 0.1}
                    />
                  </div>
                  <div className="mt-1 text-xs tracking-wider uppercase text-moa-text-muted">
                    {stat.label}
                  </div>
                </GlassCard>
              ))}
            </div>
          </SectionReveal>
        </div>

        {/* Connectivity Highlight */}
        <SectionReveal>
          <div className="relative overflow-hidden rounded-2xl">
            <div className="absolute inset-0">
              <img
                src="/images/moa-hero.png"
                alt="MOA connectivity"
                className="h-full w-full object-cover opacity-30"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A1A] via-[#0A0A1A]/90 to-[#0A0A1A]/70" />
            </div>
            <div className="relative p-8 md:p-12">
              <h3 className="font-heading text-xl md:text-2xl font-semibold text-white mb-6">
                Connectivity &amp; Reach
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {[
                  {
                    icon: Plane,
                    title: 'MSP Airport',
                    detail: '15 minutes away — one of the busiest airports in the US',
                  },
                  {
                    icon: Users,
                    title: '3.5M+ Metro Population',
                    detail: 'Twin Cities metro area with strong consumer base',
                  },
                  {
                    icon: Car,
                    title: 'Highway Access',
                    detail: 'Direct access via I-494 and MN-77',
                  },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-moa-primary/20 text-moa-primary-light">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-heading text-sm font-medium text-white">{item.title}</h4>
                      <p className="text-xs text-moa-text-muted mt-1">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex items-center gap-2 text-moa-text-muted">
                <MapPin className="h-4 w-4 text-moa-primary-light" />
                <span className="text-xs">Bloomington, Minnesota — Heart of the American Midwest</span>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
