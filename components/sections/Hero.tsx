"use client";

import React from "react";
import { motion } from "framer-motion";
import HeroScene from "@/components/three/HeroScene";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const itemVariants: any = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* 3D Background Scene */}
      <HeroScene />
      
      {/* Background Atmosphere */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full -z-10 pointer-events-none">
        <div className="absolute top-[20%] right-[10%] w-[30vw] h-[30vw] bg-accent/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[20%] left-[10%] w-[25vw] h-[25vw] bg-accent/10 rounded-full blur-[100px]" />
      </div>

      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          {/* 1. Label */}
          <motion.p variants={itemVariants} className="label-small mb-spacing-sm">
            Backend Developer & AI Engineer
          </motion.p>

          {/* 2. Title */}
          <motion.h1 variants={itemVariants} className="hero-title mb-spacing-md">
            Arnav Sharma
          </motion.h1>

          {/* 3. Description */}
          <motion.p variants={itemVariants} className="body-text max-w-2xl mb-spacing-lg">
            I design scalable backend systems, agentic AI solutions, and modern web infrastructure.
          </motion.p>

          {/* 4. Buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-spacing-md">
            <a
              href="#about"
              aria-label="View My Work"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-accent text-white font-medium transition-all duration-300 hover:bg-accent/90 hover:scale-105"
            >
              View My Work
            </a>
            <a
              href="mailto:sharma.arnavsh6@gmail.com"
              aria-label="Send Email"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full border border-white/10 bg-white/5 text-text-primary font-medium transition-all duration-300 hover:bg-white/10 hover:scale-105"
            >
              Contact Me
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
