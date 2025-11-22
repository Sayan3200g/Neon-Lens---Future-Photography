import React, { useEffect, useRef } from 'react';
import Galaxy from './components/Galaxy';
import CurvedLoop from './components/CurvedLoop';
import BubbleMenu from './components/BubbleMenu';
import ChromaGrid from './components/ChromaGrid';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import ContactSection from './components/ContactSection';

export default function App() {
  const heroRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const portfolioRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (id: string) => {
    const refs: { [key: string]: React.RefObject<HTMLDivElement> } = {
      home: heroRef,
      about: aboutRef,
      portfolio: portfolioRef,
      services: servicesRef,
      contact: contactRef,
    };
    
    refs[id]?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-black min-h-screen text-white selection:bg-[#00E1FF] selection:text-black">
      {/* Navigation */}
      <BubbleMenu onNavigate={scrollToSection} />

      {/* Hero Section */}
      <div ref={heroRef} className="relative h-screen w-full overflow-hidden flex flex-col items-center justify-center pt-10 sm:pt-0">
        <div className="absolute inset-0 z-0">
          <Galaxy />
        </div>
        
        <div className="z-10 text-center pointer-events-none mix-blend-screen px-4 mb-20 sm:mb-0">
          <h1 className="text-5xl sm:text-7xl md:text-9xl font-black tracking-tighter mb-2 sm:mb-4 neon-text-teal animate-pulse">
            NEXUS
          </h1>
          <h2 className="text-lg sm:text-3xl md:text-4xl tracking-[0.3em] md:tracking-[0.5em] text-[#7A2CFF] font-light uppercase">
            Photography
          </h2>
        </div>

        {/* Curved Text - Positioned to overlay nicely */}
        <div className="absolute bottom-40 sm:bottom-40 md:bottom-10 lg:-bottom-12 w-full z-10 flex justify-center">
           <CurvedLoop />
        </div>
        
        {/* Buttons - Mobile Optimized */}
        <div className="absolute bottom-10 sm:bottom-16 z-20 flex flex-col sm:flex-row gap-4 sm:gap-8 w-full px-8 sm:w-auto max-w-md sm:max-w-none">
          <button 
            onClick={() => scrollToSection('portfolio')}
            className="w-full sm:w-auto px-8 py-4 sm:py-3 border border-[#00E1FF] text-[#00E1FF] font-bold uppercase tracking-widest hover:bg-[#00E1FF] hover:text-black transition-all duration-300 backdrop-blur-sm text-center text-sm sm:text-base rounded-sm"
          >
            View Portfolio
          </button>
          <button 
            onClick={() => scrollToSection('contact')}
            className="w-full sm:w-auto px-8 py-4 sm:py-3 bg-[#7A2CFF] text-white font-bold uppercase tracking-widest hover:bg-white hover:text-[#7A2CFF] transition-all duration-300 shadow-[0_0_20px_rgba(122,44,255,0.4)] text-center text-sm sm:text-base rounded-sm"
          >
            Hire Me
          </button>
        </div>
      </div>

      {/* About Section */}
      <div ref={aboutRef}>
        <AboutSection />
      </div>

      {/* Portfolio Section */}
      <div ref={portfolioRef} className="min-h-screen py-20 relative bg-black/90">
        <div className="container mx-auto px-4 mb-16 text-center">
          <h2 className="text-4xl md:text-7xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#00E1FF] to-[#7A2CFF]">
            SELECTED WORKS
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base">
            Explore a visual journey through time and space. Tap or hover to interact.
          </p>
        </div>
        <ChromaGrid />
      </div>

      {/* Services Section */}
      <div ref={servicesRef}>
        <ServicesSection />
      </div>

      {/* Contact Section */}
      <div ref={contactRef}>
        <ContactSection />
      </div>
      
      {/* Footer */}
      <footer className="py-8 text-center text-gray-600 text-sm border-t border-white/10 px-4">
        <p>&copy; {new Date().getFullYear()} NEXUS PHOTOGRAPHY. ALL RIGHTS RESERVED.</p>
      </footer>
    </div>
  );
}