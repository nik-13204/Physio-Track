# PhysioTrack — Patient Manager

A mobile-first React app for physiotherapists to manage patients, appointments, sessions and exercise library. Built with React + Vite + Tailwind CSS + Supabase.

## Tech Stack

- **React 18** + **Vite** — frontend framework & build tool
- **Tailwind CSS** — utility-first styling
- **Supabase** — authentication + PostgreSQL database
- **Zustand** — lightweight state management
- **react-hot-toast** — toast notifications

## Project Structure

```
src/
├── components/
│   ├── ui/              # Reusable UI primitives (Button, Input, Card, Modal...)
│   ├── layout/          # TopBar, Tabs, BottomNav, FAB
│   ├── patients/        # Patients list, detail, add/edit forms
│   ├── appointments/    # Appointments list + booking form
│   ├── sessions/        # Session log list + log form
│   ├── exercises/       # Exercise library list + add form
│   └── modals/          # Stats modal
├── hooks/
│   └── useAuth.js       # Supabase auth hook
├── lib/
│   ├── supabase.js      # Supabase client
│   ├── utils.js         # Shared helpers (formatDate, sendWhatsApp, etc.)
│   └── defaultData.js   # Default exercises seed
├── pages/
│   └── AuthPage.jsx     # Login / Signup
├── store/
│   └── appStore.js      # Zustand store (patients, appointments, sessions, exercises)
├── App.jsx              # Root component
├── main.jsx             # Entry point
└── index.css            # Global styles + CSS variables
```

## Setup

### 1. Clone & install

```bash
git clone <repo>
cd physiotrack
npm install
```

### 2. Create Supabase project

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Open the **SQL Editor** and run the contents of `supabase_schema.sql`
3. Copy your **Project URL** and **anon public key** from Project Settings → API

### 3. Configure environment

```bash
cp .env.example .env
```

Edit `.env`:

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### 4. Run

```bash
npm run dev
```

### 5. Build for production

```bash
npm run build
```

## Features

- **Patients** — Add, edit, delete patients with full profile (diagnosis, treatment area, contact, active/inactive status)
- **Schedule** — Book appointments, filter by Today/Tomorrow/Week/All, mark complete/cancelled/reschedule
- **Sessions** — Log treatment sessions with pain scale (0–10), exercise tags, progress notes, star rating
- **Exercise Library** — Curated exercise database filterable by body area; seeded with 10 defaults
- **WhatsApp** — One-tap WhatsApp messages and appointment reminders
- **Stats** — Overview modal with patient counts, session totals, average pain score
- **Auth** — Supabase email/password auth; all data is per-user with RLS

## Database Tables

| Table | Key Fields |
|---|---|
| `patients` | name, age, gender, phone, diagnosis, treatment_area, active |
| `appointments` | patient_id, date, time, duration, type, status |
| `sessions` | patient_id, date, pain, exercises[], progress, next_plan, rating |
| `exercises` | name, category, reps, instructions, media |

All tables have `user_id` with Row Level Security so each therapist only sees their own data.
