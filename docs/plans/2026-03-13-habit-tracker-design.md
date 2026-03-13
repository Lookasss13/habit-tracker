# Habit Tracker – Design Document

**Date:** 2026-03-13
**Status:** Approved

## Overview

Personal web application for tracking daily yes/no habits with time-series visualization.
Single user, no authentication required.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Database | PostgreSQL via Neon.tech (free tier) |
| ORM | Prisma |
| Styling | Tailwind CSS |
| Hosting | Vercel (free hobby plan) |

**Cost: $0**

## Data Model

```prisma
model Habit {
  id        String       @id @default(cuid())
  name      String
  color     String       @default("#6366f1")
  createdAt DateTime     @default(now())
  entries   HabitEntry[]
}

model HabitEntry {
  id        String   @id @default(cuid())
  habitId   String
  date      String   // YYYY-MM-DD
  completed Boolean  @default(true)
  habit     Habit    @relation(fields: [habitId], references: [id], onDelete: Cascade)

  @@unique([habitId, date])
}
```

## Screens

### 1. Main (Today)
- Checklist of all habits with toggle checkboxes
- Each habit shows current streak below the name
- Mini-stats section: % completion last 7 days per habit

### 2. Habit Detail
- Calendar heatmap of last 6 months (GitHub-style)
- Current streak, longest streak, total completions
- Back to main

### 3. Habit Management
- Add new habit (name + color picker)
- Rename / delete existing habits
- Accessible via settings icon on main screen

## API Routes

| Method | Path | Description |
|---|---|---|
| GET | `/api/habits` | List all habits |
| POST | `/api/habits` | Create habit |
| PATCH | `/api/habits/:id` | Update habit name/color |
| DELETE | `/api/habits/:id` | Delete habit (cascades entries) |
| GET | `/api/entries?date=YYYY-MM-DD` | Entries for a specific day |
| POST | `/api/entries` | Toggle completion (upsert) |
| GET | `/api/entries/range?habitId=&from=&to=` | Range query for heatmap |

## File Structure

```
habit-tracker/
├── app/
│   ├── page.tsx                 # Main screen (today + mini-stats)
│   ├── habits/
│   │   └── [id]/page.tsx        # Habit detail with heatmap
│   ├── manage/
│   │   └── page.tsx             # Add/edit/delete habits
│   └── api/
│       ├── habits/
│       │   └── route.ts         # GET, POST
│       ├── habits/[id]/
│       │   └── route.ts         # PATCH, DELETE
│       └── entries/
│           ├── route.ts         # GET (by date), POST
│           └── range/
│               └── route.ts     # GET (range for heatmap)
├── components/
│   ├── HabitCard.tsx
│   ├── HabitHeatmap.tsx
│   └── MiniStats.tsx
├── lib/
│   └── prisma.ts                # Prisma client singleton
└── prisma/
    └── schema.prisma
```

## Key Behaviors

- Toggling a habit on today's checklist creates/deletes a HabitEntry for today's date
- Streak = consecutive days with completed=true going backwards from today
- Heatmap renders last 180 days, color intensity = completed (1) or missed (0)
- Habits are ordered by creation date (oldest first)
