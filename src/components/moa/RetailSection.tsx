'use client';

import React from 'react';
import {
  Shirt,
  Monitor,
  Sparkles,
  Home,
  Gamepad2,
} from 'lucide-react';
import { SectionReveal } from './SectionReveal';
import { GlassCard } from './GlassCard';
import { AnimatedCounter } from './AnimatedCounter';
import { RippleButton } from './RippleButton';

const metrics = [
  { value: 96, suffix: '%', label: 'Occupancy Rate' },
  { value: 4.2, suffix: ' hrs', label: 'Avg. Dwell Time', decimals: 1 },
  { value: 2, prefix: '$', suffix: 'B+', label: 'Annual Economic Impact' },
  { value: 40, suffix: '%', label: 'Tourist Visitors' },
];

const categories = [
  {
    icon: Shirt,
    title: 'Fashion & Apparel',
    brands: 'Nike, Apple, Zara, H&M, Forever 21, GAP, Levi\'s',
    count: '150+ stores',
  },
  {
    icon: Monitor,
    title: 'Electronics & Tech',
    brands: 'Apple, Microsoft, Samsung, Best Buy Mobile',
    count: '25+ stores',
  },
  {
    icon: Sparkles,
    title: 'Beauty & Wellness',
    brands: 'Sephora, Lush, MAC, Bath & Body Works, Victoria\'s Secret',
    count: '40+ stores',
  },
  {
    icon: Home,
    title: 'Home & Lifestyle',
    brands: 'IKEA, Williams-Sonoma, Pottery Barn, LEGO Store',
    count: '35+ stores',
  },
  {
    icon: Gamepad2,
    title: 'Specialty & Entertainment',
    brands: 'LEGO Store, Disney Store, M&M\'s World, Build-A-Bear',
    count: '60+ stores',
  },
];

export function RetailSection() {
  return (
    <section id="retail" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Section Header */}
        <SectionReveal>
          <div className="text-center mb-16">
            <p className="text-sm tracking-[0.3em] uppercase text-moa-primary-light mb-4">
              Retail Excellence
            </p>
            <h2 className="font-heading text-3xl md:text-5xl font-semibold text-white">
              A Retail Ecosystem Like No Other
            </h2>
            <p className="mt-4 text-moa-text-muted max-w-2xl mx-auto">
              With 500+ stores spanning every category, Mall of America offers unparalleled retail diversity
              and a proven track record of commercial success.
            </p>
          </div>
        </SectionReveal>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left - Image */}
          <SectionReveal direction="left">
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src="/images/moa-retail.png"
                alt="MOA retail atrium"
                className="w-full h-[400px] md:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A1A]/40 to-transparent" />
            </div>
          </SectionReveal>

          {/* Right - Metrics */}
          <SectionReveal direction="right">
            <div className="grid grid-cols-2 gap-4">
              {metrics.map((metric) => (
                <GlassCard key={metric.label} hover className="text-center p-6">
                  <div className="font-heading text-3xl md:text-4xl font-semibold text-white">
                    <AnimatedCounter
                      end={metric.value}
                      suffix={metric.suffix}
                      prefix={metric.prefix || ''}
                      decimals={metric.decimals || 0}
                    />
                  </div>
                  <div className="mt-2 text-xs tracking-wider uppercase text-moa-text-muted">
                    {metric.label}
                  </div>
                </GlassCard>
              ))}
            </div>
          </SectionReveal>
        </div>

        {/* Tenant Category Cards */}
        <SectionReveal>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
            {categories.map((cat) => (
              <GlassCard
                key={cat.title}
                hover
                className="min-w-[260px] md:min-w-[280px] snap-start flex-shrink-0"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-moa-primary/15 text-moa-primary-light mb-4">
                  <cat.icon className="h-6 w-6" />
                </div>
                <h4 className="font-heading text-base font-medium text-white mb-1">
                  {cat.title}
                </h4>
                <p className="text-xs text-moa-text-muted mb-3 leading-relaxed">
                  {cat.brands}
                </p>
                <span className="inline-block rounded-full bg-moa-primary/10 px-3 py-1 text-xs font-medium text-moa-primary-light">
                  {cat.count}
                </span>
              </GlassCard>
            ))}
          </div>
        </SectionReveal>

        {/* CTA */}
        <SectionReveal>
          <div className="mt-12 text-center">
            <RippleButton variant="filled">Explore Leasing</RippleButton>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
