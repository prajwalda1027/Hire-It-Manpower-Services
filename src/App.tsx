/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustBand from './components/TrustBand';
import ServicesGrid from './components/ServicesGrid';
import Calculator from './components/Calculator';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import AreasList from './components/AreasList';
import CallbackModal from './components/CallbackModal';
import Footer from './components/Footer';
import { ServiceType } from './types';

// Anchor local reference to the generated hero image
const heroImage = '/src/assets/images/cleaning_team_hero_1779525539340.png';

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState<ServiceType>('deep');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [preFilledDetails, setPreFilledDetails] = useState<{
    serviceName: string;
    price: number;
    summary: string;
  } | null>(null);

  const [initialQuoteValues, setInitialQuoteValues] = useState<{
    pincode: string;
    bhkSize: string;
  } | null>(null);

  // Smooth scroll helper
  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Handler for Hero mini-form submission
  const handleHeroQuoteSubmit = (pincode: string, bhkSize: string) => {
    setInitialQuoteValues({ pincode, bhkSize });
    
    // Select Cleaning as default service matching and scroll down
    if (bhkSize.includes('commercial')) {
      setSelectedServiceId('deep'); // default to deep for commercial
    } else {
      setSelectedServiceId('deep'); 
    }
    
    setTimeout(() => {
      scrollToId('calculator');
    }, 100);
  };

  // Handler for ServicesGrid selection
  const handleServiceSelect = (serviceId: ServiceType) => {
    setSelectedServiceId(serviceId);
    setTimeout(() => {
      scrollToId('calculator');
    }, 100);
  };

  // Standard modal triggers
  const openGeneralBooking = () => {
    setPreFilledDetails(null);
    setIsBookingOpen(true);
  };

  const openDetailedBooking = (details: {
    serviceName: string;
    price: number;
    summary: string;
  }) => {
    setPreFilledDetails(details);
    setIsBookingOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between" id="app-root">
      
      {/* Header and Nav links */}
      <Header onOpenBooking={openGeneralBooking} />

      {/* Main Sections */}
      <main className="flex-grow">
        
        {/* Dynamic Hero banner above the fold */}
        <Hero 
          onQuoteSubmit={handleHeroQuoteSubmit} 
          onOpenBooking={openGeneralBooking}
          heroImageSrc={heroImage}
        />

        {/* Horizontal strip trust band */}
        <TrustBand />

        {/* 3 Step sequence layout */}
        <HowItWorks />

        {/* Grid list of primary service offerings */}
        <ServicesGrid 
          onSelectService={handleServiceSelect}
          onOpenBooking={(id) => {
            setSelectedServiceId(id);
            openGeneralBooking();
          }}
        />

        {/* Dynamic Interactive Pricing Calculator card */}
        <Calculator 
          selectedServiceId={selectedServiceId}
          onServiceSelect={setSelectedServiceId}
          onOpenBookingWithDetails={openDetailedBooking}
          initialQuoteValues={initialQuoteValues}
        />

        {/* Bengaluru Locality Verification checks */}
        <AreasList />

        {/* Verified Google/Justdial reviews */}
        <Testimonials />

      </main>

      {/* Footer detailing addresses and coverage */}
      <Footer onOpenBooking={openGeneralBooking} />

      {/* Interactive multi step Callback Register Modal dialog */}
      <CallbackModal 
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        preFilledDetails={preFilledDetails}
      />

    </div>
  );
}

