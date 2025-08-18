"use client";

import { projects, projectCategories } from "@/lib/data";
import { motion, useScroll, useTransform, AnimatePresence, useAnimation } from "framer-motion";
import { useState, useRef } from "react";
import ProjectCard from "./ProjectCard";
import Magnetic from "../ui/Magnetic";
import ThreeDText from "../ui/ThreeDText";
import { usePerformanceOptimization } from "@/hooks/usePerformanceOptimizations";

import ScrollToTop from "../ui/ScrollToTop";

const Projects = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  // Use performance optimization hook
  const { isLowPowerDevice, shouldReduceMotion } = usePerformanceOptimization();
  
  // State for project filtering and interaction
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [spotlightProject, setSpotlightProject] = useState<number | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  
  // Animation controls for dynamic effects
  const categoryControls = useAnimation();
  const spotlightControls = useAnimation();
  
  // Create parallax scroll effect with optimized performance
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -100]);
    // Get filtered projects based on active category
  const filteredProjects = activeCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeCategory);
  
  // Debug logging
  // Remove debug logging in production
  // if (process.env.NODE_ENV === 'development') {
  //   console.log('Active category:', activeCategory);
  //   console.log('Available projects:', projects);
  //   console.log('Filtered projects:', filteredProjects);
  // }
    
  // Handle category change with animated transition
  const handleCategoryChange = async (category: string) => {
    if (category === activeCategory || isAnimating) return;
    
    setIsAnimating(true);
    
    await categoryControls.start({
      y: 20,
      opacity: 0,
  transition: { duration: 0.15 }
    });
    
    setActiveCategory(category);
    
    await categoryControls.start({
      y: 0,
      opacity: 1,
  transition: { duration: 0.22, delay: 0.03 }
    });
    
    setIsAnimating(false);
  };
  
  // Handle spotlight project hover effects
  const handleProjectHover = (index: number | null) => {
    // Only apply spotlight effects on higher-end devices
    if (!isLowPowerDevice) {
      setSpotlightProject(index);
      
      if (index !== null) {
        spotlightControls.start({
          scale: 1,
          opacity: 0.15,
          transition: { duration: 0.22 }
        });
      } else {
        spotlightControls.start({
          scale: 1.5,
          opacity: 0,
          transition: { duration: 0.22 }
        });
      }
    }
  };
  
  // Track performance metrics for animations
  // Remove FPS tracking for production performance

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-20 px-6"
    >
      {/* Background decorations with performance optimization */}
      {!isLowPowerDevice && (
        <>
          <motion.div
            className="absolute -z-10 top-40 left-10 w-72 h-72 bg-primary-500/10 rounded-full filter blur-3xl"
            style={{ y: y1, willChange: 'transform' }}
          />
          <motion.div
            className="absolute -z-10 bottom-20 right-10 w-96 h-96 bg-accent-500/10 rounded-full filter blur-3xl"
            style={{ y: y2, willChange: 'transform' }}
          />
        </>
      )}
      
      {/* Spotlight effect overlay */}
      {!shouldReduceMotion && spotlightProject !== null && (
        <motion.div
          className="fixed inset-0 bg-black pointer-events-none z-10"
          initial={{ opacity: 0, scale: 1.5 }}
          animate={spotlightControls}
        />
      )}

      <div className="max-w-6xl mx-auto">
        <div className="mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.22 }}
            className="mb-4"
          >
            <Magnetic>
              <span className="px-4 py-1 border border-primary-500/30 rounded-full text-sm font-medium text-primary-500 dark:text-primary-300 backdrop-blur-sm">
                My Work
              </span>
            </Magnetic>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.22, delay: 0.04 }}
          >
            <ThreeDText
              text="Featured Projects"
              className="text-4xl md:text-5xl lg:text-6xl font-bold gradient-text animate mb-4"
            />
          </motion.div>

          <motion.p
            className="max-w-2xl mx-auto text-gray-600 dark:text-gray-300 text-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.22, delay: 0.06 }}
          >
            Explore some of my recent work and personal projects that showcase my
            skills and passion for creating beautiful digital experiences.
          </motion.p>
        </div>
        
      {/* Project category filter with enhanced animation */}
      <motion.div
        className="flex flex-wrap justify-center gap-3 mb-12"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
  transition={{ duration: 0.28, delay: 0.06 }}
      >
        {projectCategories.map((category) => (
          <motion.button
            key={category.id}
            whileHover={{ scale: 1.1, boxShadow: "0 4px 20px rgba(99,102,241,0.15)" }}
            whileTap={{ scale: 0.98 }}
            className={`px-4 py-2 rounded-full ${
              activeCategory === category.id
                ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
            } font-medium transition-all duration-300`}
            onClick={() => handleCategoryChange(category.id)}
            aria-pressed={activeCategory === category.id}
          >
            {category.label}
          </motion.button>
        ))}
      </motion.div>

        {/* Project Grid with filterable projects and spotlight effect */}
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-2 gap-10"
          animate={categoryControls}
          initial={{ opacity: 1, y: 0 }}
        >
          <AnimatePresence mode="wait">
            {filteredProjects.map((project, index) => (
              <motion.div 
                key={project.title}
                className="flex"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.22, delay: index * 0.03 }}
                onMouseEnter={() => handleProjectHover(index)}
                onMouseLeave={() => handleProjectHover(null)}
                layoutId={`project-${project.title}`}
              >
                <ProjectCard
                  title={project.title}
                  description={project.description}
                  image={project.image || "/assets/project-placeholder.jpg"}
                  technologies={project.techStack}
                  demoLink={project.live || "#"}
                  githubLink={project.github || "#"}
                  featured={project.featured}
                  index={index}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state when no projects match filter */}
        {filteredProjects.length === 0 && (
          <motion.div 
            className="text-center py-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <p className="text-xl text-gray-500">No projects found in this category.</p>
            <button 
              className="mt-4 px-6 py-2 bg-primary-500 text-white rounded-full"
              onClick={() => handleCategoryChange('all')}
            >
              View all projects
            </button>
          </motion.div>
        )}

        {/* See more projects button */}
        {filteredProjects.length > 0 && (
          <motion.div
            className="flex justify-center mt-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.22, delay: 0.08 }}
          >
            <Magnetic>
              <button className="px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-medium rounded-full shadow-lg hover-lift hover-glow transition-all duration-300 flex items-center gap-2">
                <span>View All Projects</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="motion-safe:animate-bounce-x"
                >
                  <path d="M5 12h14"></path>
                  <path d="m12 5 7 7-7 7"></path>
                </svg>
              </button>
            </Magnetic>
          </motion.div>
        )}

        {/* Floating particles for visual interest - optimized for performance */}
        {!isLowPowerDevice && (
          <div className="relative h-20 mt-16">
            {Array.from({ length: 2 }).map((_, i) => (
              <motion.div
                key={`particle-${i}`}
                className={`absolute w-4 h-4 rounded-full ${
                  i % 2 === 0 
                    ? 'bg-primary-500/40' 
                    : 'bg-accent-500/40'
                } blur-sm`}
                animate={{
                  x: [0, 60, 120, 0],
                  y: [0, -30, -15, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 12 + i * 3,
                  ease: "linear",
                }}
                style={{ willChange: 'transform' }}
              />
            ))}
          </div>
        )}
      </div>
      <ScrollToTop />
    </section>
  );
};

export default Projects;
