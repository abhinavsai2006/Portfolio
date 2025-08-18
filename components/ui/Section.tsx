"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  delay?: number;
}

const Section = ({ children, className = "", id, delay = 0 }: SectionProps) => {
  const revealRef = useScrollReveal();
  return (
    <motion.section
      id={id}
      ref={revealRef}
      className={`py-20 px-6 reveal ${className}`}
      initial={{ opacity: 0, y: 30, scale: 0.95 }}      whileInView={{ 
        opacity: 1, 
        y: 0, 
        scale: 1,
        transition: {
          duration: 0.28,
          ease: [0.2, 0, 0.3, 1],
          delay: delay ? Math.min(delay, 0.08) : 0
        }
      }}      viewport={{ 
        once: true, 
        margin: "-5%",
        amount: 0.1 
      }}
    >
      <div className="container mx-auto perspective">
        <motion.div 
          className="glass-morph rounded-2xl p-8 animate-gpu"
          whileHover={{ 
            scale: 1.02,
            rotateX: 2,
            rotateY: 2,
            transition: { duration: 0.13, ease: "easeOut" }
          }}
        >
          {children}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Section;
