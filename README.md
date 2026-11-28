# LIFE OS

LIFE OS is a private, local-first personal workspace PWA.

## What is implemented

- IndexedDB persistence via Dexie; version 2 preserves existing task and note data.
- Responsive desktop sidebar and touch-friendly mobile navigation.
- Create, update and delete flows for tasks, projects, calendar events, notes, journal entries, transactions, places and life areas.
- Live dashboard, global search, task completion, theme preference, JSON backup/import and finance CSV export.
- PWA manifest, offline service-worker shell cache, and GitHub Pages workflow.

## Run locally

Node 20+ is required. Run `npm install`, then `npm run dev`. `npm run build` performs the TypeScript check and production build.

## Optional Supabase sync

Cloud sync is intentionally not enabled without a project and credentials. Apply `supabase/schema.sql` in the Supabase SQL editor. A future browser client must use only the project URL and anon key from a local `.env` (never commit it and never expose a service-role key). The supplied RLS policy limits every row to its authenticated owner.
