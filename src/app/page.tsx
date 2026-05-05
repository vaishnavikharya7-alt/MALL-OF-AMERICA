'use client';

import Navigation from '@/components/dubai-mall/Navigation';
import HeroSection from '@/components/dubai-mall/HeroSection';
import WhySection from '@/components/dubai-mall/WhySection';
import RetailSection from '@/components/dubai-mall/RetailSection';
import LuxurySection from '@/components/dubai-mall/LuxurySection';
import DiningSection from '@/components/dubai-mall/DiningSection';
import AttractionsSection from '@/components/dubai-mall/AttractionsSection';
import EventsSection from '@/components/dubai-mall/EventsSection';
import CTASection from '@/components/dubai-mall/CTASection';

export default function Home() {
  return (
    <main className="min-h-screen bg-dubai-black">
      <Navigation />
      <HeroSection />
      <WhySection />
      <RetailSection />
      <LuxurySection />
      <DiningSection />
      <AttractionsSection />
      <EventsSection />
      <CTASection />
    </main>
  );
}
