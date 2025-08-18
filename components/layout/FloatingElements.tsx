"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll } from "framer-motion";

const FloatingElements = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll();
  
  
  
  const elements = [
    { rotate: 15, scale: 1.2, x: -20, y: 100 },
    { rotate: -10, scale: 0.8, x: 120, y: 200 },
    { rotate: 5, scale: 0.9, x: -150, y: 300 },
    { rotate: -15, scale: 1.1, x: 100, y: 400 }
  ];

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      setMousePosition({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ perspective: "1000px" }}
    >
      {elements.map((element, index) => (
        <motion.div
          key={index}
          className="absolute w-24 h-24 rounded-full bg-gradient-to-r from-indigo-500/10 to-purple-500/10 backdrop-blur-xl animate-gpu"
          initial={{ 
            x: element.x, 
            y: element.y, 
            scale: element.scale, 
            rotate: element.rotate 
          }}
          animate={{
            x: element.x + mousePosition.x * 50,
            y: element.y + mousePosition.y * 50,
            scale: element.scale,
            rotate: element.rotate + scrollYProgress.get() * 10,
          }}
          style={{
            filter: "blur(8px)",
            boxShadow: "0 0 40px rgba(99, 102, 241, 0.2)",
          }}
          transition={{
            type: "spring",
            stiffness: 100 - index * 10,
            damping: 30,
            mass: 0.5 + index * 0.1,
          }}
        />
      ))}
    </div>
  );
};

export default FloatingElements;
