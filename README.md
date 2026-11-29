# Portfolio website

A personal portfolio starter built with Next.js, TypeScript, and Supabase.

## Recommended sign-in

Use **Supabase Auth** as the identity provider. It integrates with the selected database and backend, so the portfolio can keep its auth and data policies in one place. Start with email sign-in; add Google or GitHub OAuth only if social sign-in is useful. Configure any OAuth provider in Supabase and set the matching site and redirect URLs in the Supabase Auth settings.

## Requirements

- Node.js 20.9 or later
- npm
- A Supabase project

## Getting started

1. Copy `.env.example` to `.env.local`.
2. Fill in `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` from Supabase Dashboard → Project Settings → API.
3. Install dependencies with `npm install`.
4. Start the development server with `npm run dev`.
5. Open [http://localhost:3000](http://localhost:3000).

Available checks:

```bash
npm run lint
npm run typecheck
npm run build
```

## Project structure

```text
src/
  app/
    globals.css       Global styles
    layout.tsx        Root layout and metadata
    page.tsx          Portfolio landing page
  lib/
    supabase/
      client.ts       Browser Supabase client
.env.example          Tracked environment-variable template
.env.local            Local credentials; ignored by Git
agent.md              Project-specific coding guidance
handoff.md            Current setup state and next steps
```

## Security notes

- `.env.local` is ignored by Git. Do not copy real credentials into `.env.example`.
- Only use the Supabase publishable key in browser code. Never use a service-role key on the client.
- Configure Row Level Security policies before exposing or modifying user data.
