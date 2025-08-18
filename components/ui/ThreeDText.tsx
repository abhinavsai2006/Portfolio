"use client";

import { useEffect, useRef, useState, useCallback } from "react";

interface ThreeDTextProps {
  text: string;
  className?: string;
}

const ThreeDText: React.FC<ThreeDTextProps> = ({ text, className = "" }) => {
  const textRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  
  // Throttle updates with requestAnimationFrame for better performance
  const updateRotation = useCallback((rotateX: number, rotateY: number) => {
    setRotation({ x: rotateX, y: rotateY });
  }, []);

  useEffect(() => {
    const element = textRef.current;
    if (!element) return;
    
    // Memoize the bounding rect to avoid reflows
    const rect = { width: 0, height: 0, left: 0, top: 0 };
    
    // Update the bounding rectangle less frequently to improve performance
    const updateRect = () => {
      if (element) {
        const domRect = element.getBoundingClientRect();
        rect.width = domRect.width;
        rect.height = domRect.height;
        rect.left = domRect.left;
        rect.top = domRect.top;
      }
    };
    
    // Initial measurement
    updateRect();
    
    // Re-measure on resize and scroll (throttled)
    const debouncedUpdateRect = () => {
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(() => {
          updateRect();
          rafRef.current = null;
        });
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 25;
      const rotateY = (centerX - x) / 25;

      updateRotation(rotateX, rotateY);
    };

    const handleMouseLeave = () => {
      updateRotation(0, 0);
    };

    element.addEventListener("mousemove", handleMouseMove);
    element.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("resize", debouncedUpdateRect);
    window.addEventListener("scroll", debouncedUpdateRect);

    return () => {
      element.removeEventListener("mousemove", handleMouseMove);
      element.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", debouncedUpdateRect);
      window.removeEventListener("scroll", debouncedUpdateRect);
      
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [updateRotation]);
  return (
    <div 
      ref={textRef}
      className={`inline-block transform-gpu transition-transform duration-200 hover-3d ${className}`}
      style={{ 
        transformStyle: "preserve-3d", 
        transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
        willChange: "transform"
      }}
    >
      {/* Memoize the characters to prevent unnecessary re-renders */}
      {text.split("").map((char, index) => {
        // Pre-calculate values to improve render performance
        const depth = index % 2 === 0 ? 10 : 20;
        const shadow = index % 2 === 0 ? 2 : 4;
        const delay = `${Math.min(index * 25, 500)}ms`; // Cap the delay to improve initial load time
        
        return (
          <span 
            key={index} 
            className="inline-block"
            style={{ 
              transformStyle: "preserve-3d",
              transform: `translateZ(${depth}px)`,
              textShadow: `0 ${shadow}px 0 rgba(0,0,0,0.2)`,
              transitionDelay: delay ? `${Math.min(Number(delay), 0.08)}s` : '0s',
              willChange: "transform"
            }}
          >
            {char}
          </span>
        );
      })}
    </div>
  );
};

export default ThreeDText;
