'use client';

import { useRef } from 'react';
import { useInView } from 'framer-motion';
import Image from 'next/image';
import { MapPin, Plane } from 'lucide-react';
import SectionReveal from './SectionReveal';
import AnimatedCounter from './AnimatedCounter';

const stats = [
  { value: 105, suffix: 'M+', label: 'Annual Visitors' },
  { value: 1200, suffix: '+', label: 'Retail Outlets' },
  { value: 13, suffix: 'M', label: 'Sq Ft Total Area' },
  { value: 200, suffix: '+', label: 'Food & Beverage' },
  { value: 80, suffix: '+', label: 'Luxury Brands' },
  { value: 14, suffix: 'M+', label: 'Aquarium Visitors' },
];

export default function WhySection() {
  const imageRef = useRef<HTMLDivElement>(null);
  const isImageInView = useInView(imageRef, { once: true, margin: '-100px' });

  return (
    <section id="why" className="relative bg-dubai-dark py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          {/* Left: Headline */}
          <SectionReveal direction="left">
            <div>
              <span className="text-dubai-gold text-xs tracking-[0.3em] uppercase font-medium mb-4 block">
                The Opportunity
              </span>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-light text-white leading-tight mb-8">
                Why The{' '}
                <span className="text-gradient-gold font-normal">Dubai Mall</span>
              </h2>
              <p className="text-dubai-text-muted text-base md:text-lg leading-relaxed mb-6">
                Strategically positioned in the heart of Downtown Dubai, The Dubai Mall
                is more than a retail destination — it is a global platform for brands
                seeking unparalleled visibility and consumer engagement.
              </p>
              <p className="text-dubai-text-muted text-base md:text-lg leading-relaxed">
                With direct connectivity to the Burj Khalifa, Dubai Fountain, and Dubai
                International Airport, the mall captures foot traffic from the world&apos;s
                most affluent and diverse visitor demographic.
              </p>
            </div>
          </SectionReveal>

          {/* Right: Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 content-center">
            {stats.map((stat, index) => (
              <SectionReveal key={stat.label} delay={index * 0.1}>
                <div className="text-center p-4 md:p-6">
                  <div className="text-2xl md:text-4xl font-light text-dubai-gold mb-2">
                    <AnimatedCounter
                      target={stat.value}
                      suffix={stat.suffix}
                      duration={2.5}
                    />
                  </div>
                  <div className="text-xs tracking-wider uppercase text-dubai-text-muted">
                    {stat.label}
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>

        {/* Location Highlight */}
        <SectionReveal>
          <div
            ref={imageRef}
            className="relative h-[300px] md:h-[400px] overflow-hidden"
          >
            <Image
              src="/images/downtown-skyline.png"
              alt="Downtown Dubai Skyline"
              fill
              className={`object-cover transition-all duration-[1.5s] ${
                isImageInView ? 'scale-100 opacity-100' : 'scale-110 opacity-0'
              }`}
              sizes="100vw"
              priority={false}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dubai-dark via-dubai-dark/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-dubai-dark/80 to-transparent" />

            <div className="absolute bottom-0 left-0 p-8 md:p-12 max-w-2xl">
              <div className="flex items-center gap-2 text-dubai-gold mb-4">
                <MapPin className="w-4 h-4" />
                <span className="text-xs tracking-[0.2em] uppercase font-medium">
                  Prime Location
                </span>
              </div>
              <h3 className="text-2xl md:text-3xl font-light text-white mb-3 leading-snug">
                Located in the Heart of Downtown Dubai
              </h3>
              <p className="text-dubai-text-muted text-sm md:text-base mb-6">
                Adjacent to Burj Khalifa and Dubai Fountain — the most visited landmarks
                in the Middle East.
              </p>
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-2">
                  <Plane className="w-4 h-4 text-dubai-gold" />
                  <span className="text-sm text-white">
                    <span className="font-medium">15 min</span>{' '}
                    <span className="text-dubai-text-muted">from Dubai Intl Airport</span>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-dubai-gold/20 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-dubai-gold" />
                  </div>
                  <span className="text-sm text-white">
                    <span className="font-medium">2.8B people</span>{' '}
                    <span className="text-dubai-text-muted">within 4h flight</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
