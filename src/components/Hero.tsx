"use client";

import { motion } from "framer-motion";
import {
  ArrowDownRight,
  Code2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  User,
} from "lucide-react";
import { useEffect, useState } from "react";
import { SITE_CONFIG } from "@/data/portfolio";

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const target = SITE_CONFIG.roles[roleIndex];
    const speed = deleting ? 36 : 68;

    const timer = window.setTimeout(() => {
      if (!deleting && displayed.length < target.length) {
        setDisplayed(target.slice(0, displayed.length + 1));
      } else if (!deleting && displayed.length === target.length) {
        window.setTimeout(() => setDeleting(true), 1600);
      } else if (deleting && displayed.length > 0) {
        setDisplayed(target.slice(0, displayed.length - 1));
      } else {
        setDeleting(false);
        setRoleIndex((prev) => (prev + 1) % SITE_CONFIG.roles.length);
      }
    }, speed);

    return () => window.clearTimeout(timer);
  }, [displayed, deleting, roleIndex]);

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      <div className="section-shell w-full">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
          {/* Left column: Intro */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--accent-cyan)]/8 px-3.5 py-1.5 text-xs font-medium text-[var(--accent-cyan)]"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span>{SITE_CONFIG.availability}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-[var(--text)] sm:text-5xl lg:text-6xl"
            >
              {SITE_CONFIG.name.split(" ").slice(0, 2).join(" ")}{" "}
              <span className="gradient-text">
                {SITE_CONFIG.name.split(" ").slice(2).join(" ")}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="mt-4 font-display text-lg font-medium text-[var(--text)]/90 sm:text-xl"
            >
              {SITE_CONFIG.headline}
            </motion.p>

            {/* Typing role indicator */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-4 flex h-8 items-center gap-2 font-mono text-sm text-[var(--accent-cyan)] sm:text-base"
            >
              <span className="text-[var(--text-subtle)]">&gt;</span>
              <span>{displayed}</span>
              <span
                aria-hidden="true"
                className="inline-block h-5 w-[2px] animate-pulse bg-[var(--accent-cyan)]"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.26 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg"
            >
              {SITE_CONFIG.intro}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="gradient-btn focus-ring inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>View My Projects</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="focus-ring inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-6 py-3 text-sm font-semibold text-[var(--text)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:text-[var(--accent-cyan)]"
              >
                <Mail className="h-4 w-4" />
                <span>Get In Touch</span>
              </a>
            </motion.div>

            {/* Social icons & location */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.38 }}
              className="mt-8 flex flex-wrap items-center gap-4 text-sm text-[var(--text-muted)]"
            >
              <div className="flex items-center gap-2">
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="focus-ring flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] transition-all hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="focus-ring flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] transition-all hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:text-[var(--accent-cyan)]"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={SITE_CONFIG.leetcodeUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LeetCode profile"
                  title="LeetCode Profile"
                  className="focus-ring flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] transition-all hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:text-amber-400"
                >
                  <Code2 className="h-4 w-4" />
                </a>
              </div>

              <span className="hidden h-5 w-px bg-[var(--border)] sm:inline-block" />

              <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                Andhra Pradesh · Tamil Nadu, India
              </span>
            </motion.div>
          </div>

          {/* Right column: Profile photograph placeholder card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative mx-auto w-full max-w-[340px] lg:ml-auto lg:mr-0"
          >
            {/* Outer gradient ring */}
            <div className="absolute -inset-1 rounded-[28px] bg-gradient-to-br from-cyan-400/40 via-blue-500/20 to-violet-500/40 blur-lg" />

            <div className="glass-card-strong relative overflow-hidden rounded-[26px] p-5">
              {/* Photo placeholder area (replace with <img src="/profile.jpg" ... /> when ready) */}
              <div className="relative flex aspect-[4/4.3] w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-[var(--border-strong)] bg-gradient-to-br from-cyan-500/10 via-blue-500/5 to-violet-500/12">
                <div className="bg-tech-grid absolute inset-0 opacity-60" />

                <div className="relative flex flex-col items-center gap-3 px-6 text-center">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[var(--border-strong)] bg-gradient-to-br from-cyan-500/20 via-blue-500/15 to-violet-500/25 shadow-inner">
                    <span className="font-display text-3xl font-bold tracking-tight gradient-text">
                      {SITE_CONFIG.monogram}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)]/80 px-3 py-1 font-mono text-[11px] text-[var(--text-muted)]">
                    <User className="h-3 w-3 text-[var(--accent-cyan)]" />
                    <span>Profile Photo Placeholder</span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-[var(--text-subtle)]">
                    Drop your headshot at <code className="font-mono text-[var(--accent-cyan)]">public/profile.jpg</code> to replace.
                  </p>
                </div>
              </div>

              {/* Verified highlight strip beneath portrait */}
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]/70 p-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-subtle)]">
                    Research
                  </p>
                  <p className="mt-0.5 font-display text-sm font-semibold text-[var(--text)]">
                    ICCI 2026
                  </p>
                  <p className="text-[11px] text-emerald-400">Accepted Paper</p>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]/70 p-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-subtle)]">
                    Certification
                  </p>
                  <p className="mt-0.5 font-display text-sm font-semibold text-[var(--text)]">
                    Oracle AI
                  </p>
                  <p className="flex items-center gap-1 text-[11px] text-[var(--accent-cyan)]">
                    <Sparkles className="h-2.5 w-2.5" />
                    Vector Search
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Verified quick-scan recruiter strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {[
            { value: "B.Tech CSE", label: "Amrita · 2023–2027 (7.9 CGPA)" },
            { value: "ICCI 2026", label: "Accepted ADRS DRL Paper" },
            { value: "9 Projects", label: "AI/ML, Cloud, Security & Robotics" },
            { value: "Oracle Cert", label: "AI Vector Search Professional" },
          ].map((stat) => (
            <div
              key={stat.value}
              className="glass-card rounded-2xl px-4 py-3.5 transition-colors hover:border-[var(--border-strong)]"
            >
              <p className="font-display text-lg font-bold text-[var(--text)]">
                {stat.value}
              </p>
              <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
