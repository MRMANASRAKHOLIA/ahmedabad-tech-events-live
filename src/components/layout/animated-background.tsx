"use client";

import { motion } from "framer-motion";

export function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-background" />

      <motion.div
        className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-gradient-to-br from-violet-500/8 via-fuchsia-500/5 to-transparent blur-3xl"
        animate={{
          x: [0, 80, -40, 0],
          y: [0, -60, 40, 0],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-gradient-to-tr from-cyan-500/6 via-blue-500/4 to-transparent blur-3xl"
        animate={{
          x: [0, -60, 50, 0],
          y: [0, 50, -30, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute top-1/3 left-1/3 h-[400px] w-[400px] rounded-full bg-gradient-to-br from-amber-500/4 via-orange-500/3 to-transparent blur-3xl"
        animate={{
          x: [0, 100, -80, 0],
          y: [0, -80, 60, 0],
        }}
        transition={{ duration: 35, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute top-2/3 right-1/4 h-[350px] w-[350px] rounded-full bg-gradient-to-br from-emerald-500/5 via-teal-500/3 to-transparent blur-3xl"
        animate={{
          x: [0, -70, 90, 0],
          y: [0, 60, -50, 0],
        }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="absolute inset-0" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, oklch(0.5 0 0 / 0.03) 1px, transparent 0)`,
        backgroundSize: "40px 40px",
      }} />
    </div>
  );
}
