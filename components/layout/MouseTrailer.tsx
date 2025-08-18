"use client";

import { useEffect, useState, useRef, useCallback } from "react";

const MouseTrailer: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const rafRef = useRef<number | null>(null);
  const lastPositionRef = useRef({ x: -100, y: -100 });

  // Throttled position update using requestAnimationFrame
  const updatePosition = useCallback(() => {
    setPosition(lastPositionRef.current);
    rafRef.current = null;
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      lastPositionRef.current = { x: e.clientX, y: e.clientY };
      
      if (!visible) {
        setVisible(true);
      }

      // Only schedule a new update if we don't already have one pending
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(updatePosition);
      }
    };

    const handleMouseOut = () => {
      setVisible(false);
    };

    // Check for interactive elements
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = 
        target.tagName === "BUTTON" || 
        target.tagName === "A" || 
        target.closest("button") !== null || 
        target.closest("a") !== null ||
        target.classList.contains("hover-3d") ||
        target.classList.contains("hover-lift") ||
        target.classList.contains("hover-glow");
        
      setHovered(isInteractive);
    };
    
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseout", handleMouseOut);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseout", handleMouseOut);
      window.removeEventListener("mouseover", handleMouseOver);
      
      // Cancel any pending animation frame
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [visible, updatePosition]);

  return (
    <div
      className="mouse-trailer pointer-events-none fixed z-50"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        transform: "translate(-50%, -50%)",
        opacity: visible ? 1 : 0,
        width: hovered ? "80px" : "30px",
        height: hovered ? "80px" : "30px",
        backgroundColor: hovered 
          ? "rgba(132, 61, 255, 0.2)" 
          : "rgba(132, 61, 255, 0.05)",
        mixBlendMode: "plus-lighter",
        borderRadius: "50%",
        transition: "width 0.3s, height 0.3s, background-color 0.3s, opacity 0.3s"
      }}
    />
  );
};

export default MouseTrailer;
