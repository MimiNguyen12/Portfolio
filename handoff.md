# Project handoff

## Status

- Portfolio starter is pushed to [MimiNguyen12/Portfolio](https://github.com/MimiNguyen12/Portfolio) on `main`.
- The owner reports that Vercel has deployed the website at https://portfolio-mimi-575a1.vercel.app/.
- Local `main` is synchronized with `origin/main`.
- `.env.local` is excluded by `.gitignore`; no credentials should be committed.
- Lint, TypeScript checks, production build, and `npm audit` passed after the Next.js update.

## Stack and implementation

- Next.js 16 App Router, React, and TypeScript.
- Responsive starter landing page in `src/app/page.tsx`, with global styling in `src/app/globals.css`.
- Page metadata in `src/app/layout.tsx`.
- Supabase SSR browser and cookie-aware server clients in `src/lib/supabase/client.ts` and `src/lib/supabase/server.ts`.
- Optional Google sign-in is implemented at `/login`; the OAuth callback exchanges the code for a cookie-backed session. The portfolio remains public.
- The architecture gallery, journal, community, guestbook, private Realtime chat, games, and admin CMS are implemented.
- `supabase/migrations/20261129000000_portfolio.sql` creates the content tables, strict RLS policies, public image bucket, and chat Realtime publication.
- The Google provider and redirect URLs must be configured in Supabase and Google Cloud Console, and the migration applied, before the full-stack features will work. See the README for setup steps.

## Next steps

1. Replace the sample name, headline, biography, project cards, and email address in `src/app/page.tsx`.
2. Update the title and description in `src/app/layout.tsx`.
3. Apply the Supabase migration, configure Google OAuth, and add the designated Google account to `site_admins` following the README.
4. Test Google sign-in, content publishing, guestbook moderation, and private real-time chat on the deployed site.
5. Confirm the latest `main` deployment is Ready after each push.
6. Keep `.env.local` out of Git and never expose a service-role key. Public data access and authenticated actions are enforced through RLS.

## Content prompts

- **Headline:** “I’m a [role] creating [kind of work] for [audience].”
- **Introduction:** “I help [people/teams] achieve [outcome] through [skills or approach].”
- **About:** “I’m a [role] based in [location]. I care about [values/interests] and enjoy solving [kind of problem].”
- **Project:** “For [client/team/context], I worked on [challenge]. I contributed [your role/actions], resulting in [outcome or learning].”
- **Contact:** “Have a [project/opportunity] in mind? Reach me at [email].”

## Useful commands

```bash
npm run dev
npm run lint
npm run typecheck
npm run build
```
