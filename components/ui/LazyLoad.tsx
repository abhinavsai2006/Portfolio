"use client";

import { useEffect, useState, ReactNode, useRef } from "react";
import { motion } from "framer-motion";

interface LazyLoadProps {
  children: ReactNode;
  threshold?: number;
  placeholder?: ReactNode;
  className?: string;
  rootMargin?: string;
  placeholderHeight?: string | number;
}

/**
 * LazyLoad component that renders its children only when they enter the viewport
 * This helps reduce initial load time and improves performance by delaying
 * the mounting of heavy components until they're needed
 */
const LazyLoad: React.FC<LazyLoadProps> = ({
  children,
  threshold = 0.1,
  placeholder,
  className = "",
  rootMargin = "200px 0px",
  placeholderHeight = "300px"
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const currentRef = containerRef.current;
    if (!currentRef) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          // Load the component
          setTimeout(() => {
            setHasLoaded(true);
          }, 100);
          observer.disconnect();
        }
      },
      {
        threshold,
        rootMargin
      }
    );

    observer.observe(currentRef);

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [threshold, rootMargin]);

  return (
    <div ref={containerRef} className={className}>
      {hasLoaded ? (
        // Render actual children once loaded
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
        >
          {children}
        </motion.div>
      ) : (
        // Render placeholder if component isn't loaded yet
        <div style={{ height: isVisible ? 'auto' : placeholderHeight }}>
          {isVisible ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.09 }}
              className="w-full h-full flex items-center justify-center"
            >
              {placeholder || <PlaceholderLoading />}
            </motion.div>
          ) : placeholder || <PlaceholderLoading />}
        </div>
      )}
    </div>
  );
};

// Simple placeholder loading component
const PlaceholderLoading: React.FC = () => {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-12 h-12 rounded-full border-4 border-primary-200 border-t-primary-600 animate-spin" />
    </div>
  );
};

export default LazyLoad;
