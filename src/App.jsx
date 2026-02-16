import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import GlanceSection from './components/GlanceSection';
import VisionCarousel from './components/VisionCarousel';
import CTASection from './components/CTASection';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <HeroSection />
        <GlanceSection />
        <VisionCarousel />
        <CTASection />
        <FAQSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
