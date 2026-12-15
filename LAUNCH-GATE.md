# Launch gate — 12/14/2026

This is an engineering checklist, not legal advice.

Scope: first launch of the static frontend (`frontend/`) only. Worldwide audience, general (not child-directed). No accounts, payments, subscriptions, user content, forms, cookies, analytics, ads, or marketing. Backend (`backend/`, `ml/serve/`, Postgres) is not deployed and is out of scope; it needs its own gate before it goes live.
Architecture: static SPA, data compiled in at build time; no server code, database, or secrets ship. Details in `PRODUCT.md` → Architecture.
Tests: `npm run build` and `npm run lint` pass. The frontend has no unit or E2E suite (see Accepted risks). ML (`pytest`, 167 passed) and backend (`mvn test`) suites run in CI.
Rollback: redeploy the previous deployment from the host dashboard (Vercel: Deployments → previous → Promote). Restore drill: not applicable (no data store).
Deployed: 12/14/2026 to https://neutralground.loganravinuthala.dev (also https://neutral-ground-one.vercel.app; Vercel project `neutral-ground`, hobby plan). The first deploy went straight to production because the project had no production deployment yet; later CLI deploys default to preview. Verified as the owner with `vercel curl`: built HTML and assets load, deep links rewrite, CSP/HSTS/nosniff/Referrer-Policy headers present. `neutral-ground.vercel.app` belongs to another Vercel account; this project's production URL is `neutral-ground-one.vercel.app`. HTTP Observatory on both hosts: A+ (130), 12/12 tests passed.

## Blockers (must fix before launch)

None. Production builds fail unless `VITE_CONTACT_EMAIL` is set, so the one remaining step is enforced by the build: set it in the Vercel project's environment variables before the first deploy.

## Fixed in this run

- StatsBomb Public Data User Agreement (last updated 9/8/2023) read in full. Its section 1.4 requires the StatsBomb logo on any published analysis: the official logo (from `hudl/open-data/img`, resized to 480 px) now appears with a credit in the footer, on `/lab/xg`, and on `/lab/penalties` (`StatsBombCredit` component).
- Its section 1.2.1 forbids redistributing their data. `data-pipeline/data/static/penalties/penalty_kicks_v0.csv` (520 rows of StatsBomb-derived kicks) is no longer tracked; the `.gitignore` exception is gone and the builder script regenerates it locally. Tests pass without it. Aggregates and model outputs shown on the site are analysis, which the agreement allows.
- Site facts live in `frontend/src/site.ts`: host Vercel, effective date 12/14/2026. The contact email comes from `VITE_CONTACT_EMAIL` (documented in `frontend/.env.example`; local value in the gitignored `frontend/.env.local`), and `vite.config.ts` fails production builds when it is missing or malformed. CI builds with `contact@example.com`.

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

- Set `VITE_CONTACT_EMAIL` in the Vercel project settings (Production and Preview) before deploying.
- `penalty_kicks_v0.csv` is still in the public repo's git history (added in #16). Removing it from history means rewriting history and force-pushing, which breaks existing clones and PR references. Decide whether that is worth it; at minimum it is no longer in the current tree.
- StatsBomb's agreement (1.2.2) forbids commercial use of the data or any analysis derived from it: keep the site non-commercial (no ads, sponsorships, or paid tiers) while it uses StatsBomb data.
- StatsBomb asks users to register at statsbomb.com/resource-centre (name and email).
- Have a lawyer review `/privacy`, then remove its "Draft" line.
- FBref data comes through soccerdata and feeds the model's features. Check Sports Reference's data-use terms for this use and add any attribution they require.
- Pick the host and deploy (`vercel.json` assumes Vercel; Netlify or Cloudflare Pages need the same rewrite and headers in their own format). After deploying, run `npx @mdn/mdn-http-observatory <host>` (target B+ or better).
- Optional: a trademark search on "Neutral Ground" before promoting the site.
- Optional: add a branch protection rule on `main` requiring the four CI checks, and turn on GitHub secret push protection.
- Your local `.env` holds an API key (gitignored, never committed, so no rotation is needed). Keep it out of commits.

## Accepted risks (with reason)

- No frontend unit or E2E tests: the site is read-only and static, every route was checked in a real browser for this gate, and build plus lint run in CI. Add Playwright smoke tests before the API switch (FE-19) introduces runtime data.
- `data-pipeline/data/static/examples/shots_sample.csv` stays tracked: five hand-made example rows with made-up shot IDs for the data-contract doc, not an extract of StatsBomb's data.

## Not checked (and why)

- Supabase, auth, RLS, IDOR, CSRF, rate limiting, uploads, payments, webhooks, subscriptions, COPPA, marketing, UGC, app stores: not applicable to a static read-only site with no accounts or forms.
- Backend security review (`/insecure-defaults:audit`, `sentry-security-review`, `owasp-security`): the backend isn't being deployed; run them in its own gate.
- semgrep: not installed (`pip install --user semgrep` to add). gitleaks, osv-scanner, npm audit, and the heuristic scan ran.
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
| HTTP Observatory | MDN API scan of `neutralground.loganravinuthala.dev` and `neutral-ground-one.vercel.app` | A+ (130), 12/12 passed on both |
