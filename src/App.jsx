import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Services } from './sections/Services';
import { Portfolio } from './sections/Portfolio';
import { WhyBee } from './sections/WhyBee';
import { Process } from './sections/Process';
import { CTA } from './sections/CTA';
import { Contact } from './sections/Contact';

export function App() {
  const [preselectedService, setPreselectedService] = useState('');

  const handleSelectServiceAndScroll = (serviceName) => {
    setPreselectedService(serviceName);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* Accessible skip link for keyboard users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[#E2B144] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-widest focus:text-[#020202]"
      >
        Skip to main content
      </a>

      {/* Subtle atmospheric film grain */}
      <div className="grain-overlay" aria-hidden="true" />

      <div className="min-h-screen bg-[#020202] text-[#F4F1E8]">
        <Navbar />

        <main id="main-content">
          <Hero />
          <About />
          <Services onSelectService={handleSelectServiceAndScroll} />
          <Portfolio onStartSimilar={handleSelectServiceAndScroll} />
          <WhyBee />
          <Process />
          <CTA />
          <Contact preselectedService={preselectedService} />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
