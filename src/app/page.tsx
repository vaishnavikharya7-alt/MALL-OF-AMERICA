'use client';

import { LoadingScreen } from '@/components/moa/LoadingScreen';
import { ScrollProgress } from '@/components/moa/ScrollProgress';
import { CursorGlow } from '@/components/moa/CursorGlow';
import { Navigation } from '@/components/moa/Navigation';
import { HeroSection } from '@/components/moa/HeroSection';
import { WhySection } from '@/components/moa/WhySection';
import { RetailSection } from '@/components/moa/RetailSection';
import { LuxurySection } from '@/components/moa/LuxurySection';
import { DiningSection } from '@/components/moa/DiningSection';
import { AttractionsSection } from '@/components/moa/AttractionsSection';
import { EventsSection } from '@/components/moa/EventsSection';
import { MallMap } from '@/components/moa/MallMap';
import { PersonalizedFeed } from '@/components/moa/PersonalizedFeed';
import { VideoSection } from '@/components/moa/VideoSection';
import { CTASection } from '@/components/moa/CTASection';

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <ScrollProgress />
      <CursorGlow />
      <Navigation />
      <main>
        <HeroSection />
        <WhySection />
        <RetailSection />
        <LuxurySection />
        <DiningSection />
        <AttractionsSection />
        <EventsSection />
        <VideoSection />
        <MallMap />
        <PersonalizedFeed />
        <CTASection />
      </main>
    </>
  );
}
