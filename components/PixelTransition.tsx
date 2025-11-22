import React, { useState } from 'react';

interface PixelTransitionProps {
  imageSrc: string;
  title: string;
  subtitle: string;
  category: string;
}

const PixelTransition: React.FC<PixelTransitionProps> = ({ imageSrc, title, subtitle, category }) => {
  const [isHovered, setIsHovered] = useState(false);

  // Create a 10x10 grid
  const gridCells = Array.from({ length: 100 });

  return (
    <div 
      className="relative w-full h-80 md:h-96 overflow-hidden rounded-2xl border border-white/10 group cursor-pointer tap-highlight-transparent"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => setIsHovered(!isHovered)}
    >
      {/* Background Content (Revealed on Hover/Tap) */}
      <div className="absolute inset-0 bg-black flex flex-col items-center justify-center p-6 text-center z-10 select-none">
        <h3 className="text-2xl font-bold text-white uppercase mb-2">{title}</h3>
        <p className="text-[#00E1FF] text-sm uppercase tracking-widest mb-4">{category}</p>
        <p className="text-gray-400 text-sm">{subtitle}</p>
      </div>

      {/* Image (Pixelates away on Hover/Tap) */}
      <div className="absolute inset-0 z-20 w-full h-full pointer-events-none">
        <div className="grid grid-cols-10 grid-rows-10 w-full h-full">
          {gridCells.map((_, index) => (
            <div
              key={index}
              className="w-full h-full bg-cover bg-center transition-all duration-300 ease-in-out"
              style={{
                backgroundImage: `url(${imageSrc})`,
                backgroundPosition: `${(index % 10) * 10 + 5}% ${Math.floor(index / 10) * 10 + 5}%`,
                backgroundSize: '1000% 1000%', // Scales background to fit the grid cell relative to full image
                opacity: isHovered ? 0 : 1,
                transform: isHovered ? 'scale(0.5)' : 'scale(1)',
                transitionDelay: `${Math.random() * 200}ms`
              }}
            />
          ))}
        </div>
      </div>
      
      {/* Glass Frame Overlay */}
      <div className="absolute inset-0 pointer-events-none border border-white/20 rounded-2xl z-30 shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]"></div>
    </div>
  );
};

export default PixelTransition;