"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import TechBadge from "../ui/TechBadge";
import ThreeDText from "../ui/ThreeDText";
import Magnetic from "../ui/Magnetic";

const Hero = () => {
  const technologies = ["React", "Next.js", "TypeScript", "Tailwind CSS"];
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Create particles effect (small version just for hero section)
    const createParticles = () => {
      const container = heroRef.current;
      if (!container) return;

      const particleCount = 20;
      const colors = ["#843dff", "#588e74", "#e9b32d", "#9f75ff"];

      for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement("div");

        // Set particle styles
        particle.style.position = "absolute";
        particle.style.width = `${Math.random() * 4 + 2}px`;
        particle.style.height = `${Math.random() * 4 + 2}px`;
        particle.style.borderRadius = "50%";
        particle.style.backgroundColor =
          colors[Math.floor(Math.random() * colors.length)];
        particle.style.opacity = `${Math.random() * 0.5 + 0.1}`;
        particle.style.filter = `blur(${Math.random() * 2}px)`;
        particle.style.boxShadow = `0 0 ${Math.random() * 10}px ${colors[Math.floor(
          Math.random() * colors.length
        )]}`;

        // Position and animation
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.animation = `float ${Math.random() * 10 + 5}s linear infinite`;
        particle.style.animationDelay = `${Math.random() * 5}s`;

        container.appendChild(particle);
      }
    };

    createParticles();
  }, []);

  return (
    <div
      ref={heroRef}
      className="relative flex flex-col-reverse lg:flex-row items-center justify-between gap-12 overflow-hidden py-10"
    >
      {/* Background shapes */}
      <div className="absolute -z-10 top-0 left-0 w-72 h-72 bg-primary-500/10 rounded-full filter blur-3xl animate-pulse-slow" />
      <div
        className="absolute -z-10 bottom-0 right-0 w-96 h-96 bg-accent-500/10 rounded-full filter blur-3xl animate-pulse-slow"
        style={{ animationDelay: "2s" }}
      />

      {/* Left side - Text content */}
      <motion.div
        className="flex-1 text-center lg:text-left z-10"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-4"
        >
          <Magnetic strength={20}>
            <span className="px-4 py-1 border border-primary-500/30 rounded-full text-sm font-medium text-primary-500 dark:text-primary-300 backdrop-blur-sm">
              B.Tech CSE Student @ VIT-AP University
            </span>
          </Magnetic>
        </motion.div>

        <motion.h1
          className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-4 leading-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <span className="block">Hi, I&rsquo;m </span>
          <ThreeDText
            text="Abhinav Sai"
            className="gradient-text animate text-5xl md:text-7xl lg:text-8xl font-black"
          />
        </motion.h1>

        <motion.p
          className="mt-6 text-xl text-gray-600 dark:text-gray-300 max-w-xl body-text"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          I am a Computer Science and Engineering student with a keen interest in programming, creative problem-solving, and real-world applications of technology. Currently exploring software development, AI, and automation. Open to learning opportunities, internships, and collaborations!
        </motion.p>

        <motion.div
          className="mt-8 flex flex-wrap gap-3 justify-center lg:justify-start"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          {technologies.map((tech, index) => (
            <TechBadge
              key={tech}
              name={tech}
              className="animate-float"
              style={{
                animationDelay: `${index * 0.2}s`,
              }}
            />
          ))}
        </motion.div>

        <motion.div
          className="mt-10 flex gap-4 justify-center lg:justify-start"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <Magnetic>
            <a href="#projects" className="px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white font-medium rounded-full shadow-lg hover-lift hover-glow transition-all duration-300 gradient-border focus:outline-none focus:ring-2 focus:ring-primary-500/50">
              View My Work
            </a>
          </Magnetic>

          <Magnetic>
            <a href="#contact" className="px-8 py-4 border border-gray-300 dark:border-gray-700 hover:border-primary-500 dark:hover:border-primary-500 font-medium rounded-full hover-lift transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500/50">
              Contact Me
            </a>
          </Magnetic>
        </motion.div>
      </motion.div>

      {/* Right side - Profile image with effects */}
      <motion.div
        className="relative flex-1 flex justify-center"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
      >
        <div className="relative w-72 h-72 md:w-96 md:h-96">
          {/* Animated blob background */}
          <div
            className="absolute inset-0 bg-gradient-to-br from-primary-500/30 via-accent-500/30 to-secondary-500/30 rounded-full animate-morph filter blur-md"
            style={{ transform: "scale(1.1)" }}
          />

          {/* Glowing border effect */}
          <div className="absolute inset-0 rounded-full animate-morph border-2 border-white/20 animate-glow-pulse" />

          {/* Profile image */}
          <div className="absolute inset-0 overflow-hidden rounded-full animate-morph">
            <Image
              src="/public/assets/profile.png"
              alt="Profile"
              fill
              priority
              className="object-cover blur-up transition-all duration-1000"
              onLoad={(e) =>
                (e.target as HTMLImageElement).classList.add("loaded")
              }
            />
          </div>

          {/* Overlay glass effect */}
          <div className="absolute inset-0 rounded-full animate-morph bg-gradient-to-tr from-white/10 to-transparent" />

          {/* Decorative elements */}
          <div className="absolute -top-8 -right-8 w-20 h-20 bg-accent-500/20 rounded-full filter blur-md animate-float" />
          <div
            className="absolute -bottom-10 -left-5 w-20 h-20 bg-primary-400/20 rounded-full filter blur-md animate-float"
            style={{ animationDelay: "2s" }}
          />
        </div>
      </motion.div>
    </div>
  );
};

export default Hero;
