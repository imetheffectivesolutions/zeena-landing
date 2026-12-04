import { useEffect } from 'react';
import { gsap, ScrollTrigger } from './gsap';
import { Story } from './sections/Story';
import { NudgeDemo } from './sections/NudgeDemo';
import { PrivacyStory } from './sections/PrivacyStory';
import { EveningStory } from './sections/EveningStory';
import { initSectionMotion } from './sections/sectionMotion';
import { EarlyAccess, Faq, Footer, HowItWorks, Nav, Patterns, Personalised, PrivacySection, WhoFor } from './sections/Sections';

export function App() {
  // Gentle fade-up for content sections (skipped entirely for reduced motion)
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.set('#nudges .reveal', { autoAlpha: 0, y: 18 });
      ScrollTrigger.batch('#nudges .reveal', {
        start: 'top 98%',
        once: true,
        onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.55, ease: 'power2.out', stagger: 0.05, overwrite: true }),
      });
    });
    const stopSectionMotion = initSectionMotion();
    // Fonts can shift layout slightly; re-measure pinned scenes once they are ready
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => {
      stopSectionMotion();
      mm.revert();
    };
  }, []);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <div id="top" />
        <Story />
        <NudgeDemo />
        <PrivacyStory />
        <EveningStory />
        <HowItWorks />
        <Patterns />
        <Personalised />
        <PrivacySection />
        <WhoFor />
        <Faq />
        <EarlyAccess />
      </main>
      <Footer />
    </>
  );
}
