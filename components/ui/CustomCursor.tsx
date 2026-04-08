"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

const TRAIL_COUNT = 12; // Number of trail points

export default function CustomCursor() {
  const [isMobile, setIsMobile] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  
  // Mouse position motion values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth dot physics
  const dotX = useSpring(mouseX, { stiffness: 1000, damping: 50 });
  const dotY = useSpring(mouseY, { stiffness: 1000, damping: 50 });

  // State for trail points
  const [trail, setTrail] = useState<{ x: number; y: number; id: number }[]>([]);
  const trailIdCounter = useRef(0);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener("resize", checkMobile);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      // Update trail points with slight throttling for performance if needed
      if (!isMobile) {
        setTrail((prev) => {
          const newPoint = { 
            x: e.clientX, 
            y: e.clientY, 
            id: trailIdCounter.current++ 
          };
          const updatedTrail = [newPoint, ...prev].slice(0, TRAIL_COUNT);
          return updatedTrail;
        });
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = 
        target.closest('button') || 
        target.closest('a') || 
        target.closest('.group') ||
        window.getComputedStyle(target).cursor === 'pointer';
      
      setIsHovered(!!isInteractive);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("resize", checkMobile);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [isMobile, mouseX, mouseY]);

  if (isMobile) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999]">
      {/* Mouse Trail */}
      <AnimatePresence>
        {trail.map((point, index) => (
          <motion.div
            key={point.id}
            initial={{ opacity: 0.6, scale: 1.2 }}
            animate={{ opacity: 0, scale: 0.4 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute w-3 h-3 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"
            style={{
              left: point.x,
              top: point.y,
              backgroundColor: "rgba(255, 255, 255, 0.5)",
              boxShadow: "0 0 15px rgba(139, 92, 246, 0.6)", // #8b5cf6 glow
              filter: `blur(${index * 1.2}px)`,
            }}
          />
        ))}
      </AnimatePresence>

      {/* Main Cursor Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 shadow-lg"
        style={{ 
          x: dotX, 
          y: dotY,
          boxShadow: isHovered ? "0 0 20px rgba(139, 92, 246, 0.8)" : "none" 
        }}
        animate={{
          scale: isHovered ? 3 : 1,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      />
    </div>
  );
}
