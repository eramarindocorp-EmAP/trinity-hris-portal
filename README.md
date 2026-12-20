# ERAMARINDO WHITE ORCHID — Trinity HRIS Portal

Public-facing frontend shell for the Trinity Human Resources Information System.

## Architecture
- **GitHub Pages:** static frontend only (this repository).
- **Private source and governance:** `eramarindocorp-EmAP/trinity-hris-command-center`.
- **Neon:** PostgreSQL, Neon Auth, Data API, and row-level security.
- **No third-party hosting, Fish/TinyFish, Vercel, or Supabase.**

## Security boundaries
This repository is public by design and must contain frontend code only. Never commit database connection strings, API keys, JWT secrets, OAuth client secrets, passwords, employee personal data, payroll records, confidential salary tables, or internal approvals.

Neon remains the authority for authentication, authorization, and data access. The portal currently displays a static demonstration dashboard; it does **not** yet retrieve live Neon data or complete sign-in. Sample metrics are illustrative and are not actual employee records or approved positions.

## Current status
- [x] Responsive White Orchid portal shell.
- [x] Public-safe demonstration interface and access notice.
- [ ] Enable GitHub Pages from Settings → Pages → Deploy from a branch → `main` → `/ (root)`.
- [ ] Add the resulting Pages origin to Neon Auth trusted origins and Neon Data API CORS allowlist.
- [ ] Connect Neon Auth client using public, non-secret configuration only.
- [ ] Connect approved read-only reference data through Neon Data API and verify RLS.
- [ ] Complete privileged operations separately; never expose privileged access in browser code.

## Local preview
Open `index.html` in a modern browser.

## Release gate
Do not enable production workflows until security review, authorized-user provisioning, RLS tests, and data classification approval are complete.
