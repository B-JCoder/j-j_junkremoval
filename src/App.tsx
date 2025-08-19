// import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import TrustBadges from './components/TrustBadges';
import ServicesGrid from './components/ServicesGrid';
import HowItWorks from './components/HowItWorks';
import ServiceAreas from './components/ServiceAreas';
// import BeforeAfter from './components/BeforeAfter';
import PricingSection from './components/PricingSection';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import LeadCapture from './components/LeadCapture';
import SecondaryServices from './components/SecondaryServices';
import ContactBand from './components/ContactBand';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <HeroSection />
      <TrustBadges />
      <ServicesGrid />
      <HowItWorks />
      <ServiceAreas />
      {/* <BeforeAfter /> */}
      <PricingSection />
      <WhyChooseUs />
      <Testimonials />
      <FAQ />
      <LeadCapture />
      <SecondaryServices />
      <ContactBand />
      <Footer />
    </div>
  );
}

export default App;