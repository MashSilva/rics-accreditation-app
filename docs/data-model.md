# Supabase Data Model Plan (frontend-only for now)

This document defines a clear data model for a future Supabase integration. It is intentionally descriptive (no connection/code changes). Use these tables as the basis for Supabase PostgreSQL tables, relationships, and RLS policies later.

---

## Conventions
- Table names: plural, snake_case (e.g. `users`, `profiles`).
- Timestamps: `created_at TIMESTAMPTZ`, `updated_at TIMESTAMPTZ` (default to `now()` in DB).
- Primary keys: `id UUID` (use `gen_random_uuid()` or `uuid_generate_v4()`).
- Soft deletes: optional `deleted_at TIMESTAMPTZ`.
- Ownership: `owner_id UUID` references `users.id` where appropriate.

---

## 1) `users`
- Purpose: Authentication identity (Supabase Auth will manage credentials). Store minimal user metadata.

Columns (recommended):
- `id UUID PRIMARY KEY` (auth.uid)
- `email TEXT` (unique, nullable if using external auth)
- `created_at TIMESTAMPTZ`
- `last_seen_at TIMESTAMPTZ`
- `is_admin BOOLEAN DEFAULT false`

Indexes: `email` (unique), `is_admin`.

Notes: Map Supabase Auth `user.id` to this `id` and use RLS to allow access only to own rows.

---

## 2) `profiles`
- Purpose: User profile and APC-specific settings.

Columns:
- `id UUID PRIMARY KEY`
- `user_id UUID REFERENCES users(id) ON DELETE CASCADE` (unique)
- `full_name TEXT`
- `preferred_name TEXT`
- `membership_number TEXT` (optional)
- `route TEXT` (e.g., "Quantity Surveying")
- `start_date DATE`
- `target_apc_date DATE`
- `bio TEXT`
- `location TEXT`
- `created_at TIMESTAMPTZ`
- `updated_at TIMESTAMPTZ`

Indexes: `user_id` (unique).

Pages needing this: `profile` page, `dashboard` (summary), `admin` user management.

---

## 3) `competencies`
- Purpose: Canonical competency definitions (seeded). Not per-user.

Columns:
- `id SERIAL PRIMARY KEY` or `uuid`
- `slug TEXT UNIQUE` (e.g. `contract-practice`)
- `name TEXT`
- `category TEXT` (e.g. "Ethics", "Commercial")
- `description TEXT`
- `level1 TEXT`
- `level2 TEXT`
- `level3 TEXT`
- `questions JSONB` (array of strings)
- `hints JSONB` (array of strings)
- `created_at TIMESTAMPTZ`
- `updated_at TIMESTAMPTZ`

Notes: These rows are seeded from `app/competencies/data.ts`. Keep this table read-only for most users; admin can edit.

Pages needing this: `competencies` list and `/competencies/[slug]` detail pages.

---

## 4) `user_competency_progress`
- Purpose: Track a user's progress, study-plan items and levels achieved per competency.

Columns:
- `id UUID PRIMARY KEY`
- `user_id UUID REFERENCES users(id)`
- `competency_id UUID REFERENCES competencies(id)`
- `status TEXT` (e.g. `not-started|in-progress|completed`)
- `current_level INTEGER` (1..3)
- `notes TEXT`
- `last_reviewed_at TIMESTAMPTZ`
- `created_at TIMESTAMPTZ`
- `updated_at TIMESTAMPTZ`

Unique constraint: `(user_id, competency_id)`.

Pages needing this: `dashboard`, `competency detail`, `progress`.

---

## 5) `diary_entries`
- Purpose: APC diary / logbook entries (user-owned records).

Columns:
- `id UUID PRIMARY KEY`
- `user_id UUID REFERENCES users(id)`
- `entry_date DATE`
- `hours DECIMAL` (or `NUMERIC`)
- `title TEXT`
- `description TEXT`
- `competency_id UUID REFERENCES competencies(id)` (nullable)
- `evidence JSONB` (file refs, comments)
- `created_at TIMESTAMPTZ`
- `updated_at TIMESTAMPTZ`

Indexes: `user_id`, `entry_date`.

Pages needing this: `diary` page, `submission` (evidence aggregation), `dashboard` (summary charts).

---

## 6) `cpd_records`
- Purpose: Continuing Professional Development entries.

Columns:
- `id UUID PRIMARY KEY`
- `user_id UUID REFERENCES users(id)`
- `date DATE`
- `type TEXT` (e.g. 'training','reading','presentation')
- `hours DECIMAL`
- `title TEXT`
- `provider TEXT`
- `notes TEXT`
- `evidence JSONB`
- `created_at TIMESTAMPTZ`
- `updated_at TIMESTAMPTZ`

Pages needing this: `cpd` page, `dashboard` CPD widget, `submission` export.

---

## 7) `mock_questions` and `mock_attempts`
- Purpose: Store mock interview banks and user attempts.

Table: `mock_questions`
- `id UUID PRIMARY KEY`
- `competency_id UUID REFERENCES competencies(id)`
- `question TEXT`
- `difficulty TEXT` (optional)
- `model_answer TEXT` or `model_guidance JSONB`
- `created_at TIMESTAMPTZ`

Table: `mock_attempts`
- `id UUID PRIMARY KEY`
- `user_id UUID REFERENCES users(id)`
- `mock_question_id UUID REFERENCES mock_questions(id)`
- `attempt_text TEXT` or `recording_url TEXT`
- `score INTEGER` (optional)
- `feedback TEXT`
- `created_at TIMESTAMPTZ`

Pages needing this: `mock` page, `mock interview practice` pages, `admin` for question management.

---

## 8) `submission_drafts`
- Purpose: Save candidate submission drafts, sections and attachments before final export.

Columns:
- `id UUID PRIMARY KEY`
- `user_id UUID REFERENCES users(id)`
- `title TEXT`
- `sections JSONB` (structured draft content, e.g. {"sectionA": "..."})
- `attachments JSONB` (S3 URLs or Supabase storage refs)
- `status TEXT` (`draft|submitted`) 
- `last_saved_at TIMESTAMPTZ`
- `created_at TIMESTAMPTZ`
- `updated_at TIMESTAMPTZ`

Pages needing this: `submission` builder, `admin` review list.

---

## 9) `progress_snapshots`
- Purpose: Aggregate progress metrics for fast dashboard queries (optional).

Columns:
- `id UUID PRIMARY KEY`
- `user_id UUID REFERENCES users(id)`
- `snapshot_date DATE`
- `competencies_completed INTEGER`
- `cpd_hours NUMERIC`
- `diary_hours NUMERIC`
- `submission_progress JSONB`
- `created_at TIMESTAMPTZ`

Pages needing this: `dashboard` (fast loading), `progress` timeline.

---

## Relationships summary
- `users` 1—1 `profiles`
- `users` 1—* `diary_entries`, `cpd_records`, `mock_attempts`, `submission_drafts`, `progress_snapshots`
- `competencies` 1—* `user_competency_progress`, `mock_questions`

---

## Security & RLS (short notes)
- Enable Row Level Security on user-owned tables (`diary_entries`, `cpd_records`, `submission_drafts`, `mock_attempts`, `user_competency_progress`, `progress_snapshots`).
- RLS example policy: allow `user_id = auth.uid()` for SELECT/INSERT/UPDATE/DELETE.
- `competencies` and `mock_questions` can be public-read; writes restricted to admins.
- Store attachments in Supabase Storage and keep references (URLs or storage object keys) in JSONB columns.

---

## Indexing & performance
- Add indexes on `user_id` for all user-owned tables.
- Add composite indexes for commonly filtered columns (e.g., `(user_id, entry_date)` on `diary_entries`).
- Consider materialized views or the `progress_snapshots` table for dashboard aggregation.

---

## Pages that will require DB connections (mapping)
- `profile` — load/save `profiles`.
- `dashboard` — read `user_competency_progress`, `progress_snapshots`, `cpd_records`, `diary_entries` summaries.
- `competencies` & `/competencies/[slug]` — read `competencies` table; optionally read `user_competency_progress` to show user state.
- `diary` — create/read/update `diary_entries`.
- `cpd` — create/read/update `cpd_records`.
- `mock` — read `mock_questions`; create `mock_attempts` for practice results.
- `submission` — read/save `submission_drafts`, attach files to storage.
- `progress` — read `user_competency_progress` and `progress_snapshots`.
- `final-checklist` — read `user_competency_progress` + `submission_drafts` status.
- `admin` — manage `users`, `competencies`, `mock_questions`, view submissions.

---

## Migration & seed plan
1. Create `competencies` table and seed from `app/competencies/data.ts` (export current JSON).
2. Create `users` and `profiles` (populate `profiles` from UI if needed).
3. Create user-owned tables with RLS policies.
4. Seed `mock_questions` (optional) and admin account.

---

## Minimal JSON examples
`competencies` row (JSONB fields):

```json
{
  "slug": "contract-practice",
  "name": "Contract Practice",
  "questions": ["Describe a contract dispute you helped resolve."],
  "hints": ["Refer to NEC, JCT or FIDIC and describe clause."]
}
```

`diary_entries` example:

```json
{
  "user_id": "uuid-1234",
  "entry_date": "2026-06-01",
  "hours": 2.5,
  "title": "Site supervision",
  "description": "Observed contractor progress and issued instructions.",
  "competency_id": 5
}
```

---

## Notes & next steps
- When integrating Supabase, create a thin API layer or use Supabase client directly from the frontend (beware of RLS and service keys). Use server-side endpoints for anything requiring elevated privileges.
- I can produce SQL `CREATE TABLE` statements and example RLS policies next if you want — say the word and I will scaffold migrations and seed files.

---

File created: `docs/data-model.md`
