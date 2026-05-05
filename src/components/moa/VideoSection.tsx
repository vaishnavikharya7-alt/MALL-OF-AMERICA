'use client';

import React from 'react';
import { SectionReveal } from './SectionReveal';
import { VideoPlayer } from './VideoPlayer';

export function VideoSection() {
  return (
    <section id="video-section" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-6 md:px-10">
        <SectionReveal>
          <div className="text-center mb-10">
            <p className="text-sm tracking-[0.3em] uppercase text-moa-primary-light mb-4">
              Our Story
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-semibold text-white">
              Watch the Mall of America Story
            </h2>
          </div>
        </SectionReveal>
        <SectionReveal delay={0.2}>
          <VideoPlayer videoId="gJ8R_3AqKxI" />
        </SectionReveal>
      </div>
    </section>
  );
}
