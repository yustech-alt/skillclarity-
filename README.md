# SkillClarity (Next.js development branch)

Career discovery platform. This branch replaces the static landing page with a Next.js app.
The production site and its branch are untouched until you approve a merge.

## Run

```bash
npm install
cp .env.example .env.local   # add the Supabase publishable key
npm run dev
```

Checks: `npm run lint`, `npm run typecheck`, `npm run build`.

## Environment variables

See `.env.example`. Never commit `.env.local`.
The publishable key is in Supabase, under Project Settings, API Keys, for project `skillclarity-dev`.
`SUPABASE_SERVICE_ROLE_KEY` and `OPENAI_API_KEY` are server only and are not used yet by the code in this stage.

## Stage status

- Done: Next.js structure, landing page migration, brand tokens, compass hero (Framer Motion, React Three Fiber with SVG fallback), sign-up, sign-in, password reset, protected dashboard shell, referral cookie, draft privacy and terms, Supabase schema with Row Level Security.
- Checkpoint fixes (12 Dec 2026): cross-browser-safe `/auth/confirm` route, visible link errors, 44 px tap targets, nonce-based CSP, auth-aware nav.
- Not started: discovery flow, AI recommendation route, career catalogue, career introductions, roadmaps, referral reporting, admin area.

## Auth and email

See `docs/auth-email-setup.md` for the email-link fix, redirect URL list, custom SMTP requirements and the CSP notes.

## Waitlist

The Formspree form (`NEXT_PUBLIC_FORMSPREE_ID`) stays live on the landing page. Export existing submissions from the Formspree dashboard before any production switch.
