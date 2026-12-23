"use client";

import { motion } from "framer-motion";
import { Brain, Cloud, Compass, ShieldCheck } from "lucide-react";
import { FOCUS_PILLARS, SITE_CONFIG } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

const PILLAR_ICONS = [Brain, Cloud, ShieldCheck, Compass];

export function About() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering at the intersection of"
          highlight="AI, Cloud & Security"
          description="Authentic snapshot of my academic foundation, technical focus areas, and approach to solving real-world engineering problems."
        />

        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Narrative card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="glass-card rounded-3xl p-6 sm:p-8"
          >
            <div className="space-y-4 text-base leading-relaxed text-[var(--text-muted)]">
              {SITE_CONFIG.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 grid gap-3 border-t border-[var(--border)] pt-6 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-subtle)]">
                  Institution
                </p>
                <p className="mt-1 text-sm font-medium text-[var(--text)]">
                  Amrita Vishwa Vidyapeetham
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-subtle)]">
                  Currently Exploring
                </p>
                <p className="mt-1 text-sm font-medium text-[var(--text)]">
                  Data Science &amp; Large Language Models
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-subtle)]">
                  Graduation Timeline
                </p>
                <p className="mt-1 text-sm font-medium text-[var(--text)]">
                  B.Tech CSE · Class of 2027
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-subtle)]">
                  Based In
                </p>
                <p className="mt-1 text-sm font-medium text-[var(--text)]">
                  Andhra Pradesh / Tamil Nadu, India
                </p>
              </div>
            </div>
          </motion.div>

          {/* 4 Focus pillars */}
          <div className="grid gap-4 sm:grid-cols-2">
            {FOCUS_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="glass-card group rounded-2xl p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--border-strong)]"
                >
                  <div className="mb-3.5 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--accent-cyan)]/10 text-[var(--accent-cyan)] transition-colors group-hover:bg-[var(--accent-cyan)]/20">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-[var(--text)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
