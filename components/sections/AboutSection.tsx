"use client";

import React from "react";
import { motion } from "framer-motion";

const skills = [
  "C++",
  "Rust",
  "Golang",
  "Python",
  "LLM APIs",
  "Agentic AI",
  "Node.js",
  "Next.js",
  "Solana",
  "Web3",
  "Docker",
  "Linux",
  "Git",
  "PostgreSQL",
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const skillVariants: any = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export default function AboutSection() {
  return (
    <section id="about" className="section-padding relative overflow-hidden bg-background">
      {/* Subtle Background Detail */}
      <div className="absolute bottom-0 right-0 w-[35vw] h-[35vw] bg-accent/5 rounded-full blur-[120px] -z-10 pointer-events-none translate-x-1/4 translate-y-1/4" />

      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-spacing-xl items-start">
          
          {/* Left Column: About Content */}
          <div className="space-y-spacing-md">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="label-small mb-spacing-xs"
              >
                About Me
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="section-title"
              >
                Backend Developer & <br /> AI Systems Engineer
              </motion.h2>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-spacing-sm max-w-xl"
            >
              <p className="body-text">
                I&apos;m a backend-focused developer with strong experience in systems programming, 
                blockchain development, and scalable backend architectures.
              </p>
              <p className="body-text">
                I&apos;ve worked with technologies like C++, Rust, Golang, and Python to build 
                high-performance applications including AI tools, backend systems, and developer utilities.
              </p>
              <p className="body-text">
                My goal is to work on challenging engineering problems and build systems that 
                are fast, scalable, and reliable.
              </p>
            </motion.div>
          </div>

          {/* Right Column: Skills Grid */}
          <div className="lg:pt-spacing-xl">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="flex flex-wrap gap-3"
            >
              {skills.map((skill) => (
                <motion.span
                  key={skill}
                  variants={skillVariants}
                  className="px-6 py-3 rounded-full bg-background-secondary border border-white/5 text-sm font-medium text-text-secondary hover:text-text-primary hover:border-accent/30 hover:bg-white/10 transition-all duration-300 cursor-default"
                >
                  {skill}
                </motion.span>
              ))}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
