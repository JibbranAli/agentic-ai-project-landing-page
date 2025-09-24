import React from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Learning from './components/Learning';
import Trainer from './components/Trainer';
import Pricing from './components/Pricing';
import Schedule from './components/Schedule';
import Contact from './components/Contact';
import Navigation from './components/Navigation';
import { useScrollAnimations } from './hooks/useScrollAnimations';
import Footer from './components/Footer';
import MobileReserveFAB from './components/MobileReserveFAB';

function App() {
  useScrollAnimations();

  return (
    <div className="bg-black text-white overflow-x-hidden">
      <Navigation />
      <Hero />
      <About />
      <Learning />
      <Trainer />
      <Pricing />
      <Schedule />
      <Contact />
      <Footer />
      <MobileReserveFAB />
    </div>
  );
}

export default App;