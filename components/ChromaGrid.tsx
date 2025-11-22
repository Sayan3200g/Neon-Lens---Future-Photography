import React, { useEffect, useRef, useState } from 'react';
import PixelTransition from './PixelTransition';
import { Project } from '../types';

const projects: Project[] = [
  { id: 1, title: "Neon Nights", category: "Lifestyle", location: "Tokyo, Japan", image: "https://picsum.photos/id/15/800/1000" },
  { id: 2, title: "Eternal Vows", category: "Weddings", location: "Paris, France", image: "https://picsum.photos/id/65/800/1000" },
  { id: 3, title: "Cyber Soul", category: "Portraits", location: "Studio A", image: "https://picsum.photos/id/64/800/1000" },
  { id: 4, title: "Alpine Drift", category: "Travel", location: "Swiss Alps", image: "https://picsum.photos/id/29/800/1000" },
  { id: 5, title: "Golden Hour", category: "Product", location: "Milan", image: "https://picsum.photos/id/30/800/1000" },
  { id: 6, title: "Urban Decay", category: "Lifestyle", location: "NYC", image: "https://picsum.photos/id/42/800/1000" },
];

const ChromaGrid: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setCursor({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div 
      ref={containerRef}
      className="relative container mx-auto px-4 py-8"
    >
        {/* Spotlight Gradient Background Layer */}
      <div 
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${cursor.x}px ${cursor.y}px, rgba(122, 44, 255, 0.15), transparent 40%)`
        }}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 z-10 relative">
        {projects.map((project) => (
          <div key={project.id} className="group">
            <PixelTransition 
              imageSrc={project.image} 
              title={project.title} 
              subtitle={project.location}
              category={project.category}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChromaGrid;