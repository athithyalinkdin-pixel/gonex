"use client";

import { useRef, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, Environment } from "@react-three/drei";
import * as THREE from "three";

function FloatingVideoCard() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current) {
      const targetX = (state.pointer.x * Math.PI) / 10;
      const targetY = (state.pointer.y * Math.PI) / 10;
      
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, targetX, 0.05);
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -targetY, 0.05);
    }
  });

  return (
    <group ref={group}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[4.2, 2.4, 0.05]} />
          <meshStandardMaterial color="#005850" roughness={0.1} metalness={0.8} transparent opacity={0.6} />
          
          <Html transform position={[0, 0, 0.03]} scale={0.4}>
            <div className="w-[840px] h-[480px] bg-brand-offwhite/80 backdrop-blur-xl rounded-2xl border border-brand-accent/30 overflow-hidden shadow-[0_0_50px_rgba(152,208,40,0.15)] flex items-center justify-center relative">
              <video 
                autoPlay 
                loop 
                muted 
                playsInline
                className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-screen"
                src="/video/hero-nexus.mp4"
              />
              
              {/* Fallback styling overlaid if video fails/loads */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(152,208,40,0.15)_0%,transparent_70%)] pointer-events-none" />
              <div className="absolute top-6 left-6 flex gap-3 items-center z-10">
                <div className="w-3 h-3 rounded-full bg-brand-accent animate-pulse" />
                <span className="text-brand-accent text-xs font-bold tracking-[0.2em]">NEXUS CORE ACTIVE</span>
              </div>
            </div>
          </Html>
        </mesh>
      </Float>
    </group>
  );
}

export function HeroCanvas() {
  return (
    <div className="absolute top-0 right-0 w-full lg:w-1/2 h-[600px] lg:h-screen z-0 pointer-events-auto">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <FloatingVideoCard />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
