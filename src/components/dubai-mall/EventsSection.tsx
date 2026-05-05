'use client';

import { useRef } from 'react';
import { useInView, motion } from 'framer-motion';
import Image from 'next/image';
import SectionReveal from './SectionReveal';
import { ArrowRight, Mic2, Rocket, PartyPopper, Building2, BarChart3 } from 'lucide-react';

const eventTypes = [
  {
    icon: Mic2,
    title: 'Concerts & Live Entertainment',
    description: 'Host world-class performances in the Grand Atrium with capacity for thousands.',
  },
  {
    icon: Rocket,
    title: 'Brand Activations & Launches',
    description: 'Create unforgettable product launches and immersive brand experiences.',
  },
  {
    icon: PartyPopper,
    title: 'Seasonal Festivals & Campaigns',
    description: 'Align your brand with Dubai Shopping Festival, Eid celebrations, and more.',
  },
  {
    icon: Building2,
    title: 'Corporate Events & Conferences',
    description: 'State-of-the-art event spaces for conferences, exhibitions, and galas.',
  },
];

const brandLogos = [
  'Nike', 'Adidas', 'Samsung', 'Porsche', 'Apple', 'Dior', 'Gucci', 'Louis Vuitton',
];

export default function EventsSection() {
  const imageRef = useRef<HTMLDivElement>(null);
  const isImageInView = useInView(imageRef, { once: true, margin: '-100px' });

  return (
    <section id="events" className="relative bg-dubai-dark py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header with Background Image */}
        <SectionReveal>
          <div
            ref={imageRef}
            className="relative h-[300px] md:h-[400px] overflow-hidden mb-16"
          >
            <Image
              src="/images/events.png"
              alt="Dubai Mall Events"
              fill
              className={`object-cover transition-all duration-[1.5s] ${
                isImageInView ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
              }`}
              sizes="100vw"
              priority={false}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dubai-dark via-dubai-dark/60 to-dubai-dark/30" />
            <div className="absolute inset-0 bg-gradient-to-r from-dubai-dark/80 to-transparent" />

            <div className="absolute bottom-0 left-0 p-8 md:p-12">
              <span className="text-dubai-gold text-xs tracking-[0.3em] uppercase font-medium mb-4 block">
                Events & Platform
              </span>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-light text-white leading-tight max-w-xl">
                A Global Platform
                <br />
                <span className="text-gradient-gold font-normal">for Brands</span>
              </h2>
            </div>
          </div>
        </SectionReveal>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16">
          <SectionReveal direction="left">
            <div>
              <h3 className="text-2xl md:text-3xl font-light text-white mb-6">
                Your Stage, Your Audience
              </h3>
              <p className="text-dubai-text-muted text-base md:text-lg leading-relaxed mb-6">
                The Dubai Mall is not just a shopping destination — it is a media platform.
                With 105 million annual visitors and world-class event infrastructure,
                the mall provides an unmatched stage for brand activations, product launches,
                and immersive experiences.
              </p>
              <p className="text-dubai-text-muted text-base leading-relaxed mb-8">
                Our dedicated events team has executed 500+ events annually, ranging from
                intimate VIP experiences to mass-scale activations reaching millions.
              </p>

              {/* Media Platform Stats */}
              <div className="bg-dubai-black border border-dubai-gray-light/10 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <BarChart3 className="w-4 h-4 text-dubai-gold" />
                  <span className="text-xs tracking-wider uppercase text-dubai-text-muted font-medium">
                    The Dubai Mall as Media Platform
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <div className="text-2xl font-light text-dubai-gold">105M</div>
                    <div className="text-xs text-dubai-text-muted mt-1">Annual Reach</div>
                  </div>
                  <div>
                    <div className="text-2xl font-light text-dubai-gold">500+</div>
                    <div className="text-xs text-dubai-text-muted mt-1">Events Per Year</div>
                  </div>
                </div>
              </div>
            </div>
          </SectionReveal>

          {/* Event Types Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {eventTypes.map((event, index) => (
              <SectionReveal key={event.title} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="bg-dubai-black border border-dubai-gray-light/10 p-6 h-full hover:border-dubai-gold/30 transition-colors duration-500 group"
                >
                  <event.icon className="w-6 h-6 text-dubai-gold mb-4 group-hover:scale-110 transition-transform duration-300" />
                  <h4 className="text-white font-medium mb-2 text-sm">{event.title}</h4>
                  <p className="text-dubai-text-muted text-sm leading-relaxed">
                    {event.description}
                  </p>
                </motion.div>
              </SectionReveal>
            ))}
          </div>
        </div>

        {/* Past Brand Partners */}
        <SectionReveal>
          <div className="border-t border-dubai-gray-light/10 pt-12 mb-12">
            <div className="text-xs tracking-[0.2em] uppercase text-dubai-text-muted mb-6 text-center">
              Past Brand Activation Partners
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              {brandLogos.map((brand) => (
                <motion.span
                  key={brand}
                  whileHover={{ scale: 1.05 }}
                  className="px-5 py-2.5 border border-dubai-gray-light/10 text-sm text-white/50 tracking-wider hover:border-dubai-gold/30 hover:text-dubai-gold transition-all duration-300 cursor-default"
                >
                  {brand}
                </motion.span>
              ))}
            </div>
          </div>
        </SectionReveal>

        {/* CTA */}
        <SectionReveal className="text-center">
          <button className="group inline-flex items-center gap-2 px-8 py-3.5 bg-dubai-gold text-dubai-black text-sm font-semibold tracking-wider uppercase hover:bg-dubai-gold-light transition-all duration-300 hover:shadow-[0_0_30px_rgba(200,169,110,0.3)]">
            Book Your Event
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </SectionReveal>
      </div>
    </section>
  );
}
