"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Cloud,
  Code2,
  Database,
  Layout,
  Server,
  Shield,
  Wrench,
} from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import type { SkillCategory } from "@/types/portfolio";
import { SectionHeading } from "./SectionHeading";

const ICON_MAP: Record<SkillCategory["icon"], typeof Code2> = {
  code: Code2,
  layout: Layout,
  server: Server,
  database: Database,
  brain: Brain,
  cloud: Cloud,
  shield: Shield,
  wrench: Wrench,
};

const NOTE_STYLES: Record<string, string> = {
  Beginner:
    "border-amber-400/30 bg-amber-400/10 text-amber-400",
  Learning:
    "border-violet-400/30 bg-violet-400/10 text-violet-400",
  Resume:
    "border-cyan-400/30 bg-cyan-400/10 text-cyan-400",
  Schema:
    "border-blue-400/30 bg-blue-400/10 text-blue-400",
  "Workflow spec":
    "border-slate-400/30 bg-slate-400/10 text-[var(--text-muted)]",
};

export function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools & technologies I"
          highlight="actually build with"
          description="Every skill listed below is directly backed by my resume or public GitHub repositories, with honest labels for beginner and actively learning areas."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = ICON_MAP[category.icon];
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                className="glass-card group flex flex-col rounded-2xl p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--border-strong)]"
              >
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-gradient-to-br from-cyan-500/15 via-blue-500/10 to-violet-500/15 text-[var(--accent-cyan)] transition-colors group-hover:border-[var(--border-strong)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-sm font-semibold leading-snug text-[var(--text)]">
                    {category.title}
                  </h3>
                </div>

                <p className="mb-4 text-xs leading-relaxed text-[var(--text-muted)]">
                  {category.description}
                </p>

                <div className="mt-auto flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)]/80 px-2.5 py-1 text-[11px] font-medium text-[var(--text)]/90 transition-colors hover:border-[var(--border-strong)]"
                    >
                      <span>{skill.name}</span>
                      {skill.note ? (
                        <span
                          className={`rounded px-1 py-px font-mono text-[9px] uppercase tracking-wide border ${
                            NOTE_STYLES[skill.note] ??
                            "border-[var(--border)] text-[var(--text-subtle)]"
                          }`}
                        >
                          {skill.note}
                        </span>
                      ) : null}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
