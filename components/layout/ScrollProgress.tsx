"use client";

import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useState, useEffect } from 'react';
import { prefersReducedMotion, rafThrottle } from '@/lib/animationUtils';

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });
  // Create scroll percentage indicator with throttling for performance
  const scrollPercentage = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const [percentage, setPercentage] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  
  // Check for reduced motion preference
  useEffect(() => {
    setReducedMotion(prefersReducedMotion());
    
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMediaChange = () => {
      setReducedMotion(prefersReducedMotion());
    };
    
    mediaQuery.addEventListener('change', handleMediaChange);
    return () => {
      mediaQuery.removeEventListener('change', handleMediaChange);
    };
  }, []);
  
  // Throttled scroll percentage update
  useEffect(() => {
    const throttledUpdate = rafThrottle((...args: unknown[]) => {
      const latest = typeof args[0] === 'number' ? args[0] : 0;
      // Only update if it's changed significantly (by at least 1%) to reduce state updates
      const roundedValue = Math.round(latest);
      if (Math.abs(roundedValue - percentage) >= 1) {
        setPercentage(roundedValue);
      }
    });
    
    return scrollPercentage.onChange(throttledUpdate);
  }, [scrollPercentage, percentage]);
  return (
    <>
      {/* Main progress bar with enhanced gradient effect - simpler version for reduced motion */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary-600 via-accent-500 to-secondary-600 transform origin-left z-50"
        style={{ 
          scaleX,
          willChange: 'transform',
          backfaceVisibility: 'hidden'
        }}
      />
      
      {/* Glow effect overlay - only shown if not in reduced motion mode */}
      {!reducedMotion && (
        <motion.div
          className="fixed top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary-500 via-accent-500 to-secondary-500 blur-sm transform origin-left z-40 opacity-70"
          style={{ 
            scaleX,
            willChange: 'transform'
          }}
        />
      )}
      
      {/* Interactive percentage indicator - with performance optimizations */}
      <motion.div 
        className="fixed top-4 right-4 z-50 flex items-center gap-1.5 opacity-0 hover:opacity-100 transition-opacity duration-300"
        initial={false} // Prevent initial animation for better performance
        animate={{
          opacity: percentage > 5 ? (reducedMotion ? 0.9 : 0.8) : 0,
          scale: percentage > 5 ? 1 : 0.8,
        }}
        transition={{ 
          duration: reducedMotion ? 0.1 : 0.3,
          // Reduce animation complexity for better performance
          ease: "easeOut"
        }}
      >
        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center text-xs text-white font-medium shadow-lg">
          {percentage}%
        </div>
        {/* Only show animation pulse if not in reduced motion mode */}
        {!reducedMotion && (
          <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
        )}
      </motion.div>
    </>
  );
};

export default ScrollProgress;
