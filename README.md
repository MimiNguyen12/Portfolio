# Portfolio website

A personal portfolio website built with Next.js, TypeScript, and Supabase. The site is deployed on Vercel at [portfolio-mimi-575a1.vercel.app](https://portfolio-mimi-575a1.vercel.app/).

## What the site includes

- **Architecture:** a public project gallery and design-philosophy introduction.
- **Journal:** personal posts, hobbies, inspiration, and activity updates.
- **Community:** Google-authenticated guestbook notes, public replies, private visitor conversations, and studio announcements.
- **Games:** local tic-tac-toe and rock-paper-scissors games.
- **Admin:** a private CMS for architecture, personal, and social content, image uploads, guestbook moderation, and chat replies.

## Deployment

- Source repository: [github.com/MimiNguyen12/Portfolio](https://github.com/MimiNguyen12/Portfolio)
- Hosting: Vercel, connected to the repository. Push changes to the production branch to trigger a deployment.
- The portfolio is public; visitors can optionally sign in with Google using Supabase Auth.

## Supabase setup

The app's `/login` page starts Google OAuth through Supabase. The Supabase CLI and project configuration are included in this repository. From the repository root, authenticate, link the Supabase project, and apply the checked-in migration:

```bash
npx supabase login
npx supabase link --project-ref khqdtcgzvonjhusxgygo
npx supabase db push
```

`supabase login` requires a Supabase personal access token; enter it only at the CLI prompt and never commit or share it. Linking may also prompt for the project's database password. The migrations create the content, admin, guestbook, and chat tables; configure Row Level Security; create the public image bucket; add chat to the Realtime publication; and seed credited architecture, journal, and studio reference posts. The sample photographs come from Wikimedia Commons under CC0 or Creative Commons licenses, with credits and source links displayed on the cards. The architectural studies are references, not projects built by Mimi. Alternatively, run the migration files in `supabase/migrations/` through Supabase Dashboard → SQL Editor.

1. In Supabase Dashboard → Authentication → Providers → Google, enable Google and add the OAuth client ID and secret from Google Cloud Console.
2. In Google Cloud Console, add the Supabase project's OAuth callback URL shown by the Supabase Google provider settings as an authorized redirect URI.
3. In Supabase Dashboard → Authentication → URL Configuration, set the Site URL to `https://portfolio-mimi-575a1.vercel.app` and add these Redirect URLs:
   - `https://portfolio-mimi-575a1.vercel.app/auth/callback`
   - `http://localhost:3000/auth/callback` for local development
4. Ensure Vercel has `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` set for the production environment. For local work, copy `.env.example` to `.env.local` and add the same public values.
5. Sign in once with the Google account that should administer the portfolio. In the Supabase SQL Editor, replace the example address below with that account's Google email and run the statement:

   ```sql
   insert into public.site_admins (user_id)
   select id from auth.users
   where lower(email) = lower('YOUR_GOOGLE_EMAIL')
   on conflict (user_id) do nothing;
   ```

   The Admin link then appears for that account. The dashboard and database policies both verify the admin membership. Do not grant admin access by changing client-side settings.

The Google client secret belongs in Supabase's provider settings, not in Vercel or the app. Never use a Supabase service-role key in browser code.

## Requirements

- Node.js 20.9 or later
- npm
- Supabase project with Google Auth configured and the migration applied

## Getting started

1. Install dependencies with `npm install`.
2. Start the development server with `npm run dev`.
3. Open [http://localhost:3000](http://localhost:3000).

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
    auth/callback/route.ts  OAuth callback and session exchange
    admin/page.tsx    Protected CMS and moderation dashboard
    community/page.tsx Guestbook and private chat
    components/       Portfolio, community, games, and admin UI
    globals.css       Global styles
    layout.tsx        Root layout and metadata
    games/page.tsx    Mini-game arcade
    journal/page.tsx  Personal journal
    login/page.tsx    Google sign-in page
    page.tsx          Portfolio landing page
  lib/
    supabase/
      client.ts       Browser Supabase client
      server.ts       Cookie-aware server Supabase client
supabase/
  migrations/         Database schema, RLS, storage, and Realtime setup
.env.example          Tracked environment-variable template
.env.local            Local credentials; ignored by Git
agent.md              Project-specific coding guidance
handoff.md            Current setup state and next steps
```

## Security notes

- `.env.local` is ignored by Git. Do not copy real credentials into `.env.example`.
- Only use the Supabase publishable key in browser code. Never use a service-role key on the client.
- Configure Row Level Security policies before exposing or modifying user data.
