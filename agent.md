# Project instructions

## Stack

- Next.js App Router with TypeScript and React.
- Supabase for backend services; use Supabase Auth for sign-in unless the owner chooses otherwise.
- Keep pages and layouts in `src/app` and reusable application code in `src/lib`.

## Working conventions

- Prefer server components. Add `"use client"` only when browser state or event handlers are needed.
- Keep credentials in `.env.local`. Never commit secret keys or expose a Supabase service-role key to browser code.
- The Supabase publishable key may be used in the browser only with appropriate Supabase Row Level Security policies.
- Keep dependencies and changes focused; add tests when adding non-trivial behavior.
- Run `npm run lint`, `npm run typecheck`, and `npm run build` before considering a change complete when dependencies are installed.

## Environment

Copy `.env.example` to `.env.local` and fill in the Supabase project URL and publishable key.
