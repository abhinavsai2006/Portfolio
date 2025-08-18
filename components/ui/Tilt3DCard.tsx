"use client";

import { motion } from "framer-motion";
import { ReactNode, useEffect, useState } from "react";
import use3DCardEffect from "@/hooks/use3DCardEffect";
import { prefersReducedMotion } from "@/lib/animationUtils";

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  depth?: number;
  perspective?: number;
  scale?: number;
  rotationStrength?: number;
}

const Tilt3DCard: React.FC<Tilt3DCardProps> = ({
  children,
  className = "",
  perspective = 1000,
  scale = 1.05,
  rotationStrength = 25
}) => {
  // Check if user prefers reduced motion for accessibility
  const [reducedMotion, setReducedMotion] = useState(false);
  
  useEffect(() => {
    setReducedMotion(prefersReducedMotion());
    
    // Listen for changes to motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMediaChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
    };
    
    mediaQuery.addEventListener('change', handleMediaChange);
    return () => {
      mediaQuery.removeEventListener('change', handleMediaChange);
    };
  }, []);
  
  // Apply effect only if reduced motion is not preferred
  const {
    cardRef,
    rotateX,
    rotateY,
    scale: currentScale,
    handleMouseEnter,
    handleMouseLeave,
    handleMouseMove
  } = use3DCardEffect({
    strength: reducedMotion ? 0 : rotationStrength,
    perspective,
    scale: reducedMotion ? 1 : scale
  });
  return (
    <motion.div
      ref={cardRef}
      className={`relative ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={reducedMotion ? undefined : handleMouseMove}
      style={{
        perspective: `${perspective}px`,
        transformStyle: "preserve-3d",
        transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${currentScale})`,
        transition: "transform 0.2s ease-out",
        willChange: reducedMotion ? 'auto' : 'transform',
        backfaceVisibility: 'hidden'
      }}
    >
      {children}
    </motion.div>
  );
};

export default Tilt3DCard;
