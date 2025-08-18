"use client";

import { useEffect, useState, useRef } from "react";
import { getOptimizedParticleCount, prefersReducedMotion } from "@/lib/animationUtils";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  speed: number;
  color: string;
  opacity: number;
}

const ParticleBackground: React.FC = () => {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  useEffect(() => {
    const colors = ["#843dff", "#588e74", "#e9b32d", "#9f75ff"];
    // Set dimensions
    setDimensions({
      width: window.innerWidth,
      height: window.innerHeight,
    });

    // Skip particle generation if user prefers reduced motion
    if (prefersReducedMotion()) {
      setParticles([]);
      return;
    }

    // Generate optimized number of particles based on device capability
    const baseParticleCount = Math.min(
      Math.floor((window.innerWidth * window.innerHeight) / 15000),
      50
    );
    const particleCount = getOptimizedParticleCount(baseParticleCount);

    const newParticles: Particle[] = [];

    for (let i = 0; i < particleCount; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 4 + 1,
        speed: Math.random() * 1 + 0.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: Math.random() * 0.5 + 0.1,
      });
    }

    setParticles(newParticles);

    // Resize handler
    const handleResize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  const particlesRef = useRef(particles);
  
  useEffect(() => {
    // Update the ref whenever particles change
    particlesRef.current = particles;
  }, [particles]);
  
  useEffect(() => {
    // Animation loop with reduced frequency updates
    let animationFrameId: number;
    let previousTime = 0;
    let frameSkip = 0; // Skip frames for performance
    const frameSkipThreshold = 2; // Only update every 3rd frame

    const animate = (currentTime: number) => {
      if (previousTime === 0) {
        previousTime = currentTime;
      }
      
      const deltaTime = currentTime - previousTime;
      previousTime = currentTime;
      
      // Skip some frames for better performance
      frameSkip = (frameSkip + 1) % frameSkipThreshold;
      if (frameSkip === 0) {
        setParticles((prevParticles) =>
          prevParticles.map((particle) => {
            // Move particles upwards (performance optimized calculation)
            let newY = particle.y - (particle.speed * deltaTime) / 50;
            
            // Reset position if out of bounds (with fewer calculations)
            if (newY < -10) {
              newY = dimensions.height + 10;
            }
            
            // Optimize horizontal movement calculation
            const sinValue = Math.sin((currentTime / 2000) + (particle.id * 0.5)); 
            let newX = particle.x + (sinValue * deltaTime) / 1000;
            
            if (newX < -10) {
              newX = dimensions.width + 10;
            } else if (newX > dimensions.width + 10) {
              newX = -10;
            }
            
            return {
              ...particle,
              x: newX,
              y: newY,
            };
          })
        );
      }
      
      animationFrameId = requestAnimationFrame(animate);
    };
    
    animationFrameId = requestAnimationFrame(animate);
    
    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [dimensions]);
  return (
    <div className="fixed inset-0 pointer-events-none z-0 will-change-auto">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full animate-pulse-slow"
          style={{
            transform: `translate3d(${particle.x}px, ${particle.y}px, 0)`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            backgroundColor: particle.color,
            opacity: particle.opacity,
            filter: `blur(${particle.size / 2}px)`,
            boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`,
            willChange: 'transform',
            backfaceVisibility: 'hidden',
          }}
        />
      ))}
    </div>
  );
};

export default ParticleBackground;
