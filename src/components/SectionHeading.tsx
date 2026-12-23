"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = "left",
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={centered ? "mx-auto mb-12 max-w-2xl text-center" : "mb-10 max-w-2xl"}
    >
      <div
        className={`mb-3 inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.22em] text-[var(--accent-cyan)] ${
          centered ? "justify-center" : ""
        }`}
      >
        <span className="h-px w-6 bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-violet)]" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
        {title}{" "}
        {highlight ? <span className="gradient-text">{highlight}</span> : null}
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
