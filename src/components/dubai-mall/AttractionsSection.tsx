'use client';

import Image from 'next/image';
import SectionReveal from './SectionReveal';
import { motion } from 'framer-motion';
import { ArrowRight, Fish, Snowflake, Gamepad2, Baby, Bone } from 'lucide-react';

const attractions = [
  {
    title: 'Dubai Aquarium & Underwater Zoo',
    image: '/images/aquarium.png',
    description: 'Largest suspended aquarium in the world',
    stat: '33,000+ marine animals',
    icon: Fish,
  },
  {
    title: 'Dubai Ice Rink',
    image: '/images/entertainment.png',
    description: 'Olympic-size indoor rink with year-round programming',
    stat: 'Year-round events & skating',
    icon: Snowflake,
  },
  {
    title: 'VR Park',
    image: '/images/entertainment.png',
    description: "Region's largest virtual reality park",
    stat: 'Immersive experiences for all ages',
    icon: Gamepad2,
  },
  {
    title: 'KidZania',
    image: '/images/entertainment.png',
    description: 'Educational entertainment city for children',
    stat: 'Role-playing adventures',
    icon: Baby,
  },
  {
    title: 'Dubai Dino',
    image: '/images/entertainment.png',
    description: 'Real fossil exhibit in the mall atrium',
    stat: '155-million-year-old skeleton',
    icon: Bone,
  },
];

export default function AttractionsSection() {
  return (
    <section id="attractions" className="relative bg-dubai-black py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <SectionReveal className="text-center mb-16">
          <span className="text-dubai-gold text-xs tracking-[0.3em] uppercase font-medium mb-4 block">
            Entertainment & Attractions
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-light text-white leading-tight">
            Beyond <span className="text-gradient-gold font-normal">Shopping</span>
          </h2>
          <p className="mt-6 text-dubai-text-muted text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            World-class attractions transform The Dubai Mall into a complete entertainment
            destination, driving repeat visits and extending average dwell time to 4.5+ hours.
          </p>
        </SectionReveal>

        {/* Attractions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {attractions.map((attraction, index) => (
            <SectionReveal key={attraction.title} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="group relative bg-dubai-dark border border-dubai-gray-light/10 overflow-hidden hover:border-dubai-gold/30 transition-all duration-500"
              >
                {/* Image */}
                <div className="relative h-[200px] md:h-[220px] overflow-hidden">
                  <Image
                    src={attraction.image}
                    alt={attraction.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    priority={false}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dubai-dark via-transparent to-transparent" />

                  {/* Icon */}
                  <div className="absolute top-4 right-4 w-10 h-10 bg-dubai-black/60 backdrop-blur-sm border border-dubai-gray-light/20 flex items-center justify-center">
                    <attraction.icon className="w-5 h-5 text-dubai-gold" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-white font-medium text-lg mb-2">
                    {attraction.title}
                  </h3>
                  <p className="text-dubai-text-muted text-sm leading-relaxed mb-3">
                    {attraction.description}
                  </p>
                  <div className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-dubai-gold" />
                    <span className="text-xs text-dubai-gold tracking-wider uppercase">
                      {attraction.stat}
                    </span>
                  </div>
                </div>
              </motion.div>
            </SectionReveal>
          ))}
        </div>

        {/* CTA */}
        <SectionReveal className="text-center">
          <button className="group inline-flex items-center gap-2 px-8 py-3.5 border border-dubai-gold/40 text-dubai-gold text-sm font-semibold tracking-wider uppercase hover:bg-dubai-gold hover:text-dubai-black transition-all duration-300">
            Partner on Attractions
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </SectionReveal>
      </div>
    </section>
  );
}
