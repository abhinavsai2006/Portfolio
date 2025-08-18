"use client";

import { useState, useEffect, useRef, useMemo } from 'react';

/**
 * Hook to memoize a value and only update it when a significant change occurs
 * This prevents unnecessary re-renders and improves animation performance
 * 
 * @param value The value to memoize
 * @param threshold How much the value must change to trigger an update
 * @returns The memoized value that only updates on significant changes
 */
export function useStableValue<T extends number | number[]>(
  value: T, 
  threshold: number = 0.01
): T {
  const prevValueRef = useRef<T>(value);
  const [stableValue, setStableValue] = useState<T>(value);

  useEffect(() => {
    // Handle simple number
    if (typeof value === 'number' && typeof prevValueRef.current === 'number') {
      if (Math.abs(value - prevValueRef.current) >= threshold) {
        setStableValue(value);
        prevValueRef.current = value;
      }
      return;
    }
    
    // Handle array of numbers
    if (Array.isArray(value) && Array.isArray(prevValueRef.current)) {
      const hasSignificantChange = value.some((val, index) => {
        const prev = prevValueRef.current as number[];
        return Math.abs(val - (prev[index] || 0)) >= threshold;
      });
      
      if (hasSignificantChange) {
        setStableValue([...value] as unknown as T);
        prevValueRef.current = [...value] as unknown as T;
      }
    }
  }, [value, threshold]);

  return stableValue;
}

/**
 * Hook to efficiently handle scroll-based animations
 * Reduces the overhead of scroll handlers by throttling and memoizing values
 * 
 * @param callback Function to run when scroll occurs
 * @param scrollThreshold How much scroll must change to trigger callback
 * @param delay Optional delay between callback executions
 */
export function useOptimizedScroll(
  callback: (scrollY: number, direction: 'up' | 'down') => void,
  scrollThreshold: number = 10,
  delay: number = 100
): void {
  const lastScrollY = useRef(0);
  const lastExecutionTime = useRef(0);
  const rafId = useRef<number | null>(null);
  
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const now = Date.now();
      const timeSinceLastExecution = now - lastExecutionTime.current;
      
      // Only proceed if we've exceeded the delay and scroll threshold
      if (
        timeSinceLastExecution > delay &&
        Math.abs(currentScrollY - lastScrollY.current) >= scrollThreshold
      ) {
        // Cancel any pending RAF
        if (rafId.current !== null) {
          cancelAnimationFrame(rafId.current);
        }
        
        // Schedule new RAF
        rafId.current = requestAnimationFrame(() => {
          const direction = currentScrollY > lastScrollY.current ? 'down' : 'up';
          callback(currentScrollY, direction);
          
          lastScrollY.current = currentScrollY;
          lastExecutionTime.current = now;
          rafId.current = null;
        });
      }
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId.current !== null) {
        cancelAnimationFrame(rafId.current);
      }
    };
  }, [callback, delay, scrollThreshold]);
}

/**
 * Hook to optimize animations based on available device performance
 * @returns An object with performance-related flags and settings
 */
export function usePerformanceOptimization() {
  return useMemo(() => {
    // Determine if running in browser
    const isBrowser = typeof window !== 'undefined';
    
    if (!isBrowser) {
      return {
        shouldReduceMotion: false,
        isMobile: false,
        isLowPowerDevice: false,
        fpsLimit: 60,
        effectQuality: 'high',
        particleMultiplier: 1
      };
    }
    
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    // Check if device is mobile
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      window.navigator.userAgent
    );
    
    // Estimate device power based on available cores
    // Note: hardwareConcurrency isn't available on all browsers
    const isLowPowerDevice = window.navigator.hardwareConcurrency 
      ? window.navigator.hardwareConcurrency <= 4
      : isMobile;
    
    // Determine optimal FPS based on device capability
    const fpsLimit = isLowPowerDevice ? 30 : 60;
    
    // Determine effect quality level
    const effectQuality = isLowPowerDevice
      ? 'low'
      : prefersReducedMotion
        ? 'medium'
        : 'high';
    
    // Calculate appropriate particle count multiplier
    const particleMultiplier = prefersReducedMotion
      ? 0
      : isLowPowerDevice
        ? 0.5
        : 1;
        
    return {
      shouldReduceMotion: prefersReducedMotion,
      isMobile,
      isLowPowerDevice,
      fpsLimit,
      effectQuality,
      particleMultiplier
    };
  }, []);
}

export default {
  useStableValue,
  useOptimizedScroll,
  usePerformanceOptimization
};
