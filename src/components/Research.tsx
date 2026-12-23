"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  CheckCircle2,
  Clock,
  FileText,
  Github,
} from "lucide-react";
import { RESEARCH_ITEMS } from "@/data/portfolio";
import type { ResearchItem } from "@/types/portfolio";
import { SectionHeading } from "./SectionHeading";

const STATUS_BADGE: Record<
  ResearchItem["status"],
  { classes: string; label: string }
> = {
  Published: {
    classes: "border-emerald-400/40 bg-emerald-400/12 text-emerald-400",
    label: "Published",
  },
  Accepted: {
    classes: "border-cyan-400/40 bg-cyan-400/12 text-[var(--accent-cyan)]",
    label: "Accepted · Camera-Ready",
  },
  Submitted: {
    classes: "border-amber-400/40 bg-amber-400/12 text-amber-400",
    label: "Submitted",
  },
  Ongoing: {
    classes: "border-violet-400/40 bg-violet-400/12 text-violet-400",
    label: "Ongoing Research",
  },
};

export function Research() {
  return (
    <section id="research" className="relative py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Research & Publications"
          title="Academic work in"
          highlight="Adaptive DRL & Cloud"
          description="Research clearly distinguishing accepted peer-reviewed work from active follow-on engineering and experimentation."
        />

        <div className="space-y-6">
          {RESEARCH_ITEMS.map((item, idx) => {
            const statusStyle = STATUS_BADGE[item.status];
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-8"
              >
                {/* Accent vertical strip */}
                <div
                  aria-hidden="true"
                  className={`absolute top-0 bottom-0 left-0 w-1 ${
                    item.status === "Accepted" || item.status === "Published"
                      ? "bg-gradient-to-b from-cyan-400 to-blue-500"
                      : "bg-gradient-to-b from-violet-400 to-indigo-500"
                  }`}
                />

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold ${statusStyle.classes}`}
                    >
                      {item.status === "Ongoing" ? (
                        <Clock className="h-3 w-3" />
                      ) : (
                        <CheckCircle2 className="h-3 w-3" />
                      )}
                      {statusStyle.label}
                    </span>
                    <span className="rounded-full border border-[var(--border)] px-3 py-1 font-mono text-[11px] text-[var(--text-muted)]">
                      {item.venue}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-[var(--text-subtle)]">
                    {item.year}
                  </span>
                </div>

                <h3 className="mt-4 flex items-start gap-2.5 font-display text-xl font-bold leading-snug text-[var(--text)] sm:text-2xl">
                  <BookOpen className="mt-1 h-5 w-5 shrink-0 text-[var(--accent-cyan)]" />
                  <span>{item.title}</span>
                </h3>

                <p className="mt-1.5 font-mono text-xs text-[var(--text-subtle)]">
                  {item.context}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                  {item.summary}
                </p>

                {/* Key results / milestones */}
                <ul className="mt-5 space-y-2">
                  {item.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-muted)]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-cyan)]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Methodologies */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {item.methodologies.map((method) => (
                    <span
                      key={method}
                      className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)]/80 px-2.5 py-1 font-mono text-[11px] text-[var(--text)]/90"
                    >
                      {method}
                    </span>
                  ))}
                </div>

                {/* Actions / Paper placeholder */}
                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-5">
                  {item.repoUrl ? (
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="focus-ring inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--accent-cyan)]/10 px-4 py-2 text-xs font-semibold text-[var(--accent-cyan)] transition-colors hover:bg-[var(--accent-cyan)]/20"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>Implementation Repository</span>
                    </a>
                  ) : null}

                  {item.paperUrl ? (
                    <a
                      href={item.paperUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="focus-ring inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]/80 px-4 py-2 text-xs font-semibold text-[var(--text)] hover:border-[var(--border-strong)]"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      <span>Read Paper</span>
                    </a>
                  ) : item.paperPlaceholder ? (
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-[var(--border)] px-3.5 py-2 font-mono text-[11px] text-[var(--text-subtle)]">
                      <FileText className="h-3.5 w-3.5" />
                      <span>{item.paperPlaceholder}</span>
                    </span>
                  ) : null}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
