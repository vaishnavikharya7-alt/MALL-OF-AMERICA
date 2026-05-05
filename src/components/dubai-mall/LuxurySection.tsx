'use client';

import { useRef } from 'react';
import { useInView, motion } from 'framer-motion';
import Image from 'next/image';
import SectionReveal from './SectionReveal';

const brands = [
  'Chanel',
  'Dior',
  'Hermès',
  'Louis Vuitton',
  'Prada',
  'Gucci',
  'Valentino',
  'Balenciaga',
  'Bottega Veneta',
  'Saint Laurent',
  'Bulgari',
  'Cartier',
];

export default function LuxurySection() {
  const imageRef = useRef<HTMLDivElement>(null);
  const isImageInView = useInView(imageRef, { once: true, margin: '-100px' });

  return (
    <section id="luxury" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div ref={imageRef} className="absolute inset-0">
        <Image
          src="/images/luxury-wing.png"
          alt="Fashion Avenue Luxury Wing"
          fill
          className={`object-cover transition-all duration-[2s] ${
            isImageInView ? 'scale-100 opacity-40' : 'scale-110 opacity-0'
          }`}
          sizes="100vw"
          priority={false}
        />
        {/* Dark gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-dubai-black via-dubai-black/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-dubai-black via-transparent to-dubai-black/50" />
        <div className="absolute inset-0 bg-dubai-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 md:py-32 w-full">
        <div className="max-w-2xl">
          <SectionReveal>
            <div className="w-12 h-[1px] bg-dubai-gold mb-6" />
          </SectionReveal>

          <SectionReveal delay={0.1}>
            <h2 className="text-dubai-gold text-xs tracking-[0.4em] uppercase font-medium mb-4">
              Fashion Avenue
            </h2>
          </SectionReveal>

          <SectionReveal delay={0.2}>
            <h3 className="text-3xl md:text-5xl lg:text-6xl font-light text-white leading-tight mb-6">
              The Pinnacle of
              <br />
              <span className="text-gradient-gold font-normal">Luxury Retail</span>
            </h3>
          </SectionReveal>

          <SectionReveal delay={0.3}>
            <p className="text-dubai-text-muted text-base md:text-lg leading-relaxed mb-8">
              Fashion Avenue at The Dubai Mall is the region&apos;s most prestigious luxury
              shopping destination, featuring 440+ luxury brands in an architecturally
              stunning environment designed to rival the world&apos;s best — from Via
              Montenapoleone to Fifth Avenue.
            </p>
          </SectionReveal>

          <SectionReveal delay={0.4}>
            <p className="text-dubai-text-muted text-base leading-relaxed mb-8">
              With double-height storefronts, dedicated VIP concierge services, and
              private shopping experiences, Fashion Avenue delivers an unparalleled
              luxury retail environment for the world&apos;s most discerning clientele.
            </p>
          </SectionReveal>

          {/* Key Stat */}
          <SectionReveal delay={0.5}>
            <div className="bg-dubai-black/40 backdrop-blur-sm border border-dubai-gold/20 px-6 py-4 mb-8 inline-block">
              <div className="text-sm text-dubai-text-muted tracking-wider uppercase mb-1">
                Performance Benchmark
              </div>
              <div className="text-xl md:text-2xl text-white font-light">
                Avg. Sales Per Sq Ft{' '}
                <span className="text-dubai-gold font-medium">40% Above</span>{' '}
                Regional Benchmark
              </div>
            </div>
          </SectionReveal>

          {/* Brand Names */}
          <SectionReveal delay={0.6}>
            <div className="mb-10">
              <div className="text-xs tracking-[0.2em] uppercase text-dubai-text-muted mb-4">
                Featured Brands
              </div>
              <div className="flex flex-wrap gap-3">
                {brands.map((brand) => (
                  <motion.span
                    key={brand}
                    whileHover={{ scale: 1.05 }}
                    className="px-4 py-2 border border-dubai-gray-light/20 text-sm text-white/80 tracking-wider hover:border-dubai-gold/40 hover:text-dubai-gold transition-all duration-300 cursor-default"
                  >
                    {brand}
                  </motion.span>
                ))}
              </div>
            </div>
          </SectionReveal>

          {/* Gold Accent Divider */}
          <SectionReveal delay={0.7}>
            <div className="w-full h-[1px] bg-gradient-to-r from-dubai-gold via-dubai-gold/30 to-transparent mb-8" />
          </SectionReveal>

          {/* CTA */}
          <SectionReveal delay={0.8}>
            <button className="px-8 py-3.5 bg-dubai-gold text-dubai-black text-sm font-semibold tracking-wider uppercase hover:bg-dubai-gold-light transition-all duration-300 hover:shadow-[0_0_30px_rgba(200,169,110,0.3)]">
              Request Luxury Leasing Package
            </button>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
