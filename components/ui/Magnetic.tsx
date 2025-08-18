"use client";

import { useRef, useState, ReactNode } from "react";

interface MagneticProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

const Magnetic: React.FC<MagneticProps> = ({ 
  children, 
  className = "", 
  strength = 30 
}) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    
    const x = e.clientX - centerX;
    const y = e.clientY - centerY;
    
    const distance = Math.sqrt(x * x + y * y);
    const maxDistance = Math.max(width, height) / 2;
    
    // Scale factor based on distance
    const factor = Math.min(1, Math.max(0, 1 - distance / maxDistance));
    
    setPosition({ 
      x: x * factor * (strength / 10),
      y: y * factor * (strength / 10)
    });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <div
      ref={ref}
      className={`relative inline-block ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
        transition: "transform 0.3s cubic-bezier(0.23, 1, 0.32, 1)"
      }}
    >
      {children}
    </div>
  );
};

export default Magnetic;
