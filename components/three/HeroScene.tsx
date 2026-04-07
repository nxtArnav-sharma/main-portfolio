"use client";

import React, { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Particles({ count }: { count: number }) {
  const points = useRef<THREE.Points>(null!);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  // Generate random particle positions
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return pos;
  }, [count]);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      setMouse({
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: -(event.clientY / window.innerHeight) * 2 + 1,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Slow rotation
    points.current.rotation.y = time * 0.05;
    points.current.rotation.x = time * 0.02;

    // Mouse Parallax effect
    points.current.position.x = THREE.MathUtils.lerp(
      points.current.position.x,
      mouse.x * 0.5,
      0.1
    );
    points.current.position.y = THREE.MathUtils.lerp(
      points.current.position.y,
      mouse.y * 0.5,
      0.1
    );
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#8b5cf6" // Using our accent color
        sizeAttenuation={true}
        transparent={true}
        opacity={0.4}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function HeroScene() {
  const [particleCount, setParticleCount] = useState(1500);

  useEffect(() => {
    // Mobile optimization
    if (window.innerWidth < 768) {
      setParticleCount(500);
    }
  }, []);

  return (
    <div className="absolute inset-0 -z-10 pointer-events-none opacity-40">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        dpr={[1, 2]}
        gl={{ antialias: true }}
      >
        <ambientLight intensity={0.5} />
        <Particles count={particleCount} />
      </Canvas>
    </div>
  );
}
