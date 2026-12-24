/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React, { useEffect, useRef } from 'react';

const BackgroundAnimation: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Store mouse position relative to window
  const mouseRef = useRef({ x: -1000, y: -1000 });
  // Store click event data
  const clickRef = useRef<{ x: number; y: number; time: number } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Particle with velocity and base velocity for returning to normal state
    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      baseVx: number;
      baseVy: number;
    }

    let particles: Particle[] = [];
    let animationFrameId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      particles = [];
      const density = 9000; // Adjust for density
      const particleCount = Math.min(Math.floor((canvas.width * canvas.height) / density), 200);
      
      for (let i = 0; i < particleCount; i++) {
        const vx = (Math.random() - 0.5) * 0.5;
        const vy = (Math.random() - 0.5) * 0.5;
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: vx,
          vy: vy,
          baseVx: vx,
          baseVy: vy,
        });
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleClick = (e: MouseEvent) => {
      clickRef.current = { x: e.clientX, y: e.clientY, time: Date.now() };
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const mouse = mouseRef.current;
      const click = clickRef.current;
      const now = Date.now();

      // Calculate click shockwave intensity (fades over 600ms)
      let clickPower = 0;
      if (click) {
        const timeDiff = now - click.time;
        if (timeDiff < 600) {
           clickPower = (1 - timeDiff / 600) * 30; // Strong push force
        } else {
           clickRef.current = null;
        }
      }

      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
      
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        
        // Mouse Interaction Logic
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const interactionRadius = 250;

        // Smoothly return to base velocity
        p.vx += (p.baseVx - p.vx) * 0.05;
        p.vy += (p.baseVy - p.vy) * 0.05;

        // Attract to mouse if within radius
        if (dist < interactionRadius) {
          const force = (interactionRadius - dist) / interactionRadius;
          // Slight attraction
          p.vx += (dx / dist) * force * 0.05;
          p.vy += (dy / dist) * force * 0.05;
        }

        // Click Shockwave Logic (Repel)
        if (click && clickPower > 0) {
            const cdx = p.x - click.x;
            const cdy = p.y - click.y;
            const cdist = Math.sqrt(cdx * cdx + cdy * cdy);
            const shockRadius = 400;
            if (cdist < shockRadius) {
                const force = clickPower / (cdist * 0.1 + 1);
                p.vx -= (cdx / cdist) * force;
                p.vy -= (cdy / cdist) * force;
            }
        }

        // Apply velocity
        p.x += p.vx;
        p.y += p.vy;

        // Bounce off edges
        if (p.x < 0 || p.x > canvas.width) { p.x = Math.max(0, Math.min(p.x, canvas.width)); p.vx *= -1; }
        if (p.y < 0 || p.y > canvas.height) { p.y = Math.max(0, Math.min(p.y, canvas.height)); p.vy *= -1; }

        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
        ctx.fill();

        // Draw connections between particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const pdx = p.x - p2.x;
          const pdy = p.y - p2.y;
          const pdist = Math.sqrt(pdx*pdx + pdy*pdy);
          const connectDistance = 140;

          if (pdist < connectDistance) {
            ctx.beginPath();
            const alpha = 0.3 * (1 - pdist / connectDistance);
            // Navy/Blue connection lines
            ctx.strokeStyle = `rgba(100, 150, 255, ${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }

        // Draw connections to mouse
        if (dist < interactionRadius) {
             ctx.beginPath();
             const alpha = 0.5 * (1 - dist / interactionRadius);
             ctx.strokeStyle = `rgba(50, 100, 255, ${alpha})`;
             ctx.lineWidth = 0.8;
             ctx.moveTo(p.x, p.y);
             ctx.lineTo(mouse.x, mouse.y);
             ctx.stroke();
        }
      }
      animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleClick);
    
    resize();
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 w-full h-full pointer-events-none z-0 bg-black"
    />
  );
};

export default BackgroundAnimation;