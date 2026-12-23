"use client";

import { motion } from "framer-motion";

export function BackgroundAura() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Precision subtle grid */}
      <div className="bg-tech-grid absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_15%,#000_45%,transparent_100%)]" />

      {/* Primary cyan-blue ambient glow */}
      <motion.div
        animate={{ x: [0, 28, -18, 0], y: [0, -22, 16, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-48 left-1/4 h-[520px] w-[520px] -translate-x-1/2 rounded-full blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, var(--glow-cyan) 0%, transparent 70%)",
        }}
      />

      {/* Secondary violet ambient glow */}
      <motion.div
        animate={{ x: [0, -24, 20, 0], y: [0, 20, -18, 0] }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 right-[-120px] h-[540px] w-[540px] rounded-full blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, var(--glow-violet) 0%, transparent 70%)",
        }}
      />

      {/* Subtle bottom blue glow */}
      <div
        className="absolute bottom-[-180px] left-1/3 h-[460px] w-[620px] rounded-full blur-[140px] opacity-60"
        style={{
          background:
            "radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}
