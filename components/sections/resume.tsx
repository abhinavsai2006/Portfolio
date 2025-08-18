"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Magnetic from "../ui/Magnetic";
import ThreeDText from "../ui/ThreeDText";

const Resume = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  
  // Parallax scroll effect
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 0.9]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  // Mouse position for enhanced 3D effect
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [animateSpotlight, setAnimateSpotlight] = useState(false);
  
  // Resume preview card animations
  const cardAnimations = {
    rest: {
      rotate: 0,
      scale: 1,
  transition: { duration: 0.22, type: "tween", ease: "easeOut" }
    },
    hover: {
      rotate: isHovered ? [-1, 1, -1, 0] : 0,
      scale: 1.05,
      transition: {
        rotate: {
          duration: 0.3,
          repeat: isHovered ? 1 : 0,
          repeatType: "reverse" as const
        },
        scale: { duration: 0.4, type: "spring", stiffness: 300, damping: 10 }
      }
    }
  };
  
  // Handle mouse movement for dynamic lighting effect
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!sectionRef.current) return;
    
    const { left, top, width, height } = sectionRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) - 0.5;
    const y = ((e.clientY - top) / height) - 0.5;
    
    setMousePosition({ x, y });
  };
  
  // Periodic spotlight animation
  useEffect(() => {
    const spotlightInterval = setInterval(() => {
      setAnimateSpotlight(true);
      setTimeout(() => setAnimateSpotlight(false), 2000);
    }, 8000);
    
    return () => clearInterval(spotlightInterval);
  }, []);

  return (
    <motion.section 
      ref={sectionRef}
      className="relative py-20 lg:py-28 px-6 overflow-hidden bg-gradient-to-b from-black to-indigo-950/60"
      style={{ opacity, scale }}
      onMouseMove={handleMouseMove}
    >
      {/* Enhanced background decorations */}
      <motion.div 
        className="absolute -z-10 top-20 left-10 w-60 h-60 bg-primary-500/10 rounded-full filter blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          repeat: Infinity,
          duration: 15,
          ease: "easeInOut"
        }}
        style={{ 
          y: y1,
          x: mousePosition.x * -20,
        }}
      />
      <motion.div 
        className="absolute -z-10 bottom-10 right-10 w-80 h-80 bg-accent-500/10 rounded-full filter blur-3xl"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          repeat: Infinity,
          duration: 18,
          ease: "easeInOut",
          delay: 2
        }}
        style={{ 
          y: y2,
          x: mousePosition.x * 20,
        }}
      />
      
      {/* Dynamic spotlight effect */}
      <motion.div 
        className="absolute -z-10 w-[40vw] h-[40vw] bg-gradient-radial from-primary-500/20 via-transparent to-transparent rounded-full filter blur-2xl"
        initial={{ opacity: 0 }}
        animate={{ 
          opacity: animateSpotlight ? [0, 0.8, 0] : 0,
          scale: animateSpotlight ? [0.8, 1.2, 0.8] : 0.8,
        }}
        transition={{
          duration: 2,
          ease: "easeInOut"
        }}
        style={{
          top: '30%',
          left: '50%',
          translateX: '-50%'
        }}
      />
      
      {/* Abstract lines decoration with enhanced interactivity */}
      <div className="absolute inset-0 overflow-hidden -z-10">
        <svg width="100%" height="100%" className="absolute top-0 left-0 opacity-10">
          <pattern
            id="grid-pattern"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
            patternTransform={`rotate(${45 + mousePosition.x * 5})`}
          >
            <line x1="0" y1="0" x2="0" y2="40" stroke="currentColor" strokeWidth="0.5" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid-pattern)" />
        </svg>
      </div>
      
      {/* Floating particles effect */}
      <div className="absolute inset-0 -z-5 opacity-30">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-primary-300/50"
            animate={{
              x: [
                `${Math.random() * 100}%`,
                `${Math.random() * 100}%`,
                `${Math.random() * 100}%`
              ],
              y: [
                `${Math.random() * 100}%`,
                `${Math.random() * 100}%`,
                `${Math.random() * 100}%`
              ],
              scale: [0.8, 1.2, 0.8],
              opacity: [0.5, 0.8, 0.5]
            }}
            transition={{
              duration: 15 + i * 2,
              ease: "linear",
              repeat: Infinity,
              repeatType: "reverse"
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-4"
          >
            <Magnetic>
              <span className="px-4 py-1 border border-primary-500/30 rounded-full text-sm font-medium text-primary-500 dark:text-primary-300 backdrop-blur-sm">
                My Credentials
              </span>
            </Magnetic>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-5"
          >
            <ThreeDText 
              text="Resume" 
              className="text-4xl md:text-5xl lg:text-6xl font-bold gradient-text animate"
            />
          </motion.div>
          
          <motion.p
            className="max-w-2xl mx-auto text-gray-300 text-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            Download my resume to learn more about my skills and experience.
          </motion.p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Resume preview card with 3D effects */}
          <motion.div 
            className="lg:order-2 flex justify-center"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="relative w-full max-w-md aspect-[3/4] tilt-card overflow-hidden perspective"
              initial="rest"
              whileHover="hover"
              animate={isHovered ? "hover" : "rest"}
              variants={cardAnimations}
              onHoverStart={() => setIsHovered(true)}
              onHoverEnd={() => setIsHovered(false)}
              style={{ 
                perspective: "1000px", 
                transformStyle: "preserve-3d",
              }}
            >
              {/* Floating 3D page elements */}
              <motion.div 
                className="absolute inset-0 bg-white/5 rounded-2xl"
                style={{ 
                  transformStyle: "preserve-3d", 
                  transform: "translateZ(-15px) scale(0.98)",
                  boxShadow: "0 15px 50px -15px rgba(0, 0, 0, 0.4)"
                }}
                animate={{
                  rotateX: isHovered ? [0, -2, 0, 2, 0] : 0,
                  rotateY: isHovered ? [0, 3, 0, -3, 0] : 0,
                }}
                transition={{
                  repeat: isHovered ? Infinity : 0,
                  repeatType: "loop",
                  duration: 6,
                }}
              />
              
              {/* Main resume document preview with enhanced 3D effect */}
              <motion.div 
                className="absolute inset-0 glass-card rounded-2xl overflow-hidden bg-gradient-to-tr from-white/10 to-white/5 shadow-2xl border border-white/20"
                style={{ 
                  transformStyle: "preserve-3d", 
                  transform: "translateZ(0)"
                }}
              >
                {/* Resume document header with gradient animation */}
                <motion.div 
                  className="absolute top-0 left-0 w-full h-28 rounded-t-2xl overflow-hidden"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r"
                    animate={{ 
                      backgroundImage: [
                        "linear-gradient(to right, rgba(132, 61, 255, 0.9), rgba(90, 17, 199, 0.9))",
                        "linear-gradient(to right, rgba(90, 17, 199, 0.9), rgba(132, 61, 255, 0.9))",
                        "linear-gradient(to right, rgba(132, 61, 255, 0.9), rgba(90, 17, 199, 0.9))"
                      ]
                    }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  />
                  <motion.div
                    className="absolute inset-0"
                    style={{
                      backgroundImage: "radial-gradient(circle at 30% 20%, rgba(255, 255, 255, 0.25) 0%, transparent 50%)"
                    }}
                    animate={{ opacity: [0.5, 0.8, 0.5] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  />
                  <div className="absolute bottom-0 left-0 w-full h-16 flex items-center px-8" style={{ transform: "translateZ(5px)" }}>
                    <div>
                      <h3 className="text-white text-xl font-bold tracking-tight">Portfolio</h3>
                      <p className="text-white/80 text-sm">Full Stack Developer</p>
                    </div>
                  </div>
                </motion.div>

                {/* Enhanced resume content preview with 3D layered effects */}
                <div className="absolute top-28 left-0 w-full px-8 py-6 space-y-6" style={{ transformStyle: "preserve-3d" }}>
                  {/* Experience section preview */}
                  <motion.div
                    style={{ transform: "translateZ(10px)" }}
                    whileHover={{ scale: 1.02, x: 5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  >
                    <motion.h4 
                      className="text-white/90 font-bold text-sm uppercase tracking-wider mb-3 relative"
                      animate={{ color: ["rgba(255,255,255,0.9)", "rgba(132,61,255,0.9)", "rgba(255,255,255,0.9)"] }}
                      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    >
                      <span className="relative inline-block">
                        Experience
                        <motion.span 
                          className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary-500"
                          animate={{ width: ["0%", "100%", "0%"] }}
                          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                        />
                      </span>
                    </motion.h4>
                    <div className="space-y-3">
                      {[1, 2, 3].map((item, i) => (
                        <motion.div 
                          key={i} 
                          className="flex gap-3"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.15 }}
                          whileHover={{ x: 3 }}
                        >
                          <motion.div 
                            className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-1.5"
                            animate={{ 
                              scale: [1, 1.4, 1],
                              backgroundColor: [
                                "rgb(132, 61, 255)",
                                "rgb(159, 117, 255)",
                                "rgb(132, 61, 255)"
                              ]
                            }}
                            transition={{ duration: 3, delay: i * 1, repeat: Infinity }}
                          />
                          <div className="flex-1">
                            <motion.div 
                              className="h-3.5 rounded-full mb-1.5"
                              style={{ 
                                background: "linear-gradient(90deg, rgba(255,255,255,0.2), rgba(255,255,255,0.15))" 
                              }}
                              animate={{ 
                                width: ["75%", "73%", "75%"],
                                opacity: [0.6, 0.8, 0.6]
                              }}
                              transition={{ duration: 4, repeat: Infinity, delay: i * 0.2 }}
                            />
                            <motion.div 
                              className="h-2.5 rounded-full"
                              style={{ 
                                background: "linear-gradient(90deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))" 
                              }}
                              animate={{ 
                                width: ["40%", "45%", "40%"],
                                opacity: [0.4, 0.6, 0.4]
                              }}
                              transition={{ duration: 4, repeat: Infinity, delay: i * 0.2 + 0.1 }}
                            />
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                  
                  {/* Education section preview */}
                  <motion.div
                    style={{ transform: "translateZ(15px)" }}
                    whileHover={{ scale: 1.02, x: 5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  >
                    <motion.h4 
                      className="text-white/90 font-bold text-sm uppercase tracking-wider mb-3 relative"
                      animate={{ color: ["rgba(255,255,255,0.9)", "rgba(88,142,116,0.9)", "rgba(255,255,255,0.9)"] }}
                      transition={{ duration: 8, repeat: Infinity, ease: "linear", delay: 2 }}
                    >
                      <span className="relative inline-block">
                        Education
                        <motion.span 
                          className="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary-500"
                          animate={{ width: ["0%", "100%", "0%"] }}
                          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        />
                      </span>
                    </motion.h4>
                    <div className="space-y-3">
                      {[1, 2].map((item, i) => (
                        <motion.div 
                          key={i} 
                          className="flex gap-3"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.15 + 0.3 }}
                          whileHover={{ x: 3 }}
                        >
                          <motion.div 
                            className="w-1.5 h-1.5 rounded-full bg-secondary-500 mt-1.5"
                            animate={{ 
                              scale: [1, 1.4, 1],
                              backgroundColor: [
                                "rgb(88, 142, 116)",
                                "rgb(117, 168, 144)",
                                "rgb(88, 142, 116)"
                              ]
                            }}
                            transition={{ duration: 3, delay: i * 1, repeat: Infinity }}
                          />
                          <div className="flex-1">
                            <motion.div 
                              className="h-3.5 rounded-full mb-1.5"
                              style={{ 
                                background: "linear-gradient(90deg, rgba(255,255,255,0.2), rgba(255,255,255,0.15))" 
                              }}
                              animate={{ 
                                width: ["66%", "63%", "66%"],
                                opacity: [0.6, 0.8, 0.6]
                              }}
                              transition={{ duration: 4, repeat: Infinity, delay: i * 0.2 }}
                            />
                            <motion.div 
                              className="h-2.5 rounded-full"
                              style={{ 
                                background: "linear-gradient(90deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))" 
                              }}
                              animate={{ 
                                width: ["33%", "38%", "33%"],
                                opacity: [0.4, 0.6, 0.4]
                              }}
                              transition={{ duration: 4, repeat: Infinity, delay: i * 0.2 + 0.1 }}
                            />
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                  
                  {/* Skills section preview with animated elements */}
                  <motion.div
                    style={{ transform: "translateZ(20px)" }}
                    whileHover={{ scale: 1.02, x: 5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  >
                    <motion.h4 
                      className="text-white/90 font-bold text-sm uppercase tracking-wider mb-3 relative"
                      animate={{ color: ["rgba(255,255,255,0.9)", "rgba(233,179,45,0.9)", "rgba(255,255,255,0.9)"] }}
                      transition={{ duration: 8, repeat: Infinity, ease: "linear", delay: 4 }}
                    >
                      <span className="relative inline-block">
                        Skills
                        <motion.span 
                          className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-500"
                          animate={{ width: ["0%", "100%", "0%"] }}
                          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                        />
                      </span>
                    </motion.h4>
                    <div className="flex flex-wrap gap-2">
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((item, i) => (
                        <motion.div 
                          key={i} 
                          className="h-6 w-14 rounded-full"
                          style={{ 
                            background: i % 3 === 0 
                              ? "linear-gradient(90deg, rgba(132,61,255,0.3), rgba(132,61,255,0.15))"
                              : i % 3 === 1
                                ? "linear-gradient(90deg, rgba(88,142,116,0.3), rgba(88,142,116,0.15))"
                                : "linear-gradient(90deg, rgba(233,179,45,0.3), rgba(233,179,45,0.15))"
                          }}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.05 + 0.5 }}
                          whileHover={{ 
                            scale: 1.05,
                            boxShadow: i % 3 === 0 
                              ? "0 0 8px rgba(132,61,255,0.5)"
                              : i % 3 === 1
                                ? "0 0 8px rgba(88,142,116,0.5)"
                                : "0 0 8px rgba(233,179,45,0.5)"
                          }}
                        />
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Enhanced shimmer effect */}
                <motion.div 
                  className="absolute inset-0 opacity-0 transition-opacity duration-300"
                  style={{ 
                    backgroundImage: "linear-gradient(135deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,0) 100%)",
                    backgroundSize: "200% 200%",
                    transform: "translateZ(30px)",
                  }}
                  animate={{
                    opacity: isHovered ? 1 : 0,
                    backgroundPosition: ["0% 0%", "100% 100%"],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    repeatType: "reverse",
                  }}
                />
                
                {/* Interactive highlight effect */}
                <motion.div 
                  className="absolute inset-0 opacity-0"
                  style={{
                    background: "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.4), transparent 60%)",
                    transform: "translateZ(25px)",
                  }}
                  animate={{ opacity: isHovered ? 0.1 : 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
              
              {/* Enhanced reflection effect */}
              <motion.div 
                className="absolute -bottom-40 left-0 right-0 h-40 transform scale-y-[0.35] blur-sm"
                style={{
                  background: "linear-gradient(to bottom, rgba(255,255,255,0.15), transparent)",
                  transformOrigin: "bottom",
                }}
                animate={{
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              
              {/* Enhanced decorative elements */}
              <motion.div 
                className="absolute -top-8 -right-8 w-16 h-16 rounded-full filter blur-md"
                style={{
                  background: "radial-gradient(circle, rgba(132,61,255,0.4), rgba(132,61,255,0.1))",
                }}
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.4, 0.6, 0.4],
                  x: [0, -5, 0],
                  y: [0, 5, 0],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <motion.div 
                className="absolute -bottom-10 -left-10 w-24 h-24 rounded-full filter blur-md"
                style={{
                  background: "radial-gradient(circle, rgba(233,179,45,0.3), rgba(233,179,45,0.1))",
                }}
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.3, 0.5, 0.3],
                  x: [0, 10, 0],
                  y: [0, -5, 0],
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
              />
              
              {/* New floating accent elements */}
              <motion.div
                className="absolute top-1/3 right-1/4 w-6 h-6 rounded-full filter blur-sm"
                style={{
                  background: "radial-gradient(circle, rgba(88,142,116,0.5), rgba(88,142,116,0.1))",
                  transformOrigin: "center",
                }}
                animate={{
                  scale: [0.8, 1.2, 0.8],
                  opacity: [0.2, 0.5, 0.2],
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5
                }}
              />
            </motion.div>
          </motion.div>
          
          {/* Call to action and info */}
          <motion.div
            className="lg:order-1 text-center lg:text-left"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.h3
              className="text-2xl lg:text-3xl font-bold mb-6 text-white"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Professional Experience & Qualifications
            </motion.h3>
            
            <motion.p
              className="text-gray-300 mb-8 lg:pr-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              Results-driven full-stack developer with a strong foundation in React, Next.js, TypeScript, and Node.js. Experienced in data analytics, Java, and C programming. Passionate about building impactful digital solutions and continuously expanding technical expertise.
            </motion.p>
            
            {/* Resume highlights with enhanced visuals */}
            <motion.div
              className="mb-10 space-y-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              {[
                "Full-stack developer: React, Next.js, TypeScript, Node.js",
                "Skilled in data analytics, Java, and C programming",
                "Certified in Project Management, Java Programming, Data Analytics, and more",
                "Proven ability to deliver successful projects and collaborate in cross-functional teams"
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-3 group"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.1 * index }}
                  whileHover={{ x: 5 }}
                >
                  <motion.div 
                    className="flex-shrink-0 w-2 h-2 rounded-full bg-gradient-to-r from-primary-500 to-primary-700"
                    whileHover={{ scale: 1.5 }}
                    transition={{ type: "spring", stiffness: 500, damping: 10 }}
                  />
                  <p className="text-gray-300 group-hover:text-white transition-colors duration-200">{item}</p>
                </motion.div>
              ))}
            </motion.div>
            {/* Certifications section */}
            <motion.div
              className="mb-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <h4 className="text-xl font-semibold text-white mb-3">Licenses & Certifications</h4>
              <ul className="space-y-1 text-gray-200 text-base">
                <li><span className="text-purple-400">●</span> <strong>Foundations of Project Management</strong> – Google (Aug 2025)</li>
                <li><span className="text-purple-400">●</span> <strong>Fundamentals of Java Programming</strong> – Board Infinity (Aug 2025)</li>
                <li><span className="text-purple-400">●</span> <strong>Data Analytics Job Simulation</strong> – Deloitte Australia / Forage (Jul 2025)</li>
                <li><span className="text-purple-400">●</span> <strong>Mathlab Onramp</strong> – MathWorks (May 2025)</li>
                <li><span className="text-purple-400">●</span> <strong>C Programming For Absolute Beginners</strong> – Udemy (Apr 2025)</li>
              </ul>
            </motion.div>
            
            {/* Download and view buttons with enhanced effects */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <Magnetic>
                <motion.a
                  href="/assets/Resume.pdf"
                  download="AbhinavSai_Resume.pdf"
                  className="px-8 py-4 bg-gradient-to-r from-primary-500 via-primary-600 to-primary-700 text-white font-medium rounded-full shadow-lg hover-lift hover-glow transition-all duration-300 flex items-center justify-center gap-2 group relative overflow-hidden"
                  whileHover={{
                    boxShadow: "0 10px 25px -5px rgba(132, 61, 255, 0.4)"
                  }}
                >
                  {/* Button background animation */}
                  <motion.span 
                    className="absolute inset-0 bg-gradient-to-r from-primary-600 via-primary-500 to-primary-600 opacity-0"
                    initial={{ backgroundPosition: "0% 0%" }}
                    whileHover={{ 
                      opacity: 1,
                      backgroundPosition: ["0% 0%", "100% 0%", "0% 0%"]
                    }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                  
                  <motion.span 
                    className="absolute inset-0 opacity-0"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: [0, 0.5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    style={{
                      background: "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.2), transparent 60%)"
                    }}
                  />
                  
                  <motion.svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="h-5 w-5 relative z-10" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                    animate={{ y: [0, 2, 0] }}
                    transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </motion.svg>
                  <span className="relative z-10">Download Resume</span>
                </motion.a>
              </Magnetic>
              
              <Magnetic>
                <motion.a
                  href="/assets/Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 border border-white/20 hover:border-primary-500 dark:hover:border-primary-500 font-medium rounded-full hover-lift transition-all duration-300 text-white flex items-center justify-center gap-2 group relative overflow-hidden"
                  whileHover={{
                    borderColor: "rgba(132, 61, 255, 0.5)"
                  }}
                >
                  {/* Border animation */}
                  <motion.span 
                    className="absolute inset-0 border border-primary-500 opacity-0 rounded-full"
                    initial={{ scale: 0.8 }}
                    whileHover={{ 
                      scale: 1.1, 
                      opacity: [0, 0.3, 0],
                      borderWidth: [1, 2, 1]
                    }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                  
                  <motion.svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="h-5 w-5 relative z-10" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                    whileHover={{ rotate: 45 }}
                    transition={{ type: "spring", stiffness: 300, damping: 10 }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </motion.svg>
                  <span className="relative z-10">View Online</span>
                </motion.a>
              </Magnetic>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default Resume;
