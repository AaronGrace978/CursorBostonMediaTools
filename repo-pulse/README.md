# Cursor Boston Media Tools

A small collection of community-built tools for the **[Cursor Boston](https://www.cursorboston.com/)** open-source hub. Not affiliated with Cursor, Inc. or the official maintainers — just a friendly companion built by community members to help more people contribute.

The first tool here is **Repo Pulse**: a live GitHub dashboard for **[rogerSuperBuilderAlpha/cursor-boston](https://github.com/rogerSuperBuilderAlpha/cursor-boston)** that surfaces open pull requests, recent merges, default-branch commits, and roadmap-style feature issues — so it's easy for new contributors to see what's moving and pick something to ship.

> If you're new here, the fastest way to join in is to **claim an open issue** on the main repo. Comment to claim, then open a PR. The maintainers there are explicit: pick one feature project, ship it. Repo Pulse exists to make that picking easier.

---

## Why this exists

The Cursor Boston repository has dozens of issues and a steady stream of PRs. New contributors often ask "what should I work on?" — Repo Pulse answers that at a glance:

- **Open PRs** — what's currently in flight (with draft/open state and recency).
- **Merged (14d)** — shipping velocity, so you can see the project is alive.
- **Open issues** — non-PR issues, including feature-flavored ones (cookbook, badges, analytics, map, …).
- **Recent commits** — default branch heartbeat.

If you spot an issue that fits your skill set, click through to GitHub and **claim it in the comments** before starting work — that's the project's contribution flow.

---

## Quick start

```bash
git clone https://github.com/AaronGrace978/CursorBostonMediaTools.git
cd CursorBostonMediaTools/repo-pulse
npm install
cp .env.local.example .env.local   # optional, for higher GitHub API limits
npm run dev
```

Open <http://localhost:3000>.

Windows users can also double-click `repo-pulse/start-dev.bat`.

### GitHub token (optional but recommended)

Without a token, GitHub's public API limit is **60 requests/hour per IP**. With a fine-grained PAT (read access to public repos is enough), it's **5,000/hour**.

```bash
# repo-pulse/.env.local
GITHUB_TOKEN=ghp_yourTokenHere
```

---

## Tech

- **Next.js 16** (App Router, TypeScript, Turbopack)
- **Tailwind CSS v4** with light/dark theme matched to [cursorboston.com](https://www.cursorboston.com/)
- **lucide-react** icons
- Aggregation in `repo-pulse/src/lib/github.ts`, served at `GET /api/pulse`

---

## How to contribute *to Cursor Boston itself*

If this dashboard helped you find an issue you want to ship, head to the source:

1. Read **[CONTRIBUTING.md](https://github.com/rogerSuperBuilderAlpha/cursor-boston/blob/develop/CONTRIBUTING.md)** and **[docs/FIRST_CONTRIBUTION.md](https://github.com/rogerSuperBuilderAlpha/cursor-boston/blob/develop/docs/FIRST_CONTRIBUTION.md)**.
2. Comment on the issue you want to claim.
3. Fork, branch, ship a PR — small, focused, with tests where appropriate.

Six **feature projects** are open and ready for contributors:

| # | Feature                                  | Issue                                                                       |
| - | ---------------------------------------- | --------------------------------------------------------------------------- |
| 1 | Prompt & Rules Cookbook                  | [#78](https://github.com/rogerSuperBuilderAlpha/cursor-boston/issues/78)    |
| 2 | Achievement Badge System                 | [#79](https://github.com/rogerSuperBuilderAlpha/cursor-boston/issues/79)    |
| 3 | AI Pair Programming Matchmaker           | [#80](https://github.com/rogerSuperBuilderAlpha/cursor-boston/issues/80)    |
| 4 | Public Community Analytics Dashboard     | [#81](https://github.com/rogerSuperBuilderAlpha/cursor-boston/issues/81)    |
| 5 | Interactive Community Event Map          | [#82](https://github.com/rogerSuperBuilderAlpha/cursor-boston/issues/82)    |
| 6 | Lightning Talk Timer & Speaker Queue     | [#83](https://github.com/rogerSuperBuilderAlpha/cursor-boston/issues/83)    |

---

## How to contribute to **this** repo

Issues and PRs are welcome. Ideas:

- New tools alongside Repo Pulse (release feed, contributor leaderboard, event countdown, etc.).
- Better filters, label-aware grouping, search.
- A Discord/Slack webhook that pings new PRs.

Keep PRs small, focused, and friendly. Don't break the build (`npm run build` should pass).

---

## License

MIT — do whatever you want, just don't claim this is officially endorsed by Cursor, Inc. or the Cursor Boston maintainers. Be kind, link back to the source repo, and help more people contribute.
