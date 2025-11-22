import React, { useState } from 'react';

interface BubbleMenuProps {
  onNavigate: (id: string) => void;
}

const BubbleMenu: React.FC<BubbleMenuProps> = ({ onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const menuItems = [
    { id: 'home', label: 'Home', color: 'bg-gray-800' },
    { id: 'about', label: 'About', color: 'bg-gray-800' },
    { id: 'portfolio', label: 'Works', color: 'bg-gray-800' },
    { id: 'services', label: 'Services', color: 'bg-gray-800' },
    { id: 'contact', label: 'Contact', color: 'bg-gray-800' },
  ];

  return (
    <div className="fixed top-6 right-6 md:top-10 md:right-10 z-50 flex flex-col items-end pointer-events-none">
      <div className={`flex flex-col-reverse gap-4 mb-4 items-end transition-all duration-500 ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}>
        {menuItems.map((item, index) => (
          <button
            key={item.id}
            onClick={() => {
              onNavigate(item.id);
              setIsOpen(false);
            }}
            className={`pointer-events-auto text-white px-6 py-2 rounded-full backdrop-blur-md border border-white/10 shadow-lg hover:bg-[#00E1FF] hover:text-black hover:border-[#00E1FF] transition-all duration-300 transform hover:scale-105 ${item.color}`}
            style={{ transitionDelay: `${index * 50}ms` }}
          >
            {item.label}
          </button>
        ))}
      </div>

      <button
        onClick={toggleMenu}
        className={`pointer-events-auto w-16 h-16 rounded-full flex items-center justify-center text-white shadow-[0_0_20px_rgba(0,225,255,0.3)] transition-all duration-300 transform hover:scale-110 active:scale-95 ${isOpen ? 'bg-[#7A2CFF] rotate-90' : 'bg-black border border-[#00E1FF]'}`}
      >
        {isOpen ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"></circle>
            <circle cx="12" cy="12" r="3"></circle>
            <path d="M12 15h.01"></path>
          </svg>
        )}
      </button>
    </div>
  );
};

export default BubbleMenu;