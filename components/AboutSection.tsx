import React, { useEffect, useRef } from 'react';

const AboutSection: React.FC = () => {
  const blob1Ref = useRef<HTMLDivElement>(null);
  const blob2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      
      // Apply parallax transform - moving slower than scroll speed
      if (blob1Ref.current) {
        blob1Ref.current.style.transform = `translateY(${scrolled * 0.1}px)`;
      }
      if (blob2Ref.current) {
        blob2Ref.current.style.transform = `translateY(${scrolled * 0.15}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center py-20 bg-[#050505] overflow-hidden">
      {/* Decorative background elements with Parallax Refs */}
      <div 
        ref={blob1Ref}
        className="absolute top-20 left-0 w-64 h-64 bg-[#00E1FF] rounded-full mix-blend-screen filter blur-[100px] opacity-10 animate-pulse"
        style={{ willChange: 'transform' }}
      ></div>
      <div 
        ref={blob2Ref}
        className="absolute bottom-20 right-0 w-96 h-96 bg-[#7A2CFF] rounded-full mix-blend-screen filter blur-[120px] opacity-10 animate-pulse"
        style={{ willChange: 'transform' }}
      ></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Image Column */}
          <div className="w-full lg:w-1/2 relative px-4 lg:px-0">
            <div className="relative z-20 rounded-3xl overflow-hidden shadow-2xl border border-white/10 group">
              <img 
                src="https://picsum.photos/id/338/800/1000" 
                alt="Photographer Portrait" 
                className="w-full h-auto grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105"
              />
              {/* Neon Borders */}
              <div className="absolute inset-0 border-2 border-[#00E1FF]/30 rounded-3xl"></div>
            </div>
            {/* Floating Card - Adjusted for mobile safety */}
            <div className="absolute -bottom-6 right-4 lg:-bottom-10 lg:-right-10 glass-panel p-4 lg:p-6 rounded-2xl z-30 border border-[#7A2CFF]/50 animate-bounce shadow-lg" style={{ animationDuration: '3s' }}>
               <span className="text-2xl lg:text-4xl">📸</span>
            </div>
          </div>

          {/* Text Column */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-[#00E1FF] uppercase tracking-widest text-sm font-bold mb-4">The Visionary</h2>
            <h3 className="text-4xl sm:text-5xl md:text-6xl font-black mb-8 leading-tight">
              BENDING LIGHT <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-600">SHAPING REALITY</span>
            </h3>
            
            <p className="text-gray-400 text-lg mb-8 leading-relaxed font-light">
              I don't just take photos; I architect moments. Specializing in futuristic, high-contrast, and emotive imagery, my work bridges the gap between the raw human experience and the digital dreamscape. With a lens focused on the future, I bring a cinematic quality to every frame.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
              <div>
                <h4 className="text-3xl md:text-4xl font-bold text-white mb-1">10+</h4>
                <p className="text-[10px] md:text-xs text-gray-500 uppercase tracking-widest">Years Exp.</p>
              </div>
              <div>
                <h4 className="text-3xl md:text-4xl font-bold text-white mb-1">200+</h4>
                <p className="text-[10px] md:text-xs text-gray-500 uppercase tracking-widest">Projects</p>
              </div>
              <div>
                <h4 className="text-3xl md:text-4xl font-bold text-white mb-1">50+</h4>
                <p className="text-[10px] md:text-xs text-gray-500 uppercase tracking-widest">Awards</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;