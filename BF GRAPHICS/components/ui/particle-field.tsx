"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

type Particle = {
  left: string;
  top: string;
  duration: number;
  delay: number;
  size: number;
  opacity: number;
};

export function ParticleField({ count = 18 }: { count?: number }) {
  const particles = useMemo<Particle[]>(
    () =>
      Array.from({ length: count }, (_, index) => ({
        left: `${(index * 37) % 100}%`,
        top: `${(index * 19) % 100}%`,
        duration: 8 + (index % 5) * 1.2,
        delay: (index % 7) * 0.45,
        size: 4 + (index % 4) * 3,
        opacity: 0.18 + (index % 4) * 0.08,
      })),
    [count],
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((particle, index) => (
        <motion.span
          key={index}
          className="absolute rounded-full bg-gradient-to-br from-blueframe-glow via-white to-blueframe-purple blur-[1px]"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            opacity: particle.opacity,
          }}
          animate={{
            y: [0, -24, 6, 0],
            x: [0, 10, -6, 0],
            scale: [1, 1.35, 0.9, 1],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            ease: "easeInOut",
            repeat: Number.POSITIVE_INFINITY,
          }}
        />
      ))}
    </div>
  );
}
