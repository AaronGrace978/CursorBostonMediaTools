const OWNER = "rogerSuperBuilderAlpha";
const REPO = "cursor-boston";
const API_BASE = `https://api.github.com/repos/${OWNER}/${REPO}`;

export const REPO_SLUG = `${OWNER}/${REPO}`;

type GhHeaders = Record<string, string>;

function headers(): GhHeaders {
  const h: GhHeaders = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) h.Authorization = `Bearer ${token}`;
  return h;
}

export async function ghJson<T>(path: string): Promise<{ ok: true; data: T } | { ok: false; status: number; body: string }> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: headers(),
    next: { revalidate: 45 },
  });
  const text = await res.text();
  if (!res.ok) return { ok: false, status: res.status, body: text.slice(0, 500) };
  try {
    return { ok: true, data: JSON.parse(text) as T };
  } catch {
    return { ok: false, status: 500, body: "Invalid JSON from GitHub" };
  }
}

export interface RepoPayload {
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  pushed_at: string | null;
  default_branch: string;
}

export interface PullPayload {
  number: number;
  title: string;
  state: string;
  draft?: boolean;
  html_url: string;
  created_at: string;
  updated_at: string;
  closed_at: string | null;
  merged_at: string | null;
  user: { login: string; avatar_url: string } | null;
  labels: { name: string; color: string }[];
}

export interface IssuePayload {
  number: number;
  title: string;
  html_url: string;
  updated_at: string;
  labels: { name: string; color: string }[];
  pull_request?: { url: string };
}

export interface CommitPayload {
  sha: string;
  commit: {
    message: string;
    author: { name: string | null; date: string | null } | null;
  };
  html_url: string;
  author: { login: string; avatar_url: string } | null;
}

function mapPr(p: PullPayload) {
  return {
    number: p.number,
    title: p.title,
    html_url: p.html_url,
    created_at: p.created_at,
    updated_at: p.updated_at,
    merged_at: p.merged_at,
    draft: Boolean(p.draft),
    author: p.user?.login ?? "ghost",
    avatar_url: p.user?.avatar_url ?? "",
    labels: p.labels.map((l) => ({ name: l.name, color: l.color })),
  };
}

function mapIssue(i: IssuePayload) {
  return {
    number: i.number,
    title: i.title,
    html_url: i.html_url,
    updated_at: i.updated_at,
    labels: i.labels.map((l) => ({ name: l.name, color: l.color })),
  };
}

function mapCommit(c: CommitPayload) {
  const firstLine = (c.commit.message || "").split("\n")[0] || c.sha.slice(0, 7);
  return {
    sha: c.sha.slice(0, 7),
    full_sha: c.sha,
    message: firstLine.slice(0, 120),
    html_url: c.html_url,
    date: c.commit.author?.date ?? null,
    author_login: c.author?.login ?? c.commit.author?.name ?? "unknown",
    avatar_url: c.author?.avatar_url ?? "",
  };
}

const FEATURE_LABEL = /feature|enhancement|roadmap/i;
const FEATURE_TITLE = /cookbook|badge|matchmaker|analytics|map|timer|lightning talk/i;

function isFeatureIssue(mapped: ReturnType<typeof mapIssue>) {
  if (mapped.labels.some((l) => FEATURE_LABEL.test(l.name))) return true;
  if (FEATURE_TITLE.test(mapped.title)) return true;
  return false;
}

export type PulseData = {
  repo: {
    name: string;
    full_name: string;
    description: string | null;
    html_url: string;
    homepage: string | null;
    stars: number;
    forks: number;
    open_issues: number;
    pushed_at: string | null;
    default_branch: string;
  };
  openPullRequests: ReturnType<typeof mapPr>[];
  recentlyClosedPullRequests: ReturnType<typeof mapPr>[];
  featureIssues: ReturnType<typeof mapIssue>[];
  otherOpenIssues: ReturnType<typeof mapIssue>[];
  recentCommits: ReturnType<typeof mapCommit>[];
  chart: { label: string; merged: number }[];
  stats: {
    open_pr: number;
    draft_pr: number;
    merged_last_14d: number;
    issues_open_non_pr: number;
  };
  meta: {
    fetchedAt: string;
    authenticated: boolean;
    error?: string;
  };
};

export async function buildPulse(): Promise<PulseData> {
  const auth = Boolean(process.env.GITHUB_TOKEN);
  const errors: string[] = [];

  const [repoR, openPrR, closedPrR, issuesR, commitsR] = await Promise.all([
    ghJson<RepoPayload>(""),
    ghJson<PullPayload[]>("/pulls?state=open&per_page=100&sort=updated"),
    ghJson<PullPayload[]>("/pulls?state=closed&sort=updated&direction=desc&per_page=40"),
    ghJson<IssuePayload[]>("/issues?state=open&per_page=100&sort=updated"),
    ghJson<CommitPayload[]>("/commits?per_page=25"),
  ]);

  const repo =
    repoR.ok
      ? {
          name: repoR.data.name,
          full_name: repoR.data.full_name,
          description: repoR.data.description,
          html_url: repoR.data.html_url,
          homepage: repoR.data.homepage,
          stars: repoR.data.stargazers_count,
          forks: repoR.data.forks_count,
          open_issues: repoR.data.open_issues_count,
          pushed_at: repoR.data.pushed_at,
          default_branch: repoR.data.default_branch,
        }
      : {
          name: REPO,
          full_name: REPO_SLUG,
          description: null,
          html_url: `https://github.com/${REPO_SLUG}`,
          homepage: "https://www.cursorboston.com",
          stars: 0,
          forks: 0,
          open_issues: 0,
          pushed_at: null,
          default_branch: "develop",
        };

  if (!repoR.ok) errors.push(`repo: ${repoR.status}`);

  const openPrs: PullPayload[] = openPrR.ok ? openPrR.data : [];
  if (!openPrR.ok) errors.push(`open PRs: ${openPrR.status}`);

  const closedPrs: PullPayload[] = closedPrR.ok ? closedPrR.data : [];
  if (!closedPrR.ok) errors.push(`closed PRs: ${closedPrR.status}`);

  const issuesRaw: IssuePayload[] = issuesR.ok ? issuesR.data : [];
  if (!issuesR.ok) errors.push(`issues: ${issuesR.status}`);

  const commits: CommitPayload[] = commitsR.ok ? commitsR.data : [];
  if (!commitsR.ok) errors.push(`commits: ${commitsR.status}`);

  const issueRows = issuesRaw.filter((i) => !i.pull_request).map(mapIssue);
  const featureIssues = issueRows.filter(isFeatureIssue);
  const featureNums = new Set(featureIssues.map((i) => i.number));
  const otherOpenIssues = issueRows.filter((i) => !featureNums.has(i.number));

  const now = Date.now();
  const cutoff14 = now - 14 * 24 * 60 * 60 * 1000;
  const mergedLast14d = closedPrs.filter((p) => p.merged_at && new Date(p.merged_at).getTime() >= cutoff14).length;

  const mergedForChart = closedPrs.filter((p) => p.merged_at).slice(0, 80);
  const dayBuckets = new Map<string, number>();
  for (const p of mergedForChart) {
    if (!p.merged_at) continue;
    const day = p.merged_at.slice(0, 10);
    dayBuckets.set(day, (dayBuckets.get(day) ?? 0) + 1);
  }
  const chart = [...dayBuckets.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-14)
    .map(([label, merged]) => ({ label, merged }));

  const openMapped = openPrs.map(mapPr);
  const draftCount = openMapped.filter((p) => p.draft).length;

  return {
    repo,
    openPullRequests: openMapped,
    recentlyClosedPullRequests: closedPrs.map(mapPr),
    featureIssues,
    otherOpenIssues: otherOpenIssues.slice(0, 40),
    recentCommits: commits.map(mapCommit),
    chart,
    stats: {
      open_pr: openMapped.length,
      draft_pr: draftCount,
      merged_last_14d: mergedLast14d,
      issues_open_non_pr: issueRows.length,
    },
    meta: {
      fetchedAt: new Date().toISOString(),
      authenticated: auth,
      error: errors.length ? errors.join("; ") : undefined,
    },
  };
}
