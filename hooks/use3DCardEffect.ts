"use client";

import { useState, useRef, useEffect, RefObject } from 'react';

interface Use3DCardEffectProps {
  strength?: number;
  perspective?: number;
  scale?: number;
  dampingFactor?: number;
}

interface Use3DCardEffectReturn {
  cardRef: RefObject<HTMLDivElement | null>;
  rotateX: number;
  rotateY: number;
  scale: number;
  isHovered: boolean;
  handleMouseEnter: () => void;
  handleMouseLeave: () => void;
  handleMouseMove: (e: React.MouseEvent<HTMLDivElement>) => void;
}

export const use3DCardEffect = ({
  strength = 25,
  perspective = 1000,
  scale = 1.05,
  dampingFactor = 0.15
}: Use3DCardEffectProps = {}): Use3DCardEffectReturn => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [currentScale, setCurrentScale] = useState(1);
  
  // Add refs for previous rotation values for smooth interpolation
  const prevRotateXRef = useRef(0);
  const prevRotateYRef = useRef(0);
  
  // We'll use a ref for the last animation frame to throttle updates
  const rafRef = useRef<number | null>(null);
  // Cache the rectangle to avoid repeated calls to getBoundingClientRect
  const rectRef = useRef({ width: 0, height: 0, left: 0, top: 0 });
  
  // Reset rotation when component unmounts or when mouse leaves
  useEffect(() => {
    const resetRotation = () => {
      setRotateX(0);
      setRotateY(0);
      setCurrentScale(1);
      prevRotateXRef.current = 0;
      prevRotateYRef.current = 0;
    };
    
    return () => {
      resetRotation();
    };
  }, []);
  
  const handleMouseEnter = () => {
    setIsHovered(true);
    setCurrentScale(scale);
  };
  
  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
    setCurrentScale(1);
    prevRotateXRef.current = 0;
    prevRotateYRef.current = 0;
  };
  
  // Update rect dimensions less frequently
  useEffect(() => {
    const updateRect = () => {
      if (cardRef.current) {
        const domRect = cardRef.current.getBoundingClientRect();
        rectRef.current = {
          width: domRect.width,
          height: domRect.height,
          left: domRect.left,
          top: domRect.top
        };
      }
    };
    
    updateRect();
    
    const handleResize = () => {
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(() => {
          updateRect();
          rafRef.current = null;
        });
      }
    };
    
    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleResize);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    
    // Use cached rect values instead of calling getBoundingClientRect
    const rect = rectRef.current;
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;
    
    // Only update on animation frames for smoother performance
    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(() => {
        // Calculate rotation values based on mouse position
        const targetRotateX = (mouseY / (rect.height / 2)) * -strength;
        const targetRotateY = (mouseX / (rect.width / 2)) * strength;
        
        // Apply easing for smoother animation (lerp between previous and target)
        const newRotateX = prevRotateXRef.current + (targetRotateX - prevRotateXRef.current) * dampingFactor;
        const newRotateY = prevRotateYRef.current + (targetRotateY - prevRotateYRef.current) * dampingFactor;
        
        // Update rotation values
        setRotateX(newRotateX);
        setRotateY(newRotateY);
        
        // Store values for next frame
        prevRotateXRef.current = newRotateX;
        prevRotateYRef.current = newRotateY;
        
        rafRef.current = null;
      });
    }
  };
  
  return {
    cardRef,
    rotateX,
    rotateY,
    scale: currentScale,
    isHovered,
    handleMouseEnter,
    handleMouseLeave,
    handleMouseMove
  };
};

export default use3DCardEffect;
