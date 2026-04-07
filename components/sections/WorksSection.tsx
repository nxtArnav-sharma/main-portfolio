"use client";

import React from "react";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/works/ProjectCard";
import { motion } from "framer-motion";

export default function WorksSection() {
  return (
    <section id="works" className="section-padding bg-background relative overflow-hidden">
      {/* Background Accent Orb (Subtle) */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[40vw] h-[40vw] bg-accent/5 rounded-full blur-[150px] -z-10 pointer-events-none" />

      <div className="container-custom">
        {/* Section Header */}
        <div className="mb-spacing-xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="label-small mb-spacing-xs"
          >
            Selected Work
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="section-title"
          >
            Projects & Experiments
          </motion.h2>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-spacing-md md:gap-spacing-lg">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
