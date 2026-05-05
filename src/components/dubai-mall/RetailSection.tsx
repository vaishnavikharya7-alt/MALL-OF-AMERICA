'use client';

import { useRef } from 'react';
import { useInView, motion } from 'framer-motion';
import Image from 'next/image';
import SectionReveal from './SectionReveal';
import { ArrowRight, TrendingUp } from 'lucide-react';

const tenantCategories = [
  {
    title: 'Fashion & Apparel',
    brands: 'Gucci, Louis Vuitton, Chanel, Prada, Dior, Zara, H&M, Nike',
    count: '400+',
  },
  {
    title: 'Electronics & Technology',
    brands: 'Apple, Samsung, Sony, Bose, Microsoft',
    count: '80+',
  },
  {
    title: 'Home & Lifestyle',
    brands: 'Pottery Barn, Williams-Sonoma, Crate & Barrel',
    count: '120+',
  },
  {
    title: 'Beauty & Wellness',
    brands: 'Sephora, MAC, Jo Malone, Aesop, Kiehl\'s',
    count: '90+',
  },
];

const growthData = [
  { year: '2020', value: 40 },
  { year: '2021', value: 55 },
  { year: '2022', value: 78 },
  { year: '2023', value: 95 },
  { year: '2024', value: 105 },
];

export default function RetailSection() {
  const imageRef = useRef<HTMLDivElement>(null);
  const isImageInView = useInView(imageRef, { once: true, margin: '-100px' });

  return (
    <section id="retail" className="relative bg-dubai-black py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <SectionReveal>
          <div className="mb-16">
            <span className="text-dubai-gold text-xs tracking-[0.3em] uppercase font-medium mb-4 block">
              Retail Environment
            </span>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-light text-white leading-tight max-w-4xl">
              A Retail Destination{' '}
              <span className="text-gradient-gold font-normal">Like No Other</span>
            </h2>
          </div>
        </SectionReveal>

        {/* Split Layout: Image + Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Left: Image with parallax */}
          <div
            ref={imageRef}
            className="relative h-[400px] md:h-[500px] overflow-hidden"
          >
            <Image
              src="/images/retail.png"
              alt="Dubai Mall Retail Interior"
              fill
              className={`object-cover transition-all duration-[1.5s] ${
                isImageInView ? 'scale-100 opacity-100' : 'scale-110 opacity-0'
              }`}
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority={false}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-dubai-black/30 lg:bg-gradient-to-l lg:from-transparent lg:to-dubai-black/30" />

            {/* Floating stat card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute bottom-6 left-6 bg-dubai-black/80 backdrop-blur-xl border border-dubai-gray-light/20 p-5"
            >
              <div className="text-2xl font-light text-dubai-gold">1,200+</div>
              <div className="text-xs tracking-wider uppercase text-dubai-text-muted mt-1">
                Retail Outlets
              </div>
            </motion.div>
          </div>

          {/* Right: Content */}
          <SectionReveal direction="right" className="flex flex-col justify-center">
            <p className="text-dubai-text-muted text-base md:text-lg leading-relaxed mb-8">
              The Dubai Mall offers a curated retail ecosystem that combines global flagship
              stores with experiential concepts. Our tenant mix is strategically designed
              to maximize dwell time and conversion rates across all categories.
            </p>

            {/* Key metrics */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="border-l border-dubai-gold/30 pl-4">
                <div className="text-xl font-light text-white">98%</div>
                <div className="text-xs text-dubai-text-muted tracking-wider uppercase mt-1">
                  Occupancy Rate
                </div>
              </div>
              <div className="border-l border-dubai-gold/30 pl-4">
                <div className="text-xl font-light text-white">4.5 hrs</div>
                <div className="text-xs text-dubai-text-muted tracking-wider uppercase mt-1">
                  Avg. Dwell Time
                </div>
              </div>
              <div className="border-l border-dubai-gold/30 pl-4">
                <div className="text-xl font-light text-white">$12B+</div>
                <div className="text-xs text-dubai-text-muted tracking-wider uppercase mt-1">
                  Annual Revenue
                </div>
              </div>
              <div className="border-l border-dubai-gold/30 pl-4">
                <div className="text-xl font-light text-white">63%</div>
                <div className="text-xs text-dubai-text-muted tracking-wider uppercase mt-1">
                  Intl. Visitors
                </div>
              </div>
            </div>

            {/* Growth Chart */}
            <div className="bg-dubai-dark p-6 border border-dubai-gray-light/10">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-4 h-4 text-dubai-gold" />
                <span className="text-xs tracking-wider uppercase text-dubai-text-muted font-medium">
                  Visitor Growth (Millions)
                </span>
              </div>
              <div className="flex items-end gap-3 h-24">
                {growthData.map((item, i) => (
                  <div key={item.year} className="flex-1 flex flex-col items-center gap-1">
                    <motion.div
                      initial={{ height: 0 }}
                      whileInView={{ height: `${(item.value / 105) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1, duration: 0.6, ease: 'easeOut' }}
                      className="w-full bg-gradient-to-t from-dubai-gold-dark to-dubai-gold rounded-sm min-h-[4px]"
                    />
                    <span className="text-[10px] text-dubai-text-muted">{item.year}</span>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>

        {/* Horizontal Scrolling Tenant Categories */}
        <SectionReveal>
          <h3 className="text-xl md:text-2xl font-light text-white mb-8">
            Tenant Categories
          </h3>
        </SectionReveal>
        <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide -mx-6 px-6 snap-x snap-mandatory">
          {tenantCategories.map((category, index) => (
            <SectionReveal key={category.title} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -4 }}
                className="flex-shrink-0 w-[280px] md:w-[320px] bg-dubai-dark border border-dubai-gray-light/10 p-6 snap-start hover:border-dubai-gold/30 transition-colors duration-500"
              >
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-white font-medium">{category.title}</h4>
                  <span className="text-dubai-gold text-sm font-light">{category.count}</span>
                </div>
                <p className="text-dubai-text-muted text-sm leading-relaxed">
                  {category.brands}
                </p>
              </motion.div>
            </SectionReveal>
          ))}
        </div>

        {/* CTA */}
        <SectionReveal className="mt-12 text-center">
          <button className="group inline-flex items-center gap-2 px-8 py-3.5 bg-dubai-gold text-dubai-black text-sm font-semibold tracking-wider uppercase hover:bg-dubai-gold-light transition-all duration-300 hover:shadow-[0_0_30px_rgba(200,169,110,0.3)]">
            Explore Leasing Opportunities
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </SectionReveal>
      </div>
    </section>
  );
}
