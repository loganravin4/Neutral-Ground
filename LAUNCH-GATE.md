# Launch gate — 12/14/2026

This is an engineering checklist, not legal advice.

Scope: first launch of the static frontend (`frontend/`) only. Worldwide audience, general (not child-directed). No accounts, payments, subscriptions, user content, forms, cookies, analytics, ads, or marketing. Backend (`backend/`, `ml/serve/`, Postgres) is not deployed and is out of scope; it needs its own gate before it goes live.
Architecture: static SPA, data compiled in at build time; no server code, database, or secrets ship. Details in `PRODUCT.md` → Architecture.
Tests: `npm run build` and `npm run lint` pass. The frontend has no unit or E2E suite (see Accepted risks). ML (`pytest`, 167 passed) and backend (`mvn test`) suites run in CI.
Rollback: redeploy the previous deployment from the host dashboard (Vercel: Deployments → previous → Promote). Restore drill: not applicable (no data store).

## Blockers (must fix before launch)

1. **Fill the placeholders** in `frontend/src/pages/Legal.tsx`: `[CONTACT EMAIL]`, `[HOSTING PROVIDER]`, `[EFFECTIVE DATE]`. They show on `/privacy` and `/accessibility`.
2. **StatsBomb attribution:** their open-data terms ask anyone who publishes analysis based on the data to name StatsBomb as the source (done in the footer) and to use their logo from the StatsBomb media pack. Add the logo where shot and penalty data appear (footer, `/lab/xg`, `/lab/penalties`), and read their `LICENSE.pdf` in the open-data repo for any other conditions.

## Fixed in this run

- `npm audit`: high-severity `nanoid`, `picomatch`, `postcss` (build tooling) fixed by `npm audit fix`; high `tar` (via `@tailwindcss/oxide` 4.1.13) fixed by upgrading Tailwind to 4.3.5, which drops `tar`; moderate `minimatch` chain fixed by `typescript-eslint` 8.75.0 (8.76.0, published today, skipped for the release-age cooldown). Now 0 vulnerabilities.
- Fonts self-hosted with `@fontsource-variable/archivo` and `@fontsource-variable/source-serif-4`; Google Fonts removed, so visitors' IP addresses no longer go to Google.
- Inline theme script moved to `public/theme-init.js` so the CSP can forbid inline scripts.
- `frontend/vercel.json`: SPA rewrite (deep links like `/wc2026/...` no longer 404 on a static host), strict CSP (`script-src 'self'`, `style-src 'self'`, `frame-ancestors 'none'`, `object-src 'none'`), HSTS, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, COOP, immutable caching for hashed assets. `vite preview` serves the same headers; every route renders under the CSP with zero console errors.
- Source maps explicitly off in production builds.
- FE-20: draw and away probability segments carry a muted 1px keyline that clears 3:1 against the page in both themes (WCAG 1.4.11).
- Knockout bracket cards no longer override their visible text with an `aria-label` (WCAG 2.5.3); shootout result moved to screen-reader text.
- Horizontally scrolling tables on `/method` are focusable labeled regions (keyboard scrolling on phones).
- Added `/privacy` (draft) and `/accessibility` statement; footer links to both.
- CI: GitHub Actions pinned to commit SHAs (checkout v4.4.0, setup-python v5.6.0, setup-java v4.9.1, setup-node v4.4.0); workflow already had `permissions: contents: read` and no `pull_request_target` or untrusted expression use.

## Needs the user (decisions, registrations, rotations, lawyer review)

- Fill the placeholders (blocker 1) and add the StatsBomb logo (blocker 2).
- Have a lawyer review `/privacy`, then remove its "Draft" line.
- FBref data comes through soccerdata and feeds the model's features. Check Sports Reference's data-use terms for this use and add any attribution they require.
- Pick the host and deploy (`vercel.json` assumes Vercel; Netlify or Cloudflare Pages need the same rewrite and headers in their own format). After deploying, run `npx @mdn/mdn-http-observatory <host>` (target B+ or better).
- Optional: a trademark search on "Neutral Ground" before promoting the site.
- Optional: add a branch protection rule on `main` requiring the four CI checks, and turn on GitHub secret push protection.
- Your local `.env` holds an API key (gitignored, never committed, so no rotation is needed). Keep it out of commits.

## Accepted risks (with reason)

- No frontend unit or E2E tests: the site is read-only and static, every route was checked in a real browser for this gate, and build plus lint run in CI. Add Playwright smoke tests before the API switch (FE-19) introduces runtime data.
- `[verify]` StatsBomb's `LICENSE.pdf` was not read in this run (only the README's terms); see Needs the user.

## Not checked (and why)

- Supabase, auth, RLS, IDOR, CSRF, rate limiting, uploads, payments, webhooks, subscriptions, COPPA, marketing, UGC, app stores: not applicable to a static read-only site with no accounts or forms.
- Backend security review (`/insecure-defaults:audit`, `sentry-security-review`, `owasp-security`): the backend isn't being deployed; run them in its own gate.
- semgrep: not installed (`pip install --user semgrep` to add). gitleaks, osv-scanner, npm audit, and the heuristic scan ran.
- HTTP Observatory: needs a deployed host.
- Screen reader pass (NVDA): not run in this session; keyboard path (skip link, focus order, visible 2px focus ring) checked by hand.

## Scan results — tool, command, result

| Tool | Command | Result |
|---|---|---|
| gitleaks (history) | `gitleaks git . --redact` | 46 commits, no leaks |
| gitleaks (working tree) | `gitleaks dir . --redact` | 32 hits, all false positives in ignored paths (cached FBref HTML, Jupyter files in venvs, an Impeccable seed hash) plus the gitignored local `.env`; nothing tracked |
| Tracked agent/env files | `git ls-files` + history grep | none |
| npm audit | `npm audit` (frontend) | 0 vulnerabilities after fixes |
| osv-scanner | `osv-scanner scan source -r frontend` | no issues (273 packages) |
| Bundle secrets | grep for live keys in `frontend/dist` | none |
| Source maps | `find frontend/dist -name '*.map'` | none |
| Shai-Hulud | grep `setup_bun.js` / `bun_environment.js` in `node_modules` | none |
| agent-misses | `node agent-misses.mjs frontend` | 0 findings |
| axe (WCAG 2.2 AA tags) | 14 routes × light/dark × 1440/375 px against `vite preview` | 0 violations after fixes (132 nodes before) |
| Lighthouse (earlier, PR #19) | lab pages, both themes | accessibility 100 |
| CSP | every route under `vite preview` with production headers | renders, fonts load, 0 console errors |
