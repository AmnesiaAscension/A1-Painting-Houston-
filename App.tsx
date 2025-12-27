
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustSignals from './components/TrustSignals';
import ServicesOverview from './components/ServicesOverview';
import WhyChooseUs from './components/WhyChooseUs';
import ServiceAreas from './components/ServiceAreas';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import StickyCTA from './components/StickyCTA';

// Main application component
const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  // Monitor window scroll to adjust header appearance
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header isScrolled={isScrolled} />
      <main>
        <section id="home">
          <Hero />
          <TrustSignals />
        </section>
        
        <section id="services">
          <ServicesOverview />
        </section>

        <section id="about">
          <WhyChooseUs />
        </section>

        <ServiceAreas />

        <section id="faq">
          <FAQSection />
        </section>

        <ContactSection />
      </main>
      <Footer />
      <StickyCTA />
    </div>
  );
};

export default App;
