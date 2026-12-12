import React from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { ProtocolsSection } from './components/sections/ProtocolsSection';
import { SpecialistSection } from './components/sections/SpecialistSection';
import { TestimonialsSection } from './components/sections/TestimonialsSection';
import { BookingSection } from './components/sections/BookingSection';


export function App() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ProtocolsSection />
        <SpecialistSection />
        <TestimonialsSection />
        <BookingSection />
      </main>
      <Footer />
  
    </>
  );
}

export default App;
