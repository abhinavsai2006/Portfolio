"use client";

import { motion, useAnimation } from 'framer-motion';
import Image from 'next/image';
import TechBadge from '../ui/TechBadge';
import { useEffect } from 'react';
import { use3DCardEffect } from '@/hooks/use3DCardEffect';
import { usePerformanceOptimization } from '@/hooks/usePerformanceOptimizations';

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  demoLink: string;
  githubLink: string;
  featured?: boolean;
  index?: number;
  // category?: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  description,
  image,
  technologies,
  demoLink,
  githubLink,
  featured = false,
  index = 0,
  // category,
}) => {
  // Use performance optimization hooks with enhanced visuals
  const { shouldReduceMotion } = usePerformanceOptimization();
  
  // Use smooth 3D effect with dampening for more natural movement
  const strength = shouldReduceMotion ? 0 : 15;
  const dampingFactor = 0.12; // Lower = smoother, higher = more responsive
  
  const { 
    cardRef, 
    rotateX, 
    rotateY, 
    scale, 
    isHovered, 
    handleMouseEnter, 
    handleMouseLeave, 
    handleMouseMove 
  } = use3DCardEffect({ 
    strength, 
    scale: featured ? 1.07 : 1.05,
    dampingFactor // Apply smoother animation using our dampening factor
  });
  // Animation controls for featured badge
  const badgeControls = useAnimation();
  // const [loaded, setLoaded] = useState(false);
  
  useEffect(() => {
    if (isHovered) {
      badgeControls.start({
        scale: [1, 1.1, 1],
        transition: { duration: 0.6, repeat: Infinity, repeatType: "reverse" }
      });
    } else {
      badgeControls.stop();
      badgeControls.set({ scale: 1 });
    }
  }, [isHovered, badgeControls]);

  return (    <motion.div
      ref={cardRef}
      className={`tilt-card glass-card rounded-2xl overflow-hidden shadow-xl transition-all duration-200 group relative ${featured ? 'border border-accent-500/30' : ''}`}
      style={{
        perspective: 800,
        transformStyle: "preserve-3d",
        rotateX: Math.abs(rotateX) > 20 ? 20 * Math.sign(rotateX) : rotateX,
        rotateY: Math.abs(rotateY) > 20 ? 20 * Math.sign(rotateY) : rotateY,
        scale,
        willChange: isHovered ? 'transform' : 'auto',
      }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ 
        opacity: 1, 
        y: 0,
        transition: { 
          duration: 0.28, 
          ease: [0.23, 1, 0.32, 1], 
          delay: index * 0.04 
        }
      }}
      viewport={{ once: true, margin: "-1%" }}
      onMouseMove={isHovered ? handleMouseMove : undefined}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Card glow effect */}
      <motion.div 
        className="absolute -inset-0.5 rounded-2xl opacity-0 group-hover:opacity-100 z-0"
        initial={{ opacity: 0 }}
        animate={{
          opacity: isHovered ? 1 : 0,
          transition: { duration: 0.6 }
        }}
        style={{
          background: 'linear-gradient(120deg, rgba(99, 102, 241, 0.8), rgba(168, 85, 247, 0.8), rgba(236, 72, 153, 0.8))',
          filter: 'blur(8px)',
        }}
      />
        {/* Image Container with enhanced parallax effect */}
      <div className="relative w-full aspect-video overflow-hidden">
        <motion.div
          className="absolute inset-0 z-10 bg-gradient-to-b from-indigo-900/30 via-purple-900/30 to-fuchsia-900/40"
          style={{
            transformStyle: "preserve-3d",
            transformOrigin: "center center",
            translateZ: isHovered ? "12px" : "0px"
          }}
          animate={{
            translateZ: isHovered ? "12px" : "0px"
          }}
          transition={{ 
            duration: 0.18,
            ease: [0.23, 1, 0.32, 1]
          }}
        >
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-400 scale-105 group-hover:scale-107"
            // onLoadingComplete={(img) => setLoaded(true)}
            {...(featured ? { priority: true } : { loading: "lazy" })}
          />
          
          {/* Enhanced Image Overlay Effect */}
          <motion.div 
            className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/10 to-black/70 transition-opacity"
            initial={{ opacity: 0.5 }}
            animate={{ 
              opacity: isHovered ? 0.65 : 0.5,
              translateZ: isHovered ? "8px" : "0px"
            }}
            transition={{ duration: 0.15 }}
            style={{ transformStyle: "preserve-3d" }}
          />
          
          {/* Improved Light reflection effect */}
          <motion.div 
            className="absolute inset-0 opacity-0"
            animate={{ 
              opacity: isHovered ? 0.25 : 0,
              translateZ: isHovered ? "10px" : "0px"
            }}
            transition={{ duration: 0.15 }}
            style={{
              background: 'linear-gradient(135deg, transparent 20%, rgba(255, 255, 255, 0.3) 50%, transparent 80%)',
              backgroundSize: '200% 200%',
              backgroundPosition: isHovered ? 'right bottom' : 'left top',
              transformStyle: "preserve-3d"
            }}
          />
        </motion.div>
      </div>      {/* Content with enhanced 3D transform */}
      <motion.div 
  className="relative p-8 bg-white/80 dark:bg-slate-900/90 z-20 shadow-lg"
        animate={{
          translateZ: isHovered ? "40px" : "0px"
        }}
        transition={{ 
          duration: 0.6, 
          ease: [0.23, 1, 0.32, 1] 
        }}
        style={{
          transformStyle: "preserve-3d",
          transformOrigin: "center center",
        }}
      >
        <motion.h3 
          className="text-2xl font-bold mb-3 text-gray-900 dark:text-white relative inline-block drop-shadow-lg"
          animate={{
            translateZ: isHovered ? "15px" : "0px",
            y: isHovered ? -5 : 0
          }}
          transition={{ 
            duration: 0.7, 
            ease: [0.23, 1, 0.32, 1],
            delay: 0.05
          }}
          style={{ transformStyle: "preserve-3d" }}
        >
          {title}
          <motion.span 
            className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"
            initial={{ width: "0%" }}
            animate={{ width: isHovered ? "100%" : "0%" }}
            transition={{ duration: 0.5, delay: isHovered ? 0.1 : 0 }}
          />
        </motion.h3>

        <motion.p 
          className="text-gray-800 dark:text-gray-100 mb-6 line-clamp-3 drop-shadow"
          animate={{
            translateZ: isHovered ? "20px" : "0px",
            y: isHovered ? -3 : 0,
            opacity: isHovered ? 1 : 0.85
          }}
          transition={{ 
            duration: 0.5, 
            ease: [0.23, 1, 0.32, 1],
            delay: 0.1
          }}
          style={{ transformStyle: "preserve-3d" }}
        >
          {description}
        </motion.p>

        {/* Technologies */}
        <motion.div 
          className="flex flex-wrap gap-2 mb-6"
          animate={{
            translateZ: isHovered ? "25px" : "0px",
            y: isHovered ? -2 : 0,
            opacity: isHovered ? 1 : 0.9
          }}
          transition={{ 
            duration: 0.5, 
            ease: [0.23, 1, 0.32, 1],
            delay: 0.15
          }}
          style={{ transformStyle: "preserve-3d" }}
        >
          {technologies.map((tech, index) => (
            <TechBadge
              key={tech}
              name={tech}
              style={{ 
                animationDelay: `${index * 100}ms`,
                scale: 0.85,
              }}
            />
          ))}
        </motion.div>

        {/* Action buttons with enhanced hover effects */}
        <motion.div 
          className="flex gap-4"
          animate={{
            translateZ: isHovered ? "35px" : "0px",
            y: isHovered ? -2 : 0,
            opacity: isHovered ? 1 : 0.95
          }}
          transition={{ 
            duration: 0.6, 
            ease: [0.23, 1, 0.32, 1],
            delay: 0.2
          }}
          style={{ transformStyle: "preserve-3d" }}
        >          <motion.a
            href={demoLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-medium transition-all duration-300 relative overflow-hidden shadow-lg hover:shadow-purple-500/25"
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 10px 25px -5px rgba(168, 85, 247, 0.4)"
            }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="relative z-10">Live Demo</span>
            <motion.span 
              className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-fuchsia-500"
              initial={{ x: "-100%" }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.4 }}
            />
          </motion.a>
          <motion.a
            href={githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-full border border-gray-300 dark:border-gray-600 hover:border-purple-500 dark:hover:border-purple-500 font-medium transition-all duration-300 relative overflow-hidden"
            whileHover={{ 
              scale: 1.05,
              backgroundColor: "rgba(168, 85, 247, 0.1)"
            }}
            whileTap={{ scale: 0.98 }}
          >
            View Code
          </motion.a>
        </motion.div>

        {/* Enhanced decorative elements */}
        <motion.div 
          className="absolute top-0 right-0 w-24 h-24 opacity-0 pointer-events-none"
          animate={{ 
            opacity: isHovered ? 0.3 : 0,
            rotate: isHovered ? 15 : 0
          }}
          transition={{ duration: 0.8 }}
          style={{
            background: 'radial-gradient(circle, rgba(139, 92, 246, 0.7) 0%, transparent 70%)',
            borderRadius: '50%',
            transform: 'translate(30%, -30%)',
            filter: 'blur(10px)'
          }} 
        />
      </motion.div>
    </motion.div>
  );
};

export default ProjectCard;