'use client';

import { useRef } from 'react';
import { useInView, motion } from 'framer-motion';
import Image from 'next/image';
import SectionReveal from './SectionReveal';
import { ArrowRight, UtensilsCrossed, Coffee, Wine, Globe } from 'lucide-react';

const categories = [
  {
    icon: Wine,
    title: 'Fine Dining',
    description: 'Michelin-starred restaurants and award-winning culinary experiences from world-renowned chefs.',
  },
  {
    icon: Globe,
    title: 'International Cuisine',
    description: 'Over 50 cuisines represented, from Japanese omakase to Italian trattorias and Middle Eastern specialties.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Casual & Quick Service',
    description: 'High-traffic food courts and fast-casual concepts for every taste and budget.',
  },
  {
    icon: Coffee,
    title: 'Cafés & Lounges',
    description: 'Premium coffee houses, tea rooms, and stylish lounges for social dining and relaxation.',
  },
];

export default function DiningSection() {
  const imageRef = useRef<HTMLDivElement>(null);
  const isImageInView = useInView(imageRef, { once: true, margin: '-100px' });

  return (
    <section id="dining" className="relative bg-dubai-dark py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <SectionReveal>
              <span className="text-dubai-gold text-xs tracking-[0.3em] uppercase font-medium mb-4 block">
                Dining & Lifestyle
              </span>
            </SectionReveal>
            <SectionReveal delay={0.1}>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-light text-white leading-tight">
                A World of
                <br />
                <span className="text-gradient-gold font-normal">Flavors</span>
              </h2>
            </SectionReveal>
          </div>

          <SectionReveal direction="right" className="flex flex-col justify-end">
            <p className="text-dubai-text-muted text-base md:text-lg leading-relaxed">
              The Dubai Mall&apos;s dining ecosystem spans 200+ food and beverage outlets,
              creating a culinary destination that draws visitors specifically for its
              gastronomic offerings — from Michelin-starred fine dining to vibrant
              food halls.
            </p>
          </SectionReveal>
        </div>

        {/* Main Image */}
        <SectionReveal>
          <div
            ref={imageRef}
            className="relative h-[300px] md:h-[450px] overflow-hidden mb-16"
          >
            <Image
              src="/images/dining.png"
              alt="Dubai Mall Dining Experience"
              fill
              className={`object-cover transition-all duration-[1.5s] ${
                isImageInView ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
              }`}
              sizes="100vw"
              priority={false}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dubai-dark via-transparent to-transparent" />

            {/* Stats overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
              <div className="flex flex-wrap gap-8 md:gap-12">
                <div>
                  <div className="text-2xl md:text-3xl font-light text-dubai-gold">200+</div>
                  <div className="text-xs tracking-wider uppercase text-dubai-text-muted mt-1">
                    Outlets
                  </div>
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-light text-dubai-gold">50+</div>
                  <div className="text-xs tracking-wider uppercase text-dubai-text-muted mt-1">
                    Cuisines
                  </div>
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-light text-dubai-gold">★</div>
                  <div className="text-xs tracking-wider uppercase text-dubai-text-muted mt-1">
                    Michelin-Starred Experiences
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {categories.map((category, index) => (
            <SectionReveal key={category.title} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -4 }}
                className="bg-dubai-black border border-dubai-gray-light/10 p-6 h-full hover:border-dubai-gold/30 transition-colors duration-500 group"
              >
                <category.icon className="w-6 h-6 text-dubai-gold mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h4 className="text-white font-medium mb-2">{category.title}</h4>
                <p className="text-dubai-text-muted text-sm leading-relaxed">
                  {category.description}
                </p>
              </motion.div>
            </SectionReveal>
          ))}
        </div>

        {/* CTA */}
        <SectionReveal className="text-center">
          <button className="group inline-flex items-center gap-2 px-8 py-3.5 border border-dubai-gold/40 text-dubai-gold text-sm font-semibold tracking-wider uppercase hover:bg-dubai-gold hover:text-dubai-black transition-all duration-300">
            Explore F&B Opportunities
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </SectionReveal>
      </div>
    </section>
  );
}
