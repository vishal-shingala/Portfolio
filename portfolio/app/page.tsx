"use client";

import { useRef } from "react";
import AboutMe from "@/components/AboutMe";
import SkillsOrbit from "@/components/SkillsOrbit";
import GitHubStation from "@/components/GitHubStation";
import ContactForm from "@/components/ContactForm";
import { motion, useScroll, useTransform } from "framer-motion";
import dynamic from "next/dynamic";

const ThreeCanvas = dynamic(() => import("@/components/ThreeCanvas"), { ssr: false });
const DirectionalLightEffect = dynamic(() => import("@/components/DirectionalLightEffect"), { ssr: false });
const ProjectsShowcase = dynamic(() => import("@/components/ProjectsShowcase"), {
  ssr: false,
  loading: () => <div className="min-h-screen w-full flex items-center justify-center"><p className="text-spaceCyan animate-pulse font-mono tracking-widest">LOADING 3D MODULES...</p></div>
});

export default function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Parallax effects
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, 150]);

  return (
    <main ref={containerRef} className="relative bg-nebula overflow-hidden">
      {/* 3D Background - Parallax effect applied */}
      <motion.div style={{ y: bgY }} className="fixed inset-0 z-0 h-[120vh]">
        <ThreeCanvas scrollYProgress={scrollYProgress}>
          <DirectionalLightEffect scrollYProgress={scrollYProgress} />
        </ThreeCanvas>
      </motion.div>

      {/* Hero Section */}
      <section className="relative z-10 min-h-screen flex flex-col items-center justify-center">
        <motion.div
          style={{ opacity: heroOpacity, y: heroY }}
          className="flex flex-col items-center text-center px-4 max-w-4xl mt-[-10vh]"
        >
          <motion.h1
            className="text-5xl md:text-7xl font-bold mb-4 tracking-tighter"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
          >
            Vishal Shingala
            <br /><span className=" bg-clip-text bg-gradient-to-r from-spaceCyan to-spacePurple">Full Stack Developer</span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Hi, I'm a developer building immersive, performant, and stellar digital experiences.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <a href="#projects" className="px-8 py-3 rounded-full bg-spacePurple hover:bg-spaceBlue text-white font-semibold transition-all shadow-[0_0_15px_rgba(106,13,173,0.5)] border border-transparent hover:border-white/20 text-center">
              View Projects
            </a>
            <a href="#contact" className="px-8 py-3 rounded-full bg-black/50 backdrop-blur-md border border-spaceCyan/50 text-spaceCyan hover:bg-spaceCyan/10 hover:shadow-[0_0_15px_rgba(0,255,255,0.3)] font-semibold transition-all text-center">
              Contact Me
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ opacity: heroOpacity }}
          className="absolute bottom-10 flex flex-col items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          <span className="text-xs uppercase tracking-widest text-gray-400 mb-2">Scroll to explore</span>
          <div className="w-6 h-10 border-2 border-gray-500 rounded-full flex justify-center p-1">
            <motion.div
              className="w-1.5 h-1.5 bg-spaceCyan rounded-full"
              animate={{ y: [0, 15, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      </section>

      {/* Other Sections */}
      <AboutMe />
      <ProjectsShowcase />
      <SkillsOrbit />
      <GitHubStation />
      <ContactForm />

    </main>
  );
}
