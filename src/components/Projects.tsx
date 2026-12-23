"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { PROJECT_CATEGORIES, PROJECTS } from "@/data/portfolio";
import type { ProjectCategory, ProjectItem } from "@/types/portfolio";
import { ProjectVisual } from "./ProjectVisual";
import { SectionHeading } from "./SectionHeading";

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return PROJECTS;
    return PROJECTS.filter((project) =>
      project.categories.includes(activeCategory)
    );
  }, [activeCategory]);

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Selected"
            highlight="engineering builds"
            description="Curated from my resume and public GitHub repositories—each card includes the problem statement, verified outcomes, architecture highlights, and source links."
          />

          <p className="mb-10 hidden font-mono text-xs text-[var(--text-subtle)] md:block">
            Showing {filteredProjects.length} of {PROJECTS.length} projects
          </p>
        </div>

        {/* Interactive Category Filter */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mb-8 flex flex-wrap gap-2"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={`focus-ring relative cursor-pointer rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  isSelected
                    ? "text-white"
                    : "border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                }`}
              >
                {isSelected ? (
                  <motion.span
                    layoutId="project-filter-bg"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="gradient-btn absolute inset-0 -z-10 rounded-xl"
                  />
                ) : null}
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2) }}
                className="glass-card group flex flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--border-strong)]"
              >
                {/* Visual thumbnail */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`View details for ${project.title}`}
                  className="focus-ring relative w-full cursor-pointer overflow-hidden border-b border-[var(--border)] text-left"
                >
                  <div className="transition-transform duration-500 group-hover:scale-[1.03]">
                    <ProjectVisual variant={project.visual} />
                  </div>
                  <div className="pointer-events-none absolute top-3 left-3 flex flex-wrap gap-1.5">
                    {project.featured ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-cyan-400/40 bg-slate-950/75 px-2.5 py-0.5 font-mono text-[10px] font-medium text-cyan-300 backdrop-blur-md">
                        <Sparkles className="h-2.5 w-2.5" />
                        Featured
                      </span>
                    ) : null}
                  </div>
                  <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full border border-white/15 bg-slate-950/75 px-2.5 py-1 font-mono text-[10px] text-slate-200 opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
                    Inspect Details
                    <ArrowUpRight className="h-3 w-3" />
                  </span>
                </button>

                {/* Content */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-2 flex flex-wrap items-center gap-1.5">
                    {project.categories.map((cat) => (
                      <span
                        key={cat}
                        className="rounded-md bg-[var(--accent-cyan)]/10 px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--accent-cyan)]"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>

                  <h3 className="font-display text-lg font-bold leading-snug text-[var(--text)] transition-colors group-hover:text-[var(--accent-cyan)]">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="focus-ring cursor-pointer rounded text-left"
                    >
                      {project.shortTitle}
                    </button>
                  </h3>

                  <p className="mt-1.5 line-clamp-2 text-xs font-medium text-[var(--text)]/80">
                    {project.subtitle}
                  </p>

                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[var(--text-muted)]">
                    {project.summary}
                  </p>

                  {/* Tech pills */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[var(--border)] bg-[var(--bg-elevated)]/75 px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 ? (
                      <span className="rounded-md border border-[var(--border)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-subtle)]">
                        +{project.technologies.length - 4}
                      </span>
                    ) : null}
                  </div>

                  {/* Card Footer */}
                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="focus-ring inline-flex cursor-pointer items-center gap-1 rounded-lg text-xs font-semibold text-[var(--accent-cyan)] transition-colors hover:text-[var(--accent-violet)]"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      <span>Case Study</span>
                    </button>

                    <div className="flex items-center gap-2">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.shortTitle} GitHub repository`}
                        className="focus-ring inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)]/70 px-2.5 py-1.5 text-xs font-medium text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>Code</span>
                      </a>
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.shortTitle} live demo`}
                          className="focus-ring inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--accent-cyan)]/10 px-2.5 py-1.5 text-xs font-medium text-[var(--accent-cyan)] transition-colors hover:bg-[var(--accent-cyan)]/20"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>{project.demoLabel === "Watch Demo" ? "Demo" : "Live"}</span>
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card-strong relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl"
            >
              {/* Close button */}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="focus-ring absolute top-4 right-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-slate-950/75 text-white backdrop-blur-md transition-colors hover:border-cyan-400 hover:text-cyan-300"
              >
                <X className="h-4 w-4" />
              </button>

              <ProjectVisual variant={selectedProject.visual} compact />

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  {selectedProject.categories.map((cat) => (
                    <span
                      key={cat}
                      className="rounded-md bg-[var(--accent-cyan)]/12 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent-cyan)]"
                    >
                      {cat}
                    </span>
                  ))}
                  <span className="rounded-md border border-[var(--border)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                    {selectedProject.status}
                  </span>
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-3 font-display text-2xl font-bold text-[var(--text)] sm:text-3xl"
                >
                  {selectedProject.title}
                </h3>

                {selectedProject.role || selectedProject.context ? (
                  <p className="mt-1.5 font-mono text-xs text-[var(--text-subtle)]">
                    {[selectedProject.role, selectedProject.context]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                ) : null}

                {/* Metrics grid */}
                {selectedProject.metrics && selectedProject.metrics.length > 0 ? (
                  <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {selectedProject.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]/80 p-3"
                      >
                        <p className="font-display text-base font-bold text-[var(--accent-cyan)] sm:text-lg">
                          {metric.value}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : null}

                {/* Problem / Solution */}
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]/60 p-4">
                    <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-rose-400">
                      Problem Solved
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                      {selectedProject.problem}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]/60 p-4">
                    <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                      Approach &amp; Implementation
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                      {selectedProject.solution}
                    </p>
                  </div>
                </div>

                {/* Key features */}
                <div className="mt-6">
                  <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-[var(--text)]">
                    Key Features &amp; Contributions
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {selectedProject.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-muted)]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-cyan)]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {selectedProject.architectureNote ? (
                  <div className="mt-6 rounded-2xl border border-[var(--border-strong)] bg-[var(--accent-cyan)]/6 p-4 text-xs leading-relaxed text-[var(--text-muted)]">
                    <strong className="font-mono text-[var(--accent-cyan)]">
                      Engineering Note:{" "}
                    </strong>
                    {selectedProject.architectureNote}
                  </div>
                ) : null}

                {/* Tech stack */}
                <div className="mt-6">
                  <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-[var(--text-subtle)]">
                    Technologies Used
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)]/85 px-3 py-1 font-mono text-xs text-[var(--text)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Links */}
                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-6">
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="gradient-btn focus-ring inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
                  >
                    <Github className="h-4 w-4" />
                    <span>View GitHub Repository</span>
                  </a>
                  {selectedProject.liveUrl ? (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="focus-ring inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--accent-cyan)]/10 px-5 py-2.5 text-sm font-semibold text-[var(--accent-cyan)] transition-colors hover:bg-[var(--accent-cyan)]/20"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>{selectedProject.demoLabel ?? "Open Live Demo"}</span>
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
