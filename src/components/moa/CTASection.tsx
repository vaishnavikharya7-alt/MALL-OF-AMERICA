'use client';

import React from 'react';
import { Store, Handshake, Calendar } from 'lucide-react';
import { SectionReveal } from './SectionReveal';
import { GlassCard } from './GlassCard';
import { RippleButton } from './RippleButton';

const actions = [
  {
    icon: Store,
    title: 'Retail Leasing',
    subtitle: 'Secure Your Space',
    button: 'Inquire Now',
    gradient: 'from-moa-primary to-moa-primary-dark',
  },
  {
    icon: Handshake,
    title: 'Sponsorship',
    subtitle: 'Activate Your Brand',
    button: 'Discuss Partnership',
    gradient: 'from-moa-accent to-blue-700',
  },
  {
    icon: Calendar,
    title: 'Events',
    subtitle: 'Book Your Moment',
    button: 'Start Planning',
    gradient: 'from-moa-primary-light to-moa-accent',
  },
];

export function CTASection() {
  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/images/moa-night.png"
          alt="MOA at night"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[#0A0A1A]/85" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6 md:px-10">
        {/* Main CTA */}
        <SectionReveal>
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-5xl font-semibold text-white mb-4">
              Ready to Create Something
              <br />
              <span className="text-gradient-moa">Extraordinary?</span>
            </h2>
            <p className="text-moa-text-muted max-w-xl mx-auto">
              Join 500+ brands that call Mall of America home. Let&apos;s build something remarkable together.
            </p>
          </div>
        </SectionReveal>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-20">
          {actions.map((action, index) => (
            <SectionReveal key={action.title} delay={index * 0.15}>
              <GlassCard hover className="text-center p-8 group">
                <div
                  className={`mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${action.gradient} shadow-lg transition-transform duration-500 group-hover:scale-110`}
                >
                  <action.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-heading text-lg font-medium text-white mb-1">
                  {action.title}
                </h3>
                <p className="text-sm text-moa-text-muted mb-6">{action.subtitle}</p>
                <RippleButton variant="outlined" className="text-xs px-6 py-2.5">
                  {action.button}
                </RippleButton>
              </GlassCard>
            </SectionReveal>
          ))}
        </div>

        {/* Footer */}
        <SectionReveal>
          <footer className="border-t border-white/5 pt-10 pb-6 text-center">
            <p className="font-heading text-sm font-semibold tracking-[0.2em] text-white mb-2">
              MALL OF AMERICA
            </p>
            <p className="text-xs text-moa-text-muted mb-4">
              Bloomington, Minnesota &nbsp;|&nbsp; Triple Five Group
            </p>
            <p className="text-[10px] text-moa-text-muted/50 max-w-lg mx-auto">
              This interactive sales deck is for informational purposes only. All figures are approximate
              and based on publicly available data. Contact our leasing team for the most current information.
            </p>
          </footer>
        </SectionReveal>
      </div>
    </section>
  );
}
