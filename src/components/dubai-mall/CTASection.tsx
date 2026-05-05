'use client';

import { useRef } from 'react';
import { useInView } from 'framer-motion';
import Image from 'next/image';
import SectionReveal from './SectionReveal';
import { motion } from 'framer-motion';
import { Store, Megaphone, CalendarDays } from 'lucide-react';

const actions = [
  {
    icon: Store,
    title: 'Retail Leasing',
    description: 'Secure your space in the world\'s premier retail destination.',
    cta: 'Inquire Now',
  },
  {
    icon: Megaphone,
    title: 'Sponsorship',
    description: 'Activate your brand across 105M annual visitors.',
    cta: 'Discuss Partnership',
  },
  {
    icon: CalendarDays,
    title: 'Events',
    description: 'Book your moment on the world\'s grandest retail stage.',
    cta: 'Start Planning',
  },
];

export default function CTASection() {
  const imageRef = useRef<HTMLDivElement>(null);
  const isImageInView = useInView(imageRef, { once: true, margin: '-100px' });

  return (
    <section id="cta" className="relative min-h-[80vh] flex items-center overflow-hidden">
      {/* Background */}
      <div ref={imageRef} className="absolute inset-0">
        <Image
          src="/images/downtown-skyline.png"
          alt="Downtown Dubai Skyline"
          fill
          className={`object-cover transition-all duration-[2s] ${
            isImageInView ? 'scale-100 opacity-100' : 'scale-110 opacity-0'
          }`}
          sizes="100vw"
          priority={false}
        />
        <div className="absolute inset-0 bg-dubai-black/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-dubai-black via-dubai-black/50 to-dubai-black/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          {/* Headline */}
          <SectionReveal className="text-center mb-16">
            <div className="w-12 h-[1px] bg-dubai-gold mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-white leading-tight max-w-3xl mx-auto">
              Ready to Be Part of Something
              <br />
              <span className="text-gradient-gold font-normal">Extraordinary?</span>
            </h2>
          </SectionReveal>

          {/* Action Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
            {actions.map((action, index) => (
              <SectionReveal key={action.title} delay={index * 0.15}>
                <motion.div
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="bg-dubai-dark/80 backdrop-blur-xl border border-dubai-gray-light/20 p-8 text-center group hover:border-dubai-gold/40 transition-all duration-500"
                >
                  <div className="w-14 h-14 mx-auto mb-6 bg-dubai-gold/10 border border-dubai-gold/20 flex items-center justify-center group-hover:bg-dubai-gold/20 transition-colors duration-300">
                    <action.icon className="w-6 h-6 text-dubai-gold" />
                  </div>
                  <h3 className="text-white text-xl font-medium mb-3">{action.title}</h3>
                  <p className="text-dubai-text-muted text-sm leading-relaxed mb-6">
                    {action.description}
                  </p>
                  <button className="px-6 py-2.5 border border-dubai-gold/40 text-dubai-gold text-sm font-medium tracking-wider uppercase hover:bg-dubai-gold hover:text-dubai-black transition-all duration-300 w-full">
                    {action.cta}
                  </button>
                </motion.div>
              </SectionReveal>
            ))}
          </div>

          {/* Footer */}
          <SectionReveal>
            <div className="border-t border-dubai-gray-light/10 pt-8">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="text-xs tracking-[0.3em] uppercase text-dubai-text-muted text-center md:text-left">
                  The Dubai Mall &nbsp;|&nbsp; Emaar Properties &nbsp;|&nbsp; Dubai, UAE
                </div>
                <div className="text-[10px] text-dubai-text-muted/50 text-center md:text-right max-w-md">
                  This is a conceptual sales deck presentation. All figures are approximate
                  and based on publicly available data. For official inquiries, please contact
                  Emaar Malls Group directly.
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
