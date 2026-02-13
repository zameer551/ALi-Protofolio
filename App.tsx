
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustStats from './components/TrustStats';
import GamesPortfolio from './components/GamesPortfolio';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen selection:bg-[#D4AF37] selection:text-black">
      <Header />
      <main>
        <section id="home">
          <Hero />
        </section>
        
        <section id="why-us" className="py-20 bg-[#0a0a0a]">
          <TrustStats />
        </section>

        <section id="games" className="py-20 bg-[#121212]">
          <GamesPortfolio />
        </section>

        <section className="py-20 bg-[#0a0a0a]">
          <HowItWorks />
        </section>

        <section className="py-20 bg-[#121212] overflow-hidden">
          <Testimonials />
        </section>

        <section id="faq" className="py-20 bg-[#0a0a0a]">
          <FAQ />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
