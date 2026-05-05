'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, X, Store, Clock, Info } from 'lucide-react';
import { SectionReveal } from './SectionReveal';
import { GlassCard } from './GlassCard';

interface Zone {
  id: string;
  name: string;
  top: string;
  left: string;
  stores: string;
  sqft: string;
  highlights: string;
}

const zones: Zone[] = [
  {
    id: 'east',
    name: 'East Wing',
    top: '30%',
    left: '25%',
    stores: '120+ stores including Target, Macy\'s',
    sqft: '1.2M sq ft',
    highlights: 'Fashion & lifestyle corridor with major anchor stores and premium boutiques.',
  },
  {
    id: 'west',
    name: 'West Wing',
    top: '30%',
    left: '72%',
    stores: '100+ stores including Sears wing',
    sqft: '1.1M sq ft',
    highlights: 'Home & specialty retail with diverse dining options.',
  },
  {
    id: 'nick',
    name: 'Nickelodeon Universe',
    top: '55%',
    left: '48%',
    stores: '27+ rides & attractions',
    sqft: '7 acres indoor',
    highlights: 'The nation\'s largest indoor theme park featuring SpongeBob, TMNT, and more.',
  },
  {
    id: 'south',
    name: 'South Avenue',
    top: '80%',
    left: '50%',
    stores: '80+ stores',
    sqft: '800K sq ft',
    highlights: 'Main entrance corridor with high-traffic retail and quick-service dining.',
  },
  {
    id: 'north',
    name: 'North Garden',
    top: '12%',
    left: '48%',
    stores: '60+ stores & SEA LIFE Aquarium',
    sqft: '900K sq ft',
    highlights: 'Entertainment district with aquarium, dining, and family-friendly attractions.',
  },
];

export function MallMap() {
  const [activeZone, setActiveZone] = useState<Zone | null>(null);

  return (
    <section id="map" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Section Header */}
        <SectionReveal>
          <div className="text-center mb-16">
            <p className="text-sm tracking-[0.3em] uppercase text-moa-primary-light mb-4">
              Property Overview
            </p>
            <h2 className="font-heading text-3xl md:text-5xl font-semibold text-white">
              Explore the Property
            </h2>
            <p className="mt-4 text-moa-text-muted max-w-2xl mx-auto">
              Interactive map of Mall of America. Click on a zone to learn more about each area.
            </p>
          </div>
        </SectionReveal>

        {/* Map Container */}
        <SectionReveal>
          <div className="relative mx-auto max-w-4xl">
            <GlassCard className="p-2 md:p-4">
              <div className="relative overflow-hidden rounded-xl">
                <img
                  src="/images/moa-map.png"
                  alt="Mall of America floor plan"
                  className="w-full h-auto"
                />

                {/* Hotspot buttons */}
                {zones.map((zone) => (
                  <button
                    key={zone.id}
                    onClick={() => setActiveZone(zone)}
                    className="absolute z-10 group"
                    style={{ top: zone.top, left: zone.left }}
                    aria-label={`View ${zone.name} details`}
                  >
                    {/* Tooltip on hover */}
                    <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 whitespace-nowrap rounded-lg bg-[#0A0A1A]/90 border border-white/10 px-3 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 backdrop-blur-sm pointer-events-none">
                      {zone.name}
                    </span>
                    {/* Pulsing dot */}
                    <span className="relative flex h-4 w-4">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-moa-primary opacity-50" />
                      <span className="relative inline-flex h-4 w-4 rounded-full bg-moa-primary border-2 border-white shadow-[0_0_10px_rgba(108,60,225,0.5)]" />
                    </span>
                  </button>
                ))}

                {/* You Are Here indicator */}
                <div
                  className="absolute z-10"
                  style={{ top: '48%', left: '50%' }}
                >
                  <span className="relative flex h-3 w-3">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-moa-accent opacity-50" />
                    <span className="relative inline-flex h-3 w-3 rounded-full bg-moa-accent" />
                  </span>
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 whitespace-nowrap text-[10px] font-medium text-moa-accent-light">
                    You Are Here
                  </span>
                </div>
              </div>
            </GlassCard>
          </div>
        </SectionReveal>

        {/* Zone Detail Modal */}
        <AnimatePresence>
          {activeZone && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-6"
              onClick={() => setActiveZone(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="relative w-full max-w-md"
                onClick={(e) => e.stopPropagation()}
              >
                <GlassCard className="p-8">
                  <button
                    onClick={() => setActiveZone(null)}
                    className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-moa-text-muted hover:text-white transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                  <h3 className="font-heading text-2xl font-semibold text-white mb-4">
                    {activeZone.name}
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Store className="h-4 w-4 text-moa-primary-light mt-0.5 shrink-0" />
                      <div>
                        <p className="text-xs text-moa-text-muted uppercase tracking-wider mb-1">
                          Stores
                        </p>
                        <p className="text-sm text-white">{activeZone.stores}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="h-4 w-4 text-moa-primary-light mt-0.5 shrink-0" />
                      <div>
                        <p className="text-xs text-moa-text-muted uppercase tracking-wider mb-1">
                          Size
                        </p>
                        <p className="text-sm text-white">{activeZone.sqft}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Info className="h-4 w-4 text-moa-primary-light mt-0.5 shrink-0" />
                      <div>
                        <p className="text-xs text-moa-text-muted uppercase tracking-wider mb-1">
                          Highlights
                        </p>
                        <p className="text-sm text-white">{activeZone.highlights}</p>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
