"use client";

import React, { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { PointMaterial } from "@react-three/drei";

function RobotParticles() {
  const pointsRef = useRef<THREE.Points>(null!);
  const { viewport } = useThree();
  const [mouse, setMouse] = useState({ x: 0, y: 0, active: false });

  // Mobile optimization for particle count
  const count = useMemo(() => {
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    return isMobile ? 1200 : 3800;
  }, []);

  // Generate original robotic head positions with depth and special regions
  const [originalPositions, currentPositions, particleData] = useMemo(() => {
    const original = new Float32Array(count * 3);
    const current = new Float32Array(count * 3);
    
    // Custom data per particle: [randomFactor, regionType, depthLayer]
    // regionType: 0: default, 1: outline/strong, 2: eye, 3: aura
    const data = new Float32Array(count * 3); 

    for (let i = 0; i < count; i++) {
      let x = 0, y = 0, z = 0;
      let regionType = 0;
      const part = Math.random();
      
      // Assign depth layer (-0.5 to 0.5)
      const depthLayer = (Math.random() - 0.5) * 0.8;

      if (part < 0.1) {
        // 5. Subtle Energy Field (Aura Ring)
        const angle = Math.random() * Math.PI * 2;
        const radius = 2.2 + Math.random() * 0.2;
        x = Math.cos(angle) * radius;
        y = Math.sin(angle) * radius;
        z = (Math.random() - 0.5) * 0.5;
        regionType = 3;
      } else if (part < 0.25) {
        // 2. Eye Regions (Glowing eyes)
        const side = Math.random() > 0.5 ? 1 : -1;
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * 0.15;
        x = side * 0.45 + Math.cos(angle) * radius;
        y = 0.25 + Math.sin(angle) * radius;
        z = 0.8 + Math.random() * 0.1;
        regionType = 2;
      } else if (part < 0.6) {
        // 1. Skull & Outline (Upper head)
        const phi = Math.acos(2 * Math.random() - 1);
        const theta = 2 * Math.PI * Math.random();
        
        // Elongated skull
        x = 1.15 * Math.sin(phi) * Math.cos(theta);
        y = 1.35 * Math.sin(phi) * Math.sin(theta);
        z = 0.8 * Math.cos(phi);
        
        if (y < -0.1) y = -y * 0.3; // Flatten bottom
        
        // Increase density around outline
        if (Math.abs(z) < 0.2 || Math.abs(x) > 0.9) regionType = 1;
      } else if (part < 0.85) {
        // 1. Jawline & Cheekbones
        y = -0.4 - Math.random() * 1.0;
        const taper = 1.0 - Math.abs(y + 0.4) * 0.6;
        x = (Math.random() - 0.5) * 1.4 * taper;
        z = (Math.random() - 0.5) * 0.9 * taper;
        
        // Define jawline silhouette
        if (Math.abs(x) > 0.5 * taper) regionType = 1;
      } else {
        // Neck & Details
        x = (Math.random() - 0.5) * 0.6;
        y = -1.4 - Math.random() * 0.4;
        z = (Math.random() - 0.5) * 0.4;
      }

      // Add depth variation to original Z
      z += depthLayer;

      // Digital noise
      x += (Math.random() - 0.5) * 0.03;
      y += (Math.random() - 0.5) * 0.03;

      original[i * 3] = x;
      original[i * 3 + 1] = y;
      original[i * 3 + 2] = z;

      current[i * 3] = x;
      current[i * 3 + 1] = y;
      current[i * 3 + 2] = z;
      
      data[i * 3] = Math.random() * Math.PI * 2; // randomFactor
      data[i * 3 + 1] = regionType;
      data[i * 3 + 2] = depthLayer;
    }
    return [original, current, data];
  }, [count]);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      setMouse({
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: -(event.clientY / window.innerHeight) * 2 + 1,
        active: true
      });
    };
    const handleMouseLeave = () => setMouse(prev => ({ ...prev, active: false }));
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const positions = pointsRef.current.geometry.attributes.position.array as Float32Array;
    
    // 6. Improved Idle Animation
    const breathScale = 1 + Math.sin(time * 0.4) * 0.03;
    const floatY = Math.cos(time * 0.3) * 0.1;
    
    // Subtle rotation
    pointsRef.current.rotation.y = Math.sin(time * 0.1) * 0.08;
    pointsRef.current.rotation.x = Math.cos(time * 0.08) * 0.04;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const randomFactor = particleData[i3];
      const regionType = particleData[i3 + 1];
      const depthLayer = particleData[i3 + 2];
      
      // Target base position with scaling and floating
      let targetX = originalPositions[i3] * breathScale;
      let targetY = originalPositions[i3 + 1] * breathScale + floatY;
      let targetZ = originalPositions[i3 + 2];

      // 5. Aura Ring Rotation
      if (regionType === 3) {
        const auraAngle = time * 0.2 + randomFactor;
        const auraRadius = Math.sqrt(targetX * targetX + targetY * targetY);
        targetX = Math.cos(auraAngle) * auraRadius;
        targetY = Math.sin(auraAngle) * auraRadius;
      }

      // 2. Eye Pulsing
      if (regionType === 2) {
        const eyePulse = Math.sin(time * 3 + randomFactor) * 0.02;
        targetZ += eyePulse;
      }

      // 3. Cursor Awareness with Ripple & Depth Falloff
      if (mouse.active) {
        const mouseX = mouse.x * viewport.width / 2;
        const mouseY = mouse.y * viewport.height / 2;
        
        const dx = mouseX - positions[i3];
        const dy = mouseY - positions[i3 + 1];
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < 3.5) {
          // Distance falloff + ripple effect
          const ripple = Math.sin(dist * 4 - time * 5) * 0.05;
          // Particles closer to camera (higher depthLayer) react stronger
          const depthInfluence = 1 + depthLayer;
          const force = Math.pow(1 - dist / 3.5, 2) * depthInfluence;
          
          targetX += (dx * force * 0.25) + (ripple * force);
          targetY += (dy * force * 0.25) + (ripple * force);
        }
      }

      // Smooth lerp for stability
      positions[i3] = THREE.MathUtils.lerp(positions[i3], targetX, 0.08);
      positions[i3 + 1] = THREE.MathUtils.lerp(positions[i3 + 1], targetY, 0.08);
      positions[i3 + 2] = THREE.MathUtils.lerp(positions[i3 + 2], targetZ, 0.08);
    }
    
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={currentPositions}
          itemSize={3}
        />
      </bufferGeometry>
      <PointMaterial
        transparent
        color="#8b5cf6"
        size={0.038}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        opacity={0.7}
      />
    </points>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 -z-10 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        dpr={[1, 2]}
        gl={{ antialias: false, powerPreference: "high-performance", alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <RobotParticles />
      </Canvas>
      {/* Gradient Overlay for better integration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background opacity-90" />
    </div>
  );
}
