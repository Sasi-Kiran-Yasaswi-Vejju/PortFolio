"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Clock,
  GitFork,
  Github,
  RefreshCw,
  Star,
  Users,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  GITHUB_SNAPSHOT_DATE,
  GITHUB_SNAPSHOT_PROFILE,
  GITHUB_SNAPSHOT_REPOS,
  LANGUAGE_COLORS,
  SITE_CONFIG,
} from "@/data/portfolio";
import type { GitHubFallbackRepo } from "@/types/portfolio";
import { SectionHeading } from "./SectionHeading";

interface ProfileSummary {
  public_repos: number;
  followers: number;
  following: number;
}

const CACHE_KEY = "github-activity-cache-v1";

function formatRelativeDate(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Recently";
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function GitHubActivity() {
  const [profile, setProfile] = useState<ProfileSummary>(GITHUB_SNAPSHOT_PROFILE);
  const [repos, setRepos] = useState<GitHubFallbackRepo[]>(GITHUB_SNAPSHOT_REPOS);
  const [source, setSource] = useState<"loading" | "live" | "snapshot">("loading");

  const fetchGitHub = useCallback(async (forceRefresh = false) => {
    setSource("loading");

    if (!forceRefresh) {
      try {
        const raw = window.sessionStorage.getItem(CACHE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as {
            timestamp: number;
            profile: ProfileSummary;
            repos: GitHubFallbackRepo[];
          };
          // Cache for 15 minutes to avoid unauthenticated rate limits
          if (Date.now() - parsed.timestamp < 15 * 60 * 1000) {
            setProfile(parsed.profile);
            setRepos(parsed.repos);
            setSource("live");
            return;
          }
        }
      } catch {
        // Ignore storage errors
      }
    }

    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${SITE_CONFIG.githubUsername}`),
        fetch(
          `https://api.github.com/users/${SITE_CONFIG.githubUsername}/repos?per_page=100&sort=pushed`
        ),
      ]);

      if (!userRes.ok || !reposRes.ok) {
        throw new Error("GitHub API limit or error");
      }

      const userData = (await userRes.json()) as ProfileSummary;
      const repoData = (await reposRes.json()) as GitHubFallbackRepo[];

      const ownRepos = repoData.filter((repo) => !repo.fork);
      const nextProfile: ProfileSummary = {
        public_repos: userData.public_repos,
        followers: userData.followers,
        following: userData.following,
      };

      setProfile(nextProfile);
      setRepos(ownRepos.length > 0 ? ownRepos : repoData);
      setSource("live");

      try {
        window.sessionStorage.setItem(
          CACHE_KEY,
          JSON.stringify({
            timestamp: Date.now(),
            profile: nextProfile,
            repos: ownRepos.length > 0 ? ownRepos : repoData,
          })
        );
      } catch {
        // Ignore storage errors
      }
    } catch {
      // Transparently fall back to the verified snapshot rather than inventing stats
      setProfile(GITHUB_SNAPSHOT_PROFILE);
      setRepos(GITHUB_SNAPSHOT_REPOS);
      setSource("snapshot");
    }
  }, []);

  useEffect(() => {
    void fetchGitHub(false);
  }, [fetchGitHub]);

  const totalStars = useMemo(
    () => repos.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0),
    [repos]
  );

  const totalForks = useMemo(
    () => repos.reduce((sum, repo) => sum + (repo.forks_count || 0), 0),
    [repos]
  );

  const languageStats = useMemo(() => {
    const counts = new Map<string, number>();
    repos.forEach((repo) => {
      if (repo.language) {
        counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
      }
    });
    const total = Array.from(counts.values()).reduce((a, b) => a + b, 0);
    return Array.from(counts.entries())
      .map(([name, count]) => ({
        name,
        count,
        pct: total > 0 ? Math.round((count / total) * 100) : 0,
        color: LANGUAGE_COLORS[name] ?? "#94a3b8",
      }))
      .sort((a, b) => b.count - a.count);
  }, [repos]);

  const highlightedRepos = useMemo(
    () =>
      [...repos]
        .filter((r) => r.name.toLowerCase() !== "portfolio")
        .sort(
          (a, b) =>
            new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime()
        )
        .slice(0, 6),
    [repos]
  );

  return (
    <section id="github" className="relative py-20 sm:py-24">
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="GitHub Activity"
            title="Live repositories &"
            highlight="language profile"
            description="Pulled directly from the public GitHub REST API with a transparent snapshot fallback if unauthenticated rate limits apply."
          />

          <div className="mb-10 flex items-center gap-2.5">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] ${
                source === "live"
                  ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-400"
                  : source === "loading"
                  ? "border-cyan-400/40 bg-cyan-400/10 text-[var(--accent-cyan)]"
                  : "border-amber-400/40 bg-amber-400/10 text-amber-400"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  source === "live"
                    ? "bg-emerald-400"
                    : source === "loading"
                    ? "animate-pulse bg-cyan-400"
                    : "bg-amber-400"
                }`}
              />
              {source === "live"
                ? "Live GitHub API"
                : source === "loading"
                ? "Syncing GitHub..."
                : `Verified Snapshot (${GITHUB_SNAPSHOT_DATE})`}
            </span>

            <button
              type="button"
              onClick={() => void fetchGitHub(true)}
              aria-label="Refresh GitHub data"
              title="Refresh GitHub data"
              className="focus-ring flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-cyan)]"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${
                  source === "loading" ? "animate-spin" : ""
                }`}
              />
            </button>
          </div>
        </div>

        {/* Summary metrics */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            {
              label: "Public Repositories",
              value: profile.public_repos,
              icon: Github,
            },
            {
              label: "Followers",
              value: profile.followers,
              icon: Users,
            },
            {
              label: "Total Stars (Own Repos)",
              value: totalStars,
              icon: Star,
            },
            {
              label: "Total Forks (Own Repos)",
              value: totalForks,
              icon: GitFork,
            },
          ].map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="glass-card rounded-2xl p-4 sm:p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[var(--text-muted)]">
                    {stat.label}
                  </span>
                  <Icon className="h-4 w-4 text-[var(--accent-cyan)]" />
                </div>
                <p className="mt-2 font-display text-2xl font-bold text-[var(--text)] sm:text-3xl">
                  {stat.value}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Language distribution bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="glass-card mt-6 rounded-3xl p-6"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-base font-semibold text-[var(--text)]">
                Primary Repository Languages
              </h3>
              <p className="text-xs text-[var(--text-muted)]">
                Share of non-fork repositories by primary detected language.
              </p>
            </div>
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--accent-cyan)]/10 px-3 py-1.5 text-xs font-semibold text-[var(--accent-cyan)] transition-colors hover:bg-[var(--accent-cyan)]/20"
            >
              <span>@{SITE_CONFIG.githubUsername}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="flex h-3 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
            {languageStats.map((lang) => (
              <div
                key={lang.name}
                style={{
                  width: `${Math.max(lang.pct, 3)}%`,
                  backgroundColor: lang.color,
                }}
                title={`${lang.name}: ${lang.count} repo${lang.count > 1 ? "s" : ""} (${lang.pct}%)`}
                className="h-full transition-all duration-500"
              />
            ))}
          </div>

          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            {languageStats.map((lang) => (
              <div
                key={lang.name}
                className="flex items-center gap-2 text-xs text-[var(--text-muted)]"
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: lang.color }}
                />
                <span className="font-medium text-[var(--text)]">
                  {lang.name}
                </span>
                <span className="font-mono text-[11px] text-[var(--text-subtle)]">
                  {lang.pct}% ({lang.count})
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent repository highlights */}
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {highlightedRepos.map((repo, idx) => (
            <motion.a
              key={repo.name}
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="glass-card focus-ring group flex flex-col justify-between rounded-2xl p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--border-strong)]"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-mono text-sm font-semibold break-words text-[var(--text)] transition-colors group-hover:text-[var(--accent-cyan)]">
                    {repo.name}
                  </h4>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-subtle)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-cyan)]" />
                </div>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[var(--text-muted)]">
                  {repo.description ||
                    "Public repository — open on GitHub to explore the code and documentation."}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3 text-[11px] text-[var(--text-subtle)]">
                <div className="flex items-center gap-3">
                  {repo.language ? (
                    <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{
                          backgroundColor:
                            LANGUAGE_COLORS[repo.language] ?? "#94a3b8",
                        }}
                      />
                      {repo.language}
                    </span>
                  ) : null}
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3 w-3" />
                    {repo.stargazers_count}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="h-3 w-3" />
                    {repo.forks_count}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-[10px]">
                  <Clock className="h-3 w-3" />
                  {formatRelativeDate(repo.pushed_at)}
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        <p className="mt-5 text-xs text-[var(--text-subtle)]">
          Note: GitHub&apos;s public unauthenticated API does not expose full
          contribution-calendar commit counts without a token, so only verified
          repository, star, fork, and language metrics are shown.
        </p>
      </div>
    </section>
  );
}
