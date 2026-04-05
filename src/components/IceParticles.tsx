import React, { useEffect, useRef } from 'react';
import { useTheme } from 'next-themes';

const IceParticles: React.FC = () => {
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (theme !== 'dark') return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: Particle[] = [];
    let animationFrameId: number;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    class Particle {
      x: number;
      y: number;
      size: number;
      baseSize: number;
      speedX: number;
      speedY: number;
      opacity: number;
      maxOpacity: number;
      pulse: number;
      pulseSpeed: number;

      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.baseSize = Math.random() * 2 + 1;
        this.size = this.baseSize;
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.speedY = Math.random() * 0.4 + 0.2;
        this.maxOpacity = Math.random() * 0.6 + 0.2;
        this.opacity = this.maxOpacity;
        this.pulse = Math.random() * Math.PI;
        this.pulseSpeed = 0.02 + Math.random() * 0.03;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.pulse += this.pulseSpeed;
        
        // Shimmer effect
        this.opacity = this.maxOpacity * (0.6 + Math.sin(this.pulse) * 0.4);
        this.size = this.baseSize * (0.9 + Math.sin(this.pulse) * 0.1);

        if (this.y > canvas.height) {
          this.y = -10;
          this.x = Math.random() * canvas.width;
        }
        if (this.x > canvas.width) this.x = 0;
        else if (this.x < 0) this.x = canvas.width;
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        
        if (theme === 'dark') {
          // Night: Pure circular glow (Performance optimization)
          // Draw a larger, very soft circle for glow
          ctx.fillStyle = `rgba(34, 211, 238, ${this.opacity * 0.3})`;
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size * 3, 0, Math.PI * 2);
          ctx.fill();
          
          // Main core particle
          ctx.fillStyle = `rgba(34, 211, 238, ${this.opacity})`;
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Morning: Frosty Blue with subtle white highlights
          ctx.fillStyle = `rgba(186, 230, 255, ${this.opacity})`;
          ctx.fill();
          ctx.strokeStyle = `rgba(255, 255, 255, ${this.opacity * 0.5})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    const initParticles = () => {
      particles = [];
      const density = theme === 'dark' ? 12000 : 15000; // More particles at night for ambiance
      const particleCount = Math.floor((canvas.width * canvas.height) / density);
      const count = Math.min(Math.max(particleCount, 50), 120); 
      for (let i = 0; i < count; i++) {
        particles.push(new Particle());
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((particle) => {
        particle.update();
        particle.draw();
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  if (theme !== 'dark') return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-[-1]"
    />
  );
};

export default IceParticles;
