"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import SectionIcon from "../ui/SectionIcon";
import Magnetic from "../ui/Magnetic";
import ThreeDText from "../ui/ThreeDText";

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  // Parallax scroll effect
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -100]);

  // Experience items with animations
  const experiences = [
    {
      title: "IEEE Student Branch VIT-AP",
      years: "Member (Jul 2025 - Present)",
      icon: "web",
      color: "from-primary-500 to-indigo-500",
    },
    {
      title: "CSI Chapter VIT-AP",
      years: "Member (Nov 2024 - Present)",
      icon: "design",
      color: "from-secondary-500 to-emerald-500",
    },
  ];

  return (
    <motion.div
      ref={sectionRef}
      className="relative"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 via-accent-500/5 to-secondary-500/5 rounded-3xl -z-10" />
      <motion.div
        className="absolute -z-10 top-10 left-10 w-40 h-40 bg-primary-400/10 rounded-full filter blur-3xl"
        style={{ y: y1 }}
      />
      <motion.div
        className="absolute -z-10 bottom-10 right-10 w-60 h-60 bg-accent-400/10 rounded-full filter blur-3xl"
        style={{ y: y2 }}
      />

      {/* Content container with enhanced glass effect */}
      <div className="glass-card rounded-3xl p-8 lg:p-12 border border-white/20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image side with advanced effects */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-full aspect-square max-w-md mx-auto">
              {/* Animated blob background */}
              <div
                className="absolute inset-0 bg-gradient-to-br from-primary-500/30 via-accent-500/30 to-secondary-500/30 rounded-full animate-morph filter blur-md -z-10"
                style={{ transform: "scale(1.2)" }}
              />

              {/* Rotating gradient border */}
              <div className="absolute inset-0 rounded-full animate-morph overflow-hidden -z-10">
                <div
                  className="absolute inset-0 bg-gradient-to-r from-primary-500 via-accent-500 to-secondary-500 animate-spin-slow opacity-70"
                  style={{ animationDuration: "8s" }}
                />
              </div>

              {/* Profile image with effects */}
              <div className="relative w-full h-full overflow-hidden rounded-full animate-morph">
                <Image
                  src="/public/assets/profile.png"
                  alt="About me"
                  fill
                  className="object-cover transition-all duration-1000 hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-tr from-primary-500/20 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-bl from-accent-500/20 to-transparent" />

                {/* Reflective overlay */}
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                  <div className="absolute inset-0 shimmer"></div>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-5 -right-5 w-16 h-16 bg-accent-500/30 rounded-full filter blur-md animate-float" />
              <div
                className="absolute -bottom-3 -left-7 w-20 h-20 bg-primary-500/30 rounded-full filter blur-md animate-float"
                style={{ animationDelay: "2s" }}
              />
            </div>
          </motion.div>

          {/* Content side with enhanced typography and effects */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-2"
            >
              <Magnetic>
                <span className="px-4 py-1 border border-primary-500/30 rounded-full text-sm font-medium text-primary-500 dark:text-primary-300 backdrop-blur-sm">
                  Get to know me
                </span>
              </Magnetic>
            </motion.div>

            <motion.h2
              className="text-4xl font-bold mb-6 relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <ThreeDText
                text="About Me"
                className="gradient-text animate"
              />
            </motion.h2>

            <motion.p
              className="text-gray-800 dark:text-gray-100 mb-6 leading-relaxed text-lg body-text"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              I am a Computer Science and Engineering student with a keen interest in programming, creative problem-solving, and real-world applications of technology. I enjoy learning new concepts, building small projects, and improving my skills every day.<br/><br/>
              Currently exploring areas like software development, artificial intelligence, and automation. Open to learning opportunities, internships, and collaborations that help me grow and make a positive impact.
            </motion.p>

            <motion.div className="mb-8">
              <h3 className="font-bold text-lg mb-2 gradient-text">Education</h3>
              <ul className="list-disc ml-6 text-gray-700 dark:text-gray-300">
                <li><b>VIT-AP University</b> — B.Tech CSE (AI & ML), 2024 - 2028</li>
                <li><b>Narayana Junior College</b> — Intermediate, 2022 - 2024</li>
                <li><b>Sri Chaitanya Techno School</b> — 10th Standard, 2019 - 2020</li>
              </ul>
            </motion.div>

            <motion.div className="mb-8">
              <h3 className="font-bold text-lg mb-2 gradient-text">Certifications</h3>
              <ul className="list-disc ml-6 text-gray-700 dark:text-gray-300">
                <li>Foundations of Project Management (Google, Aug 2025)</li>
                <li>Fundamentals of Java Programming (Board Infinity, Aug 2025)</li>
                <li>Deloitte Australia - Data Analytics Job Simulation (Forage, Jul 2025)</li>
                <li>Mathlab Onramp (MathWorks, May 2025)</li>
                <li>C Programming For Absolute Beginners (Udemy, Apr 2025)</li>
              </ul>
            </motion.div>

            <motion.div className="mb-8">
              <h3 className="font-bold text-lg mb-2 gradient-text">Languages</h3>
              <ul className="list-disc ml-6 text-gray-700 dark:text-gray-300">
                <li>English — Full professional proficiency</li>
                <li>Telugu — Native or bilingual proficiency</li>
                <li>Hindi — Limited working proficiency</li>
              </ul>
            </motion.div>

            {/* Experience cards with enhanced effects */}
            <motion.div
              className="grid grid-cols-2 gap-4 mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.title}
                  className="glass-card p-4 rounded-xl hover-lift tilt-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center bg-gradient-to-br ${exp.color} text-white text-xl`}
                    >
                      <SectionIcon name={exp.icon} className="text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-white">
                        {exp.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {exp.years}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Call to action */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <Magnetic>
                <button className="px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-medium rounded-full hover-lift hover-glow transition-all duration-300">
                  Download Resume
                </button>
              </Magnetic>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default About;
