"use client";

/**
 * Animation Performance Utils
 * 
 * This file contains utilities for optimizing animations throughout the portfolio site.
 * Use these functions to ensure smooth, high-performance animations.
 */

/**
 * Throttles a function call using requestAnimationFrame for better performance
 * 
 * @param callback The function to throttle
 * @returns A throttled version of the function
 */
export function rafThrottle<T extends (...args: unknown[]) => void>(callback: T): T {
  let requestId: number | null = null;
  let lastArgs: unknown[] | null = null;

  const throttled = (...args: unknown[]) => {
    lastArgs = args;

    if (requestId === null) {
      requestId = requestAnimationFrame(() => {
        if (lastArgs) (callback as (...args: unknown[]) => void)(...lastArgs);
        requestId = null;
      });
    }
  };

  return throttled as T;
}

/**
 * Determines if the browser supports hardware acceleration features
 * This helps decide whether to enable certain effects
 */
export function supportsHardwareAcceleration(): boolean {
  // Basic check - could be expanded with more sophisticated detection
  return !isMobileDevice() && window.navigator.hardwareConcurrency > 2;
}

/**
 * Checks if the current device is a mobile device
 * Useful for reducing animation complexity on mobile
 */
export function isMobileDevice(): boolean {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

/**
 * Determines if reduced motion is preferred (accessibility setting)
 * Important for respecting user preferences and accessibility
 */
export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Optimized transform property generator
 * Creates GPU-accelerated transform strings with will-change optimizations
 */
export function getOptimizedTransform(options: {
  x?: number | string;
  y?: number | string;
  z?: number | string;
  rotateX?: number;
  rotateY?: number;
  rotateZ?: number;
  scale?: number;
}): { transform: string; style: React.CSSProperties } {
  const { x = 0, y = 0, z = 0, rotateX = 0, rotateY = 0, rotateZ = 0, scale = 1 } = options;
  
  // Create transform string
  const transform = `translate3d(${x}${typeof x === 'number' ? 'px' : ''}, ${y}${typeof y === 'number' ? 'px' : ''}, ${z}${typeof z === 'number' ? 'px' : ''}) 
    rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg) 
    scale(${scale})`;
    
  return {
    transform,
    style: {
      willChange: 'transform',
      backfaceVisibility: 'hidden',
      WebkitBackfaceVisibility: 'hidden',
      transformStyle: 'preserve-3d',
    }
  };
}

/**
 * Creates a reduced number of particles based on device capabilities
 */
export function getOptimizedParticleCount(baseCount: number): number {
  if (prefersReducedMotion()) return 0;
  if (isMobileDevice()) return Math.floor(baseCount / 3);
  if (!supportsHardwareAcceleration()) return Math.floor(baseCount / 2);
  return baseCount;
}

const animationUtils = {
  rafThrottle,
  supportsHardwareAcceleration,
  isMobileDevice,
  prefersReducedMotion,
  getOptimizedTransform,
  getOptimizedParticleCount
};
export default animationUtils;
