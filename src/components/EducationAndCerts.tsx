"use client";

import { motion } from "framer-motion";
import {
  Award,
  ExternalLink,
  GraduationCap,
  MapPin,
  Sparkles,
  Users,
} from "lucide-react";
import { CERTIFICATIONS_AND_HONORS, EDUCATION } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function EducationAndCerts() {
  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div className="section-shell">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Education Timeline */}
          <div>
            <SectionHeading
              eyebrow="Education"
              title="Academic"
              highlight="journey"
              description="Foundations in computer science, mathematics, and core systems engineering."
            />

            <div className="relative space-y-5 pl-6 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-px before:bg-gradient-to-b before:from-[var(--accent-cyan)] before:via-[var(--accent-blue)] before:to-[var(--accent-violet)]/30">
              {EDUCATION.map((edu, idx) => (
                <motion.div
                  key={edu.institution}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="glass-card relative rounded-2xl p-5 transition-colors hover:border-[var(--border-strong)]"
                >
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-6 -left-[25px] h-3.5 w-3.5 rounded-full border-2 border-[var(--bg)] ${
                      edu.current
                        ? "bg-[var(--accent-cyan)] shadow-[0_0_12px_rgba(34,211,238,0.85)]"
                        : "bg-[var(--accent-blue)]"
                    }`}
                  />

                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="flex items-center gap-2 font-display text-base font-bold text-[var(--text)] sm:text-lg">
                        <GraduationCap className="h-4 w-4 shrink-0 text-[var(--accent-cyan)]" />
                        <span>{edu.institution}</span>
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[var(--text)]/85">
                        {edu.degree}
                      </p>
                    </div>

                    <span className="rounded-lg border border-[var(--border-strong)] bg-[var(--accent-cyan)]/10 px-2.5 py-1 font-mono text-xs font-semibold text-[var(--accent-cyan)]">
                      {edu.scoreLabel}: {edu.scoreValue}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--text-muted)]">
                    <span className="font-mono">{edu.duration}</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-[var(--accent-cyan)]" />
                      {edu.location}
                    </span>
                  </div>

                  {edu.coursework && edu.coursework.length > 0 ? (
                    <div className="mt-4 border-t border-[var(--border)] pt-3">
                      <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-[var(--text-subtle)]">
                        Relevant Coursework
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {edu.coursework.map((course) => (
                          <span
                            key={course}
                            className="rounded-md border border-[var(--border)] bg-[var(--bg-elevated)]/80 px-2 py-0.5 text-[11px] text-[var(--text-muted)]"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications & Honors */}
          <div>
            <SectionHeading
              eyebrow="Credentials"
              title="Certifications &"
              highlight="leadership"
              description="Verified industry credential and campus leadership experience from my resume."
            />

            <div className="space-y-4">
              {CERTIFICATIONS_AND_HONORS.map((item, idx) => {
                const Icon =
                  item.kind === "Certification"
                    ? Award
                    : item.kind === "Leadership"
                    ? Users
                    : Sparkles;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className={`glass-card rounded-2xl p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] ${
                      item.kind === "Certification"
                        ? "border-[var(--border-strong)]/70"
                        : ""
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-gradient-to-br from-cyan-500/15 to-violet-500/15 text-[var(--accent-cyan)]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-md bg-[var(--accent-violet)]/12 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wide text-violet-400">
                            {item.kind}
                          </span>
                          {item.period ? (
                            <span className="font-mono text-[11px] text-[var(--text-subtle)]">
                              {item.period}
                            </span>
                          ) : null}
                        </div>

                        <h3 className="mt-2 font-display text-base font-bold text-[var(--text)]">
                          {item.title}
                        </h3>
                        <p className="text-xs font-medium text-[var(--accent-cyan)]">
                          {item.issuer}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                          {item.description}
                        </p>

                        {item.url ? (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noreferrer"
                            className="focus-ring mt-3 inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--accent-cyan)]/10 px-3 py-1.5 text-xs font-semibold text-[var(--accent-cyan)] transition-colors hover:bg-[var(--accent-cyan)]/20"
                          >
                            <span>{item.badgeText ?? "Verify Credential"}</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
