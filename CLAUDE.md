# HabitTracker — Project Context

Personal web app for tracking daily yes/no habits with streak visualization and calendar heatmap.

**Live:** https://habit-tracker-tau-ten.vercel.app
**Neon project:** habit-tracker (free tier)

## Stack
- **Next.js 16** (App Router, Turbopack)
- **Prisma 7** with Neon WebSocket adapter (`@prisma/adapter-neon`)
- **PostgreSQL** on Neon.tech (free tier, serverless)
- **Tailwind CSS 4**
- **Vitest 4** + React Testing Library (25 tests)
- **Vercel** (production deployment)

## Key Architecture Decisions

### Prisma 7 + Neon adapter (CRITICAL)
Prisma 7 uses the "client" engine which **requires an explicit driver adapter** — `new PrismaClient()` without args throws at construction time.

`lib/prisma.ts` uses a **lazy proxy pattern** to prevent build-time failures (Next.js evaluates modules at build time but DATABASE_URL is not available then):

```typescript
export const prisma: PrismaClient = new Proxy({} as PrismaClient, {
  get(_t, prop) {
    const c = getClient()   // lazily initializes PrismaClient on first access
    const v = (c as any)[prop]
    return typeof v === 'function' ? v.bind(c) : v
  }
})
```

`PrismaNeon` takes a **`PoolConfig` object** (NOT a `Pool` instance):
```typescript
const adapter = new PrismaNeon({ connectionString: process.env.DATABASE_URL! })
```

### Build script
```json
"build": "prisma generate && next build"
```
`prisma generate` MUST run before `next build` on Vercel — otherwise PrismaClient isn't in node_modules.

### DST-safe streak calculation
`calculateLongestStreak` uses `differenceInCalendarDays` from date-fns (NOT `ms / 86400000` which breaks on DST days). See `lib/streak.ts`.

## Environment Variables
| Variable | Where to find |
|---|---|
| `DATABASE_URL` | Neon dashboard → Project → Connection string (pooler URL) |

Set in Vercel: Project → Settings → Environment Variables → Production.

Template in `.env.example`.

## Running Locally
```bash
npm install
cp .env.example .env
# fill in DATABASE_URL from Neon dashboard
npx prisma db push    # sync schema to DB
npm run dev           # http://localhost:3000
```

## Testing
```bash
npm test              # run all 25 tests (Vitest)
npm run test:ui       # Vitest UI
```

Prisma is mocked in tests via `vi.mock('../prisma', ...)`.

## Database Schema
```
Habit: id, name, color (#hex), createdAt
HabitEntry: id, habitId, date (YYYY-MM-DD), completed
  @@unique([habitId, date])   -- one entry per habit per day
  onDelete: Cascade           -- deleting habit removes all entries
```

Push schema changes: `npx prisma db push`

## API Routes
| Method | Path | Description |
|---|---|---|
| GET | /api/habits | All habits |
| POST | /api/habits | Create habit |
| PATCH | /api/habits/[id] | Update habit |
| DELETE | /api/habits/[id] | Delete habit + entries |
| GET | /api/entries?date= | Entries for a day |
| POST | /api/entries | Toggle entry |
| GET | /api/entries/range?habitId=&from=&to= | Entries for heatmap |

## Known Gotchas
- **Prisma 7**: `new PrismaClient()` throws — must use lazy proxy, see `lib/prisma.ts`
- **PrismaNeon**: pass `PoolConfig` object, not a `Pool` instance
- **Module-level TODAY**: always compute inside callbacks, not at module level (stale value)
- **Entry filtering**: `getEntriesForDate` filters `completed: true` to avoid false positives
