import React, { useEffect, useRef } from 'react';

const Galaxy: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const stars: Star[] = [];
    const numStars = 1000;
    
    let mouseX = width / 2;
    let mouseY = height / 2;
    let tick = 0;

    class Star {
      x: number;
      y: number;
      z: number;
      size: number;
      baseHue: number;
      sat: number;
      light: number;
      twinkleSpeed: number;
      twinklePhase: number;

      constructor() {
        this.x = (Math.random() - 0.5) * width * 2;
        this.y = (Math.random() - 0.5) * height * 2;
        this.z = Math.random() * width;
        this.size = Math.random() * 2;
        
        // Dynamic Theme Colors: Teal, Purple, Magenta, Blue-White
        const colorChoice = Math.random();
        if (colorChoice < 0.25) {
          this.baseHue = 180; // Teal
          this.sat = 100;
          this.light = 70;
        } else if (colorChoice < 0.5) {
          this.baseHue = 270; // Purple
          this.sat = 90;
          this.light = 65;
        } else if (colorChoice < 0.75) {
          this.baseHue = 320; // Magenta/Pink
          this.sat = 90;
          this.light = 60;
        } else {
          this.baseHue = 220; // Blue-White
          this.sat = 80;
          this.light = 80;
        }
        
        // Add individual variance
        this.baseHue += (Math.random() - 0.5) * 30;

        this.twinkleSpeed = 0.02 + Math.random() * 0.04;
        this.twinklePhase = Math.random() * Math.PI * 2;
      }

      update() {
        // Move towards camera (Z-axis)
        this.z -= 1; // Base speed
        
        // Galaxy Rotation Effect
        // Rotate x,y coordinates around the center (0,0)
        const rotationSpeed = 0.001;
        const cos = Math.cos(rotationSpeed);
        const sin = Math.sin(rotationSpeed);
        
        const nx = this.x * cos - this.y * sin;
        const ny = this.x * sin + this.y * cos;
        this.x = nx;
        this.y = ny;

        // Reset if past camera or too far
        if (this.z <= 0) {
          this.z = width;
          this.x = (Math.random() - 0.5) * width * 2;
          this.y = (Math.random() - 0.5) * height * 2;
        }

        // Parallax / Interactive Drift based on mouse
        // We shift the star slightly opposite to mouse movement to create depth
        const dx = (mouseX - width / 2) * 0.0005 * (width / this.z); 
        const dy = (mouseY - height / 2) * 0.0005 * (width / this.z);
        
        this.x -= dx;
        this.y -= dy;
      }

      draw() {
        const sx = (this.x / this.z) * width + width / 2;
        const sy = (this.y / this.z) * height + height / 2;
        
        // Check bounds
        if (sx < 0 || sx > width || sy < 0 || sy > height) return;

        const scale = (1 - this.z / width);
        const r = this.size * scale * 2;

        // Dynamic Color Shift based on Depth and Time
        // As stars get closer (z decreases), shift hue slightly
        const depthShift = (1 - this.z / width) * 20; 
        const timeShift = Math.sin(tick * 0.005) * 15;
        const currentHue = this.baseHue + depthShift + timeShift;
        
        // Twinkle Logic
        const twinkle = Math.sin(tick * this.twinkleSpeed + this.twinklePhase);
        const alpha = 0.3 + (twinkle + 1) * 0.35 * scale;
        
        const color = `hsla(${currentHue}, ${this.sat}%, ${this.light}%, ${alpha})`;

        ctx!.beginPath();
        ctx!.fillStyle = color;
        ctx!.arc(sx, sy, Math.max(0.1, r), 0, Math.PI * 2);
        ctx!.fill();
        
        // Glow effect for closer stars
        if (r > 1.0) {
             ctx!.shadowBlur = 15 * scale;
             ctx!.shadowColor = color;
        } else {
             ctx!.shadowBlur = 0;
        }
      }
    }

    for (let i = 0; i < numStars; i++) {
      stars.push(new Star());
    }

    const animate = () => {
      tick++;
      // Clear with trail effect
      ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
      ctx.fillRect(0, 0, width, height);

      stars.forEach(star => {
        star.update();
        star.draw();
      });

      requestAnimationFrame(animate);
    };

    const animationId = requestAnimationFrame(animate);

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    const handleMouseMove = (e: MouseEvent) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="w-full h-full block bg-black"
    />
  );
};

export default Galaxy;