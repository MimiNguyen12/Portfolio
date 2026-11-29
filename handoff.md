# Handoff

## Current state

- Added a Next.js App Router starter page with responsive global styles.
- Added a Supabase browser client helper.
- Added `.env.example` and an ignored `.env.local` placeholder for local Supabase credentials.
- Recommended Supabase Auth as the login provider; email sign-in is a simple starting point, with Google or GitHub OAuth as optional additions.
- Installed Node.js LTS and project dependencies; `package-lock.json` is present.
- Updated to Next.js 16.4.6 and its matching ESLint config; lint, typecheck, production build, and `npm audit` pass.
- No development server is running, and the site has not been published to Vercel.
- Git for Windows 2.56.1 and GitHub Desktop 3.7.1 are installed in the current Windows user profile; open a new terminal for the updated PATH.
- This workspace is initialized as a local Git repository on `main`, with `origin` set to the GitHub repository.
- Project files are still uncommitted and have not been pushed. `.env.local` is ignored by Git.

## GitHub and Vercel status

- GitHub repository: https://github.com/MimiNguyen12/Portfolio
- The public repository currently contains only `README.md` and `LICENSE`; the starter app has not been pushed.
- The local project is connected to that remote, but its history has not yet been reconciled with the repository's existing initial commit.
- After pushing the app files, confirm the Vercel project's Git integration points to this repository and its production branch. A push to that branch should trigger deployment.
- The current landing page does not use Supabase at runtime. Do not add `.env.local` to Git; `.gitignore` excludes it. Add only the public Supabase URL and publishable key to Vercel if/when Supabase features are implemented.

## Launch checklist

1. Open a new VS Code terminal and confirm `git --version`, `node --version`, and `npm --version` work. Git and Node.js are installed in the current Windows user profile.
2. Personalize the starter content below in `src/app/page.tsx`. Update the page title and description in `src/app/layout.tsx`.
3. If you have not installed packages on this machine, run `npm install`. The project has already passed lint, typecheck, and production build checks.
4. The workspace has been initialized locally. Before publishing, reconcile the local `main` history with the remote's existing initial commit; do not force-push over the remote.
5. Confirm the Git integration in Vercel and check the deployment logs after the repository is updated.
6. Add a custom domain in Vercel when ready, then follow its DNS instructions.

If you enable Supabase Auth, add the production URL and callback URLs to the Supabase Auth URL configuration. Use Supabase Auth; email sign-in is a simple start, and Google/GitHub OAuth can be added later.

## Content templates

Replace the sample copy and contact details in `src/app/page.tsx` when ready. Use these prompts as a starting point:

- **Headline:** “I’m a [role] creating [kind of work] for [audience].”
- **Introduction:** “I help [people/teams] achieve [outcome] through [skills or approach]. I’m especially interested in [topic or industry].”
- **About:** “I’m a [role] based in [location]. My experience includes [strengths]. I care about [values/interests], and I’m currently [what you’re seeking or exploring].”
- **Project card:** “For [client/team/context], I worked on [challenge]. I contributed [your role and actions], resulting in [outcome or learning].”
- **Contact prompt:** “Have a [project/opportunity] in mind? Reach me at [email].”

For each project, aim to include the context, your specific contribution, and a result. Replace `hello@example.com`, `Your Name`, and the example project titles before publishing.

## Later enhancements

- Decide whether sign-in is needed for portfolio visitors, or only for a private owner/admin area.
- If auth is needed, configure Supabase Auth and implement the chosen sign-in flow, session handling, and redirect URLs.
- Create database tables and Row Level Security policies only for the data the site needs.
- Replace project placeholders with real work and add project-detail pages as needed.

## Environment keys

- `NEXT_PUBLIC_SUPABASE_URL`: Supabase project URL.
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`: Supabase publishable key; safe to expose only when paired with appropriate database policies.
