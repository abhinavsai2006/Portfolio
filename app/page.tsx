"use client";

import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Resume from "@/components/sections/resume";
import Contact from "@/components/sections/Contact";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ThemeToggle from "@/components/layout/ThemeToggle";
import Section from "@/components/ui/Section";
import Loader from "@/components/Loader";
import { useState, useEffect } from "react";

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-sky-50 dark:from-slate-900 dark:via-indigo-950 dark:to-slate-900 text-black dark:text-white transition-all duration-700">
      <Navbar />
      <ThemeToggle />
      
      <Section id="hero" className="min-h-[90vh] flex items-center justify-center">
        <Hero />
      </Section>

      <Section id="about" delay={0.2}>
        <About />
      </Section>

      <Section id="projects" delay={0.3}>
        <Projects />
      </Section>

      <Section id="resume" delay={0.4}>
        <Resume />
      </Section>

      <Section id="contact" delay={0.5}>
        <Contact />
      </Section>

      <Footer />
    </main>
  );
}
