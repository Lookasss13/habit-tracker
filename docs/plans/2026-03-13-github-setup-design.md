# GitHub Setup Design — HabitTracker
Date: 2026-03-13

## Context
The HabitTracker project is built and deployed to Vercel, but lives only locally (no remote git repository). The goal is to push the project to a public GitHub repository so development can continue from GitHub, with full context available for future Claude sessions.

## Deliverables

### 1. README.md
Replace the default Next.js boilerplate with a project-specific README containing:
- Project description + live URL (habit-tracker-tau-ten.vercel.app)
- Tech stack section: Next.js 16, PostgreSQL (Neon), Prisma 7, Tailwind CSS 4, Vercel
- Getting started guide: clone → .env setup → prisma db push → dev server
- Deploy section: Vercel instructions + DATABASE_URL environment variable note

### 2. CLAUDE.md (project root)
Technical context file for Claude Code sessions. Contains:
- What the project is + live URL + Neon project reference
- Stack decisions and rationale (especially Prisma 7 + Neon adapter choices)
- Critical code: `lib/prisma.ts` lazy proxy pattern (why it exists)
- Build script requirement: `prisma generate && next build`
- Environment variables: DATABASE_URL (Neon dashboard → Connection string)
- Testing: `npm test` runs 25 Vitest tests, mocked via `vi.mock('../prisma', ...)`
- Known Prisma 7 gotchas: requires adapter + `PoolConfig` (not `Pool` instance)
- Database schema summary and how to push migrations

### 3. GitHub repo + push
```bash
gh repo create habit-tracker --public --description "Personal habit tracking web app" --source=. --remote=origin
git push -u origin main
```

### 4. Vercel ↔ GitHub connection (manual)
Document in README: user connects GitHub repo in Vercel dashboard for auto-deploy on push.
This is a manual step (requires browser), not automated in this plan.

## Files to Create/Modify
- `README.md` — full rewrite
- `CLAUDE.md` — new file at project root

## Verification
1. `gh repo view lukass/habit-tracker` shows the repo exists and is public
2. README renders correctly on GitHub
3. CLAUDE.md is present in repo root
4. `git log --oneline` confirms all commits pushed
