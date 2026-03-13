# Habit Tracker

Personal web app for tracking daily yes/no habits — streaks, heatmaps, 7-day stats.

**Live:** https://habit-tracker-tau-ten.vercel.app

## Features
- ✅ Daily checklist with streak counter
- 📊 7-day completion rate per habit
- 🗓️ 6-month calendar heatmap (habit detail)
- 🎨 Color picker for habits
- ⚡ Optimistic UI updates

## Tech Stack
| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Database | PostgreSQL on [Neon.tech](https://neon.tech) (free tier) |
| ORM | Prisma 7 |
| Styling | Tailwind CSS 4 |
| Testing | Vitest + React Testing Library |
| Hosting | Vercel (free tier) |

## Getting Started

### Prerequisites
- Node.js 20+
- A free [Neon.tech](https://neon.tech) account (for the database)

### Setup
```bash
git clone https://github.com/lukass/habit-tracker.git
cd habit-tracker
npm install
cp .env.example .env
```

Edit `.env` and fill in your Neon connection string:
```
DATABASE_URL="postgresql://user:password@ep-xxx.region.aws.neon.tech/neondb?sslmode=require"
```

```bash
npx prisma db push   # create tables in your database
npm run dev          # http://localhost:3000
```

### Tests
```bash
npm test
```

## Deploy to Vercel
1. Fork this repo
2. Import into [Vercel](https://vercel.com)
3. Add `DATABASE_URL` environment variable (from Neon dashboard)
4. Deploy

> For context on the architecture and technical decisions, see [CLAUDE.md](./CLAUDE.md).
