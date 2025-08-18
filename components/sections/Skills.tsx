'use client';

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Magnetic from "../ui/Magnetic";
import ThreeDText from "../ui/ThreeDText";

// Define TypeScript interfaces
interface Skill {
  name: string;
  level: number;
  icon: string;
}

interface SkillCategory {
  name: string;
  color: string;
  icon: string;
  skills: Skill[];
}

// Expanded skills list with categories
const skillCategories: SkillCategory[] = [
  {
    name: "Frontend",
    color: "from-primary-500 to-indigo-700",
    icon: "⚛️",
    skills: [
      { name: "React", level: 92, icon: "⚛️" },
      { name: "Next.js", level: 88, icon: "▲" },
      { name: "TypeScript", level: 85, icon: "🔷" },
      { name: "Tailwind CSS", level: 90, icon: "🎨" },
      { name: "Framer Motion", level: 82, icon: "✨" }
    ]
  },
  {
    name: "Backend",
    color: "from-secondary-500 to-emerald-700",
    icon: "🖥️",
    skills: [
      { name: "Node.js", level: 85, icon: "🟢" },
      { name: "Express", level: 80, icon: "🚂" },
      { name: "Python", level: 75, icon: "🐍" },
      { name: "MongoDB", level: 78, icon: "🍃" },
      { name: "GraphQL", level: 72, icon: "◼️" }
    ]
  },
  {
    name: "Tools",
    color: "from-accent-500 to-amber-700",
    icon: "🔧",
    skills: [
      { name: "Git", level: 88, icon: "🔄" },
      { name: "Docker", level: 70, icon: "🐳" },
      { name: "AWS", level: 65, icon: "☁️" },
      { name: "Figma", level: 75, icon: "🖌️" },
      { name: "Jest", level: 72, icon: "🧪" }
    ]
  }
];

interface SkillBarProps {
  name: string;
  level: number;
  icon: string;
  isInView: boolean;
}

const SkillBar = ({ name, level, icon, isInView }: SkillBarProps) => {
  return (
    <div className="relative mb-8 hover-lift">
      <div className="flex justify-between mb-2 items-center">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{icon}</span>
          <span className="font-semibold text-base md:text-lg text-zinc-800 dark:text-zinc-200">{name}</span>
        </div>
        <span className="text-sm md:text-base text-zinc-600 dark:text-zinc-400 font-mono">{level}%</span>
      </div>
      
      {/* Skill bar background with glass effect */}
      <div className="w-full h-3 md:h-4 rounded-full bg-white/20 dark:bg-black/20 backdrop-blur-sm border border-white/30 dark:border-white/10 overflow-hidden">
        {/* Animated progress with gradient */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: isInView ? `${level}%` : 0 }}
          transition={{ duration: 0.32, ease: "easeOut", delay: 0.04 }}
          className={`h-full rounded-full bg-gradient-to-r from-primary-600 to-accent-500 relative overflow-hidden`}
        >
          {/* Shimmer effect */}
          <div className="absolute inset-0 shimmer"></div>
          
          {/* Animated particles */}
          <div className="absolute top-0 right-0 h-full aspect-square rounded-full bg-white/30 blur-sm"></div>
        </motion.div>
      </div>
    </div>
  );
};

interface SkillCategoryProps {
  category: SkillCategory;
  index: number;
}

const SkillCategory = ({ category, index }: SkillCategoryProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div 
      ref={ref}
      className="tilt-card glass-card rounded-2xl p-6 md:p-8 backdrop-blur-md"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
  transition={{ duration: 0.22, delay: index * 0.03 }}
    >
      <div className="mb-6 flex items-center gap-3">
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center text-white text-xl`}>
          {category.icon}
        </div>
        <h3 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white">
          {category.name}
        </h3>
      </div>

      <div className="space-y-3">
        {category.skills.map((skill: Skill) => (
          <SkillBar 
            key={skill.name} 
            name={skill.name} 
            level={skill.level} 
            icon={skill.icon}
            isInView={isInView}
          />
        ))}
      </div>
    </motion.div>
  );
};

const Skills = () => {
  return (
    <section className="relative overflow-hidden py-20">
      {/* Background decorations */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-primary-500/10 rounded-full filter blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-accent-500/10 rounded-full filter blur-3xl animate-pulse-slow" style={{ animationDelay: "2s" }}></div>
      
      <div className="max-w-6xl mx-auto px-6">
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
                What I Do Best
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
              text="My Skills" 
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
            I&rsquo;ve built expertise across multiple technologies to create seamless, 
            full-stack applications with beautiful user interfaces.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {skillCategories.map((category, index) => (
            <SkillCategory key={category.name} category={category} index={index} />
          ))}
        </div>
        
        {/* Floating particles for visual interest */}
        <div className="relative h-20 mt-16">
          <motion.div
            className="absolute w-3 h-3 rounded-full bg-primary-500/50 blur-sm"
            animate={{
              x: [0, 100, 50, 200, 0],
              y: [0, -50, -20, -80, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 15,
              ease: "linear"
            }}
          />
          <motion.div
            className="absolute w-2 h-2 rounded-full bg-accent-500/50 blur-sm"
            animate={{
              x: [200, 100, 250, 50, 200],
              y: [0, -60, -30, -70, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 18,
              ease: "linear"
            }}
          />
          <motion.div
            className="absolute w-4 h-4 rounded-full bg-secondary-500/50 blur-sm"
            animate={{
              x: [100, 200, 300, 150, 100],
              y: [0, -40, -10, -60, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 20,
              ease: "linear"
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default Skills;
