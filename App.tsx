import React from 'react';
import { Hero } from './components/Hero';
import { PainPoints } from './components/PainPoints';
import { Solution } from './components/Solution';
import { MethodDetails } from './components/MethodDetails';
import { Testimonials } from './components/Testimonials';
import { Bonuses } from './components/Bonuses';
import { Pricing } from './components/Pricing';
import { Guarantee } from './components/Guarantee';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { UrgencyBanner } from './components/UrgencyBanner';
import { SalesPopup } from './components/SalesPopup';

const App: React.FC = () => {
  return (
    <div className="font-sans text-gray-800 antialiased selection:bg-brand-green selection:text-white">
      <UrgencyBanner />
      <SalesPopup />
      <Hero />
      <PainPoints />
      <Solution />
      <MethodDetails />
      <Testimonials />
      <Bonuses />
      <Pricing />
      <Guarantee />
      <FAQ />
      <Footer />
    </div>
  );
};

export default App;