"use client";

import { GitHubMark } from "@/components/GitHubMark";
import type { PulseData } from "@/lib/github";
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Calendar,
  ExternalLink,
  GitCommitHorizontal,
  GitMerge,
  GitPullRequest,
  History,
  Home,
  Menu,
  Moon,
  Radar,
  RefreshCw,
  Sparkles,
  Star,
  Sun,
  Trophy,
  X,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

const SITE = "https://www.cursorboston.com";
const LOGO_SRC = `${SITE}/cursor-boston-logo.png`;
const REPO = "https://github.com/rogerSuperBuilderAlpha/cursor-boston";

function formatTime(iso: string) {
  try {
    return new Intl.DateTimeFormat(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function labelColor(hex: string) {
  const h = hex?.replace(/^#/, "") || "64748b";
  return `#${h}`;
}

function navClass(active: boolean) {
  return active
    ? "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold bg-emerald-500 text-white hover:bg-emerald-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    : "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-neutral-600 hover:bg-neutral-100 hover:text-foreground dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background";
}

function SectionTitle({ icon: Icon, children }: { icon: LucideIcon; children: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-2 text-xl font-bold text-foreground md:text-2xl">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-100 text-emerald-600 dark:border-neutral-700 dark:bg-neutral-900 dark:text-emerald-400">
        <Icon className="h-4 w-4" strokeWidth={2} aria-hidden />
      </span>
      {children}
    </h2>
  );
}

function ThemeCycle() {
  const [mode, setMode] = useState<"light" | "dark">("light");

  useEffect(() => {
    const root = document.documentElement;
    setMode(root.classList.contains("dark") ? "dark" : "light");
  }, []);

  const toggle = () => {
    const root = document.documentElement;
    const next = root.classList.contains("dark") ? "light" : "dark";
    root.classList.remove("light", "dark");
    root.classList.add(next);
    root.style.colorScheme = next === "dark" ? "dark" : "light";
    localStorage.setItem("theme", next);
    setMode(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      title="Toggle light / dark"
      className="rounded-lg border border-neutral-200 p-2 text-neutral-600 transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-400 dark:hover:bg-neutral-800"
      aria-label={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}
    >
      {mode === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}

export function PulseDashboard() {
  const [data, setData] = useState<PulseData | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  const load = useCallback(async () => {
    setErr(null);
    try {
      const res = await fetch("/api/pulse", { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = (await res.json()) as PulseData;
      setData(json);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Failed to load");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
    const id = setInterval(() => void load(), 90_000);
    return () => clearInterval(id);
  }, [load]);

  const chartMaxMerged =
    data && data.chart.length > 0 ? Math.max(1, ...data.chart.map((c) => c.merged)) : 1;

  const sidebar = (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity md:hidden ${mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
        aria-hidden
        onClick={() => setMobileOpen(false)}
      />
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-56 flex-col border-r border-neutral-200 bg-background/95 backdrop-blur-md transition-[transform] duration-200 ease-out dark:border-neutral-800 md:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
        aria-label="Site navigation"
      >
        <div className="flex h-16 shrink-0 items-center gap-2 border-b border-neutral-200 px-3 dark:border-neutral-800">
          <a
            href={SITE}
            className="flex min-h-[44px] min-w-0 flex-1 items-center gap-2 rounded-lg px-1 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            title="Cursor Boston home"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-neutral-200 bg-neutral-100 dark:border-neutral-700 dark:bg-black">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ transform: "rotate(-45deg)" }} aria-hidden>
                <path
                  d="M5 3l14 9-6 2-3 6-5-17z"
                  fill="#10b981"
                  stroke="#10b981"
                  strokeWidth="1"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <span className="truncate font-semibold text-foreground">Cursor Boston</span>
          </a>
          <button
            type="button"
            className="rounded-lg p-2 text-neutral-500 hover:bg-neutral-100 hover:text-foreground md:hidden dark:hover:bg-neutral-800"
            aria-label="Close sidebar"
            onClick={() => setMobileOpen(false)}
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-2 py-3">
          <ul className="flex flex-col gap-0.5">
            <li>
              <a href={SITE} className={navClass(false)} onClick={() => setMobileOpen(false)}>
                <Home className="h-[1.125rem] w-[1.125rem] shrink-0 opacity-90" />
                <span className="truncate">Home</span>
              </a>
            </li>
            <li>
              <a href={`${SITE}/events`} className={navClass(false)} onClick={() => setMobileOpen(false)}>
                <Calendar className="h-[1.125rem] w-[1.125rem] shrink-0 opacity-90" />
                <span className="truncate">Events</span>
              </a>
            </li>
            <li>
              <a href={`${SITE}/hackathons`} className={navClass(false)} onClick={() => setMobileOpen(false)}>
                <Trophy className="h-[1.125rem] w-[1.125rem] shrink-0 opacity-90" />
                <span className="truncate">Hackathons</span>
              </a>
            </li>
            <li>
              <a href={`${SITE}/analytics`} className={navClass(false)} onClick={() => setMobileOpen(false)}>
                <BarChart3 className="h-[1.125rem] w-[1.125rem] shrink-0 opacity-90" />
                <span className="truncate">Analytics</span>
              </a>
            </li>
            <li>
              <span className={navClass(true)} aria-current="page">
                <GitPullRequest className="h-[1.125rem] w-[1.125rem] shrink-0 opacity-90" />
                <span className="truncate">Repo Pulse</span>
              </span>
            </li>
            <li>
              <a href={REPO} className={navClass(false)} target="_blank" rel="noopener noreferrer" onClick={() => setMobileOpen(false)}>
                <GitHubMark className="h-[1.125rem] w-[1.125rem] shrink-0 opacity-90" />
                <span className="truncate">GitHub</span>
              </a>
            </li>
          </ul>
        </nav>
        <div className="shrink-0 space-y-2 border-t border-neutral-200 px-3 py-3 dark:border-neutral-800">
          <div className="flex items-center justify-between gap-2">
            <ThemeCycle />
            <button
              type="button"
              onClick={() => {
                setLoading(true);
                void load();
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 px-3 py-2 text-xs font-semibold text-neutral-700 transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              Sync
            </button>
          </div>
        </div>
      </aside>
    </>
  );

  return (
    <div className="flex min-h-screen w-full bg-background text-foreground">
      {sidebar}
      <div className="flex min-h-screen min-w-0 flex-1 flex-col transition-[padding] duration-200 ease-out md:pl-56">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-foreground focus:px-4 focus:py-2 focus:font-semibold focus:text-background"
        >
          Skip to main content
        </a>
        <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-3 border-b border-neutral-200 bg-background/90 px-4 backdrop-blur-md dark:border-neutral-800 md:hidden">
          <button
            type="button"
            className="rounded-lg p-2 text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>
          <span className="min-w-0 truncate font-semibold">Repo Pulse</span>
        </header>

        <main id="main-content" className="flex-1 outline-none" tabIndex={-1}>
          <section className="px-6 py-16 md:py-24">
            <div className="mx-auto max-w-4xl text-center">
              <div className="relative mx-auto mb-6 h-40 w-40 md:h-48 md:w-48">
                <Image
                  src={LOGO_SRC}
                  alt="Cursor Boston"
                  fill
                  className="object-contain brightness-0 dark:brightness-100"
                  sizes="(min-width: 768px) 192px, 160px"
                  priority
                />
              </div>
              <p className="mb-3 inline-block rounded-full bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                Community-built · contributors welcome
              </p>
              <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
                Open source pulse
              </h1>
              <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-neutral-600 dark:text-neutral-300 md:text-xl">
                Live GitHub dashboard for{" "}
                <a
                  className="font-medium text-emerald-600 underline-offset-4 hover:underline dark:text-emerald-400"
                  href={REPO}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  rogerSuperBuilderAlpha/cursor-boston
                </a>
                . Pick an open issue, ship a PR, and join the{" "}
                <a className="font-medium text-emerald-600 underline-offset-4 hover:underline dark:text-emerald-400" href={SITE}>
                  Cursor Boston
                </a>{" "}
                community.
              </p>
              <div className="flex flex-col justify-center gap-3 sm:flex-row">
                <a
                  href={`${REPO}/issues?q=is%3Aissue+is%3Aopen`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-500 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background md:px-8 md:py-4"
                >
                  Claim an issue
                  <ArrowUpRight className="h-[18px] w-[18px]" aria-hidden />
                </a>
                <a
                  href={REPO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-neutral-300 px-6 py-3 text-base font-semibold text-foreground transition-colors hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:border-neutral-700 dark:hover:bg-neutral-800 md:px-8 md:py-4"
                >
                  <GitHubMark className="h-[18px] w-[18px]" />
                  View repository
                </a>
              </div>
            </div>
          </section>

          <section className="border-t border-neutral-200 bg-neutral-100 px-6 py-10 dark:border-neutral-800 dark:bg-neutral-950">
            <div className="mx-auto max-w-6xl">
              <div className="mb-8 rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
                <p className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  <Sparkles className="h-3.5 w-3.5 text-amber-500" aria-hidden />
                  Status
                </p>
                {loading && !data ? (
                  <p className="mt-2 text-neutral-600 dark:text-neutral-300">Pulling from GitHub…</p>
                ) : err ? (
                  <p className="mt-2 text-red-600 dark:text-red-400">{err}</p>
                ) : data ? (
                  <>
                    <p className="mt-2 text-2xl font-bold text-foreground">Connected</p>
                    <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                      Last sync {formatTime(data.meta.fetchedAt)}
                      {data.meta.authenticated ? " · authenticated API" : " · public API (set GITHUB_TOKEN for higher limits)"}
                    </p>
                    {data.meta.error ? (
                      <p className="mt-2 text-xs text-amber-700 dark:text-amber-300">Partial data: {data.meta.error}</p>
                    ) : null}
                  </>
                ) : null}
              </div>

              {data ? (
                <>
                  <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <StatCard
                      icon={GitPullRequest}
                      label="Open PRs"
                      value={String(data.stats.open_pr)}
                      hint={`${data.stats.draft_pr} draft`}
                      accent="emerald"
                    />
                    <StatCard
                      icon={GitMerge}
                      label="Merged (14d)"
                      value={String(data.stats.merged_last_14d)}
                      hint="Velocity window"
                      accent="blue"
                    />
                    <StatCard
                      icon={Activity}
                      label="Open issues"
                      value={String(data.stats.issues_open_non_pr)}
                      hint="excludes PRs"
                      accent="amber"
                    />
                    <StatCard
                      icon={Star}
                      label="Stargazers"
                      value={String(data.repo.stars)}
                      hint={`${data.repo.forks} forks`}
                      accent="violet"
                    />
                  </div>

                  <div className="mb-10 rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
                    <SectionTitle icon={GitMerge}>Merge activity</SectionTitle>
                    <p className="-mt-1 mb-6 text-sm text-neutral-600 dark:text-neutral-400">
                      Merged PRs per day (recent sample)
                    </p>
                    <div className="flex h-40 items-end gap-1 sm:gap-2">
                      {data.chart.length === 0 ? (
                        <p className="text-sm text-neutral-500">No merge data in this window.</p>
                      ) : (
                        data.chart.map((b) => {
                          const cap = 120;
                          const h = Math.max(6, (b.merged / chartMaxMerged) * cap);
                          return (
                            <div key={b.label} className="flex h-full min-w-0 flex-1 flex-col justify-end gap-2">
                              <div
                                className="w-full rounded-md bg-emerald-500 transition-all dark:bg-emerald-400"
                                style={{ height: h }}
                                title={`${b.label}: ${b.merged}`}
                              />
                              <span className="block truncate text-center text-[10px] text-neutral-500">{b.label.slice(5)}</span>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>

                  <div className="mb-10 grid gap-8 lg:grid-cols-2">
                    <section className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
                      <SectionTitle icon={GitPullRequest}>Open pull requests</SectionTitle>
                      <ul className="mt-6 space-y-2">
                        {data.openPullRequests.length === 0 ? (
                          <li className="text-sm text-neutral-500">No open PRs — check back soon.</li>
                        ) : (
                          data.openPullRequests.map((pr) => (
                            <li key={pr.number}>
                              <a
                                href={pr.html_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group block rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 transition hover:border-emerald-500/40 hover:bg-white dark:border-neutral-800 dark:bg-neutral-950 dark:hover:bg-neutral-900"
                              >
                                <div className="flex items-start justify-between gap-2">
                                  <span className="font-medium text-foreground group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                                    #{pr.number} · {pr.title}
                                  </span>
                                  <span className="flex shrink-0 items-center gap-1">
                                    {pr.draft ? (
                                      <span className="rounded-md bg-neutral-200 px-2 py-0.5 text-[10px] font-medium uppercase text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300">
                                        Draft
                                      </span>
                                    ) : (
                                      <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium uppercase text-emerald-700 dark:text-emerald-400">
                                        Open
                                      </span>
                                    )}
                                    <ExternalLink className="h-3.5 w-3.5 text-neutral-400 opacity-0 transition group-hover:opacity-100" />
                                  </span>
                                </div>
                                <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                                  {pr.author} · {formatTime(pr.updated_at)}
                                </p>
                              </a>
                            </li>
                          ))
                        )}
                      </ul>
                    </section>

                    <section className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
                      <SectionTitle icon={History}>Recently closed PRs</SectionTitle>
                      <ul className="mt-6 space-y-2">
                        {data.recentlyClosedPullRequests.slice(0, 12).map((pr) => (
                          <li key={pr.number}>
                            <a
                              href={pr.html_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group block rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 transition hover:border-neutral-400 hover:bg-white dark:border-neutral-800 dark:bg-neutral-950 dark:hover:bg-neutral-900"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <span className="font-medium text-foreground">{pr.number} · {pr.title}</span>
                                <span className="flex shrink-0 items-center gap-1">
                                  <span
                                    className={`rounded-md px-2 py-0.5 text-[10px] font-medium uppercase ${
                                      pr.merged_at
                                        ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                                        : "bg-neutral-200 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300"
                                    }`}
                                  >
                                    {pr.merged_at ? "Merged" : "Closed"}
                                  </span>
                                  <ExternalLink className="h-3.5 w-3.5 text-neutral-400 opacity-0 transition group-hover:opacity-100" />
                                </span>
                              </div>
                              <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                                {pr.merged_at ? `Merged ${formatTime(pr.merged_at)}` : formatTime(pr.updated_at)}
                              </p>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </section>
                  </div>

                  <section className="mb-10 rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-6 dark:border-emerald-500/25">
                    <SectionTitle icon={Radar}>Feature radar</SectionTitle>
                    <p className="-mt-1 mb-6 text-sm text-neutral-600 dark:text-neutral-400">
                      Issues that look like roadmap features (labels or titles).
                    </p>
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {data.featureIssues.length === 0 ? (
                        <li className="col-span-full text-sm text-neutral-500">No matches — see all issues on GitHub.</li>
                      ) : (
                        data.featureIssues.map((issue) => (
                          <li key={issue.number}>
                            <a
                              href={issue.html_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group flex flex-col rounded-xl border border-neutral-200 bg-white px-4 py-3 transition hover:border-emerald-500/50 dark:border-neutral-800 dark:bg-neutral-900"
                            >
                              <span className="flex items-start justify-between gap-2 font-medium text-foreground">
                                #{issue.number} · {issue.title}
                                <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-neutral-400 opacity-50 group-hover:opacity-100" />
                              </span>
                              <div className="mt-2 flex flex-wrap gap-1">
                                {issue.labels.map((l) => (
                                  <span
                                    key={l.name}
                                    className="rounded-full border border-neutral-200 px-2 py-0.5 text-[10px] font-medium text-neutral-800 dark:border-neutral-700 dark:text-neutral-200"
                                    style={{ backgroundColor: `${labelColor(l.color)}33` }}
                                  >
                                    {l.name}
                                  </span>
                                ))}
                              </div>
                            </a>
                          </li>
                        ))
                      )}
                    </ul>
                  </section>

                  <section className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
                    <SectionTitle icon={GitCommitHorizontal}>Recent commits</SectionTitle>
                    <p className="-mt-1 mb-6 text-sm text-neutral-600 dark:text-neutral-400">Default branch</p>
                    <ul className="divide-y divide-neutral-200 dark:divide-neutral-800">
                      {data.recentCommits.map((c) => (
                        <li key={c.full_sha} className="flex flex-wrap items-center gap-3 py-3 first:pt-0">
                          <code className="rounded-md bg-neutral-100 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:bg-neutral-800 dark:text-emerald-400">
                            {c.sha}
                          </code>
                          <a
                            href={c.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex min-w-0 flex-1 items-center gap-1.5 truncate text-sm text-neutral-700 hover:text-foreground dark:text-neutral-300"
                          >
                            <span className="truncate">{c.message}</span>
                            <ExternalLink className="h-3 w-3 shrink-0 opacity-0 group-hover:opacity-60" />
                          </a>
                          <span className="shrink-0 text-xs text-neutral-500">{c.author_login}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                </>
              ) : null}
            </div>
          </section>

          <footer className="border-t border-neutral-200 px-6 py-10 dark:border-neutral-800">
            <div className="mx-auto max-w-6xl text-center text-sm text-neutral-600 dark:text-neutral-400">
              <p className="flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-4">
                <span className="font-semibold text-foreground">Cursor Boston Media Tools</span>
                <span className="hidden sm:inline" aria-hidden>
                  ·
                </span>
                <span>Community-built dashboard for Boston&apos;s AI coding community</span>
              </p>
              <p className="mt-3">
                <a className="text-emerald-600 hover:underline dark:text-emerald-400" href={SITE}>
                  cursorboston.com
                </a>
                {" · "}
                <a className="text-emerald-600 hover:underline dark:text-emerald-400" href={REPO}>
                  rogerSuperBuilderAlpha/cursor-boston
                </a>
                {" · "}
                <a className="text-emerald-600 hover:underline dark:text-emerald-400" href="https://docs.github.com/en/rest">
                  GitHub REST API
                </a>
              </p>
              <p className="mt-4 text-xs text-neutral-500">
                Independent community tool. Cursor is a product of Cursor, Inc. Cursor Boston is a regional community.
              </p>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  hint,
  accent,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  hint: string;
  accent: "emerald" | "blue" | "amber" | "violet";
}) {
  const styles = {
    emerald: "bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400",
    blue: "bg-blue-500/10 border-blue-500/30 text-blue-600 dark:text-blue-400",
    amber: "bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-400",
    violet: "bg-violet-500/10 border-violet-500/30 text-violet-600 dark:text-violet-400",
  }[accent];

  return (
    <div className={`rounded-xl border p-5 transition-all ${styles}`}>
      <div className="mb-3 flex items-center justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-wide opacity-90">{label}</p>
        <Icon className="h-5 w-5 opacity-90" strokeWidth={2} aria-hidden />
      </div>
      <p className="text-3xl font-bold text-foreground">{value}</p>
      <p className="mt-2 text-xs text-neutral-600 dark:text-neutral-400">{hint}</p>
    </div>
  );
}
