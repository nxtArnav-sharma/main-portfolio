"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { motion, useSpring, useMotionValue, useTransform } from "framer-motion";

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.15-.27-2.28-1-3.2.28-1.15.28-2.35 0-3.5 0 0-1 .35-3 1.9-2.64-.5-5.36-.5-8 0C6 2.15 5 1.8 5 1.8c-.28 1.15-.28 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5A4.8 4.8 0 0 0 9 18v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function ExternalLinkIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  );
}

export default function OpenSourceSection() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Motion values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth physics
  const mouseXSpring = useSpring(mouseX, { stiffness: 200, damping: 20 });
  const mouseYSpring = useSpring(mouseY, { stiffness: 200, damping: 20 });

  // Card tilt rotation
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["6deg", "-6deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-6deg", "6deg"]);

  // Parallax
  const parallaxX = useTransform(mouseXSpring, [-0.5, 0.5], ["-3%", "3%"]);
  const parallaxY = useTransform(mouseYSpring, [-0.5, 0.5], ["-3%", "3%"]);

  // Glow position
  const glowX = useTransform(mouseXSpring, [-0.5, 0.5], ["0%", "100%"]);
  const glowY = useTransform(mouseYSpring, [-0.5, 0.5], ["0%", "100%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseEnter = () => setIsHovered(true);

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const techStack = ["C++", "Distributed Systems", "SQL", "Database Internals", "PostgreSQL Compatibility"];

  return (
    <section id="opensource" className="section-padding bg-background relative overflow-hidden">
      {/* Background Accent Orb */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[40vw] h-[40vw] bg-accent/5 rounded-full blur-[150px] -z-10 pointer-events-none" />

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
            Open Source
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="section-title"
          >
            Open Source Contributions
          </motion.h2>
        </div>

        {/* Contribution Showcase Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ perspective: "1200px" }}
        >
          <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            style={{
              rotateX: isHovered ? rotateX : "0deg",
              rotateY: isHovered ? rotateY : "0deg",
              transformStyle: "preserve-3d",
            }}
            className="group relative rounded-2xl overflow-hidden bg-[#121212] border border-white/5 transition-all duration-500 hover:border-[#8b5cf6]/30 hover:shadow-2xl hover:shadow-[#8b5cf6]/10 transform-gpu p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            {/* Glow Effect */}
            <motion.div
              className="absolute inset-0 z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: useTransform(
                  [glowX, glowY],
                  ([x, y]) =>
                    `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,0.08), transparent 80%)`
                ),
              }}
            />

            {/* Left side: Image Showcase */}
            <div
              className="lg:col-span-5 relative h-[200px] md:h-[280px] w-full overflow-hidden rounded-xl border border-white/5"
              style={{ transform: "translateZ(40px)" }}
            >
              <motion.div
                style={{
                  x: parallaxX,
                  y: parallaxY,
                  scale: 1.05,
                }}
                className="h-full w-full relative"
              >
                <Image
                  src="/yugabyte-db.jpg"
                  alt="YugabyteDB Open Source Contribution"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#121212]/40 via-transparent to-transparent opacity-60 z-10" />
            </div>

            {/* Right side: Contribution Details */}
            <div
              className="lg:col-span-7 space-y-4 relative z-20"
              style={{ transform: "translateZ(20px)" }}
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-3xl font-bold tracking-tight text-[#fafafa] group-hover:text-[#8b5cf6] transition-colors duration-300">
                    YugabyteDB
                  </h3>
                  <p className="text-sm text-[#8b5cf6] font-medium mt-1">
                    Core Database Repository Fork & Code Enhancements
                  </p>
                </div>

                <div className="flex gap-3">
                  <a
                    href="https://github.com/nxtArnav-sharma/yugabyte-db"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub Repository"
                    className="text-[#a3a3a3] hover:text-[#8b5cf6] transition-colors p-2 rounded-full bg-white/5 border border-white/10 hover:border-[#8b5cf6]/30 transition-all duration-300"
                  >
                    <GithubIcon width={22} height={22} />
                  </a>
                </div>
              </div>

              <p className="text-base text-[#a3a3a3] leading-relaxed">
                YugabyteDB is a high-performance, cloud-native distributed SQL database. Contributed to core database codebase, tracking stability updates, SQL engine capabilities, and maintaining a high-performance environment compatible with PostgreSQL.
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 pt-2">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider bg-white/5 border border-white/10 rounded-full text-[#a3a3a3] group-hover:border-[#8b5cf6]/30 group-hover:text-[#fafafa] transition-colors duration-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
