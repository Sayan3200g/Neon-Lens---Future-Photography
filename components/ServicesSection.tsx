import React, { useState } from 'react';
import { Service } from '../types';

const services: Service[] = [
  {
    id: 1,
    title: "Cyber Weddings",
    price: "$3,500+",
    features: ["Full Day Coverage", "Drone Cinematography", "Next-Day Teaser", "Online Gallery"],
    icon: "💍"
  },
  {
    id: 2,
    title: "Neon Portraits",
    price: "$500+",
    features: ["2 Hour Session", "Studio or Location", "High-End Retouching", "5 Looks"],
    icon: "👤"
  },
  {
    id: 3,
    title: "Brand Identity",
    price: "$1,200+",
    features: ["Product Photography", "Social Media Assets", "Concept Development", "Commercial Usage"],
    icon: "🚀"
  },
  {
    id: 4,
    title: "Global Travel",
    price: "Custom",
    features: ["Destination Shoots", "Documentary Style", "Travel Log", "Full Resolution"],
    icon: "🌍"
  }
];

const ServicesSection: React.FC = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  return (
    <section className="py-24 bg-black relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
           <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">SERVICES</h2>
           <div className="h-1 w-20 bg-[#7A2CFF] mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div 
              key={service.id} 
              className="glass-panel p-8 rounded-2xl relative group hover:-translate-y-2 transition-transform duration-300 flex flex-col"
            >
              <div className="absolute inset-0 border border-transparent group-hover:border-[#00E1FF]/50 rounded-2xl transition-colors duration-300 pointer-events-none"></div>
              
              <div className="text-4xl mb-6 filter drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
                {service.icon}
              </div>
              
              <h3 className="text-xl font-bold mb-2 text-white font-['Orbitron']">{service.title}</h3>
              <p className="text-[#00E1FF] font-bold text-2xl mb-6">{service.price}</p>
              
              <ul className="space-y-3 mb-8 flex-grow">
                {service.features.slice(0, 3).map((feature, idx) => (
                  <li key={idx} className="text-gray-400 text-sm flex items-center">
                    <span className="w-1.5 h-1.5 bg-[#7A2CFF] rounded-full mr-2"></span>
                    {feature}
                  </li>
                ))}
                {service.features.length > 3 && (
                  <li className="text-gray-500 text-xs italic pl-4">+ more features</li>
                )}
              </ul>

              <button 
                onClick={() => setSelectedService(service)}
                className="mt-auto w-full py-3 bg-white/5 hover:bg-[#7A2CFF] text-white text-sm font-bold uppercase tracking-wider transition-all duration-300 rounded border border-white/10 hover:border-[#7A2CFF] hover:shadow-[0_0_15px_rgba(122,44,255,0.4)]"
              >
                Details
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/90 backdrop-blur-md transition-opacity duration-300"
            onClick={() => setSelectedService(null)}
          ></div>
          
          {/* Modal Content */}
          <div className="relative w-full max-w-2xl bg-[#0a0a0a] glass-panel border border-[#00E1FF]/30 rounded-3xl p-8 md:p-12 shadow-[0_0_100px_rgba(0,225,255,0.1)] overflow-hidden animate-[scaleIn_0.3s_ease-out]">
            {/* Close Button */}
            <button 
              onClick={() => setSelectedService(null)}
              className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>

            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-full md:w-1/3 text-center md:text-left">
                <div className="text-7xl mb-4 filter drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]">{selectedService.icon}</div>
                <h3 className="text-3xl font-bold text-white font-['Orbitron'] mb-2">{selectedService.title}</h3>
                <p className="text-[#00E1FF] text-2xl font-bold mb-4">{selectedService.price}</p>
                <div className="h-1 w-12 bg-[#7A2CFF] mb-4 mx-auto md:mx-0"></div>
              </div>

              <div className="w-full md:w-2/3">
                <h4 className="text-sm uppercase tracking-widest text-gray-500 mb-4 font-bold">Package Inclusions</h4>
                <ul className="grid grid-cols-1 gap-3 mb-8">
                  {selectedService.features.map((feature, idx) => (
                    <li key={idx} className="text-gray-300 flex items-center bg-white/5 p-3 rounded-lg border border-white/5">
                      <span className="text-[#00E1FF] mr-3 font-bold">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <p className="text-gray-400 text-sm mb-8 leading-relaxed">
                  Ready to proceed? This package is customizable to your specific needs. Contact us to discuss your vision and reserve your date.
                </p>

                <button className="w-full py-4 bg-gradient-to-r from-[#7A2CFF] to-[#00E1FF] text-white font-bold uppercase tracking-widest rounded-lg hover:shadow-[0_0_30px_rgba(122,44,255,0.5)] transform hover:-translate-y-1 transition-all duration-300">
                  Request Booking
                </button>
              </div>
            </div>
            
            {/* Decoration */}
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-[#00E1FF]/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-[#7A2CFF]/10 rounded-full blur-3xl pointer-events-none"></div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </section>
  );
};

export default ServicesSection;