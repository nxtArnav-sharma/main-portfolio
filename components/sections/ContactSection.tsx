"use client";

import React from "react";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

export default function ContactSection() {
  return (
    <section id="contact" className="relative py-40 overflow-hidden bg-background">
      {/* Background Effect - Subtle Orbs */}
      <div className="absolute top-0 left-0 w-[30vw] h-[30vw] bg-accent/10 rounded-full blur-[100px] -z-10 pointer-events-none -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-[25vw] h-[25vw] bg-accent/5 rounded-full blur-[80px] -z-10 pointer-events-none translate-x-1/4 translate-y-1/4" />

      <div className="container-custom max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-spacing-lg"
        >
          {/* Section Heading */}
          <div className="space-y-spacing-sm">
            <h2 className="section-title text-4xl md:text-6xl lg:text-7xl">
              Let&apos;s Build <br className="hidden md:block" /> Something Great
            </h2>
            <p className="body-text max-w-2xl mx-auto">
              Have a project in mind, want to collaborate, or just want to say hello? 
              My inbox is always open.
            </p>
          </div>

          {/* Contact Buttons */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 pt-spacing-md">
            <motion.a
              href="mailto:sharma.arnavsh6@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full md:w-auto"
            >
              <Button 
                variant="primary" 
                className="w-full md:w-auto shadow-lg shadow-accent/20"
              >
                Send Email
              </Button>
            </motion.a>

            <motion.a
              href="https://github.com/nxtArnav-sharma"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full md:w-auto"
            >
              <Button 
                variant="secondary" 
                className="w-full md:w-auto border-neutral-700 hover:border-accent hover:text-accent"
              >
                View GitHub
              </Button>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
