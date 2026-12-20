# ERAMARINDO WHITE ORCHID — Trinity HRIS Portal

GitHub Pages frontend for the Trinity Human Resources Information System.

## Platform architecture
- **GitHub Pages** serves the public static portal from this repository.
- **GitHub Actions** bundles the pinned official `@neon/neon-js` package into a local browser asset. GitHub Pages continues serving from `main / (root)`.
- **Neon** provides PostgreSQL, Managed Better Auth, the Data API, and Row-Level Security.
- No Vercel, Supabase, Fish/TinyFish, or separate application-hosting provider is used.

## Neon connection
The browser application uses the Neon Auth and Data API endpoints configured for the `trinity_dev` development database. The database schema is `white_orchid`. Authentication is closed to public sign-up.

## Security model
This public repository contains frontend code only. It must never contain database connection strings with credentials, API keys, JWT signing secrets, SMTP secrets, employee personal data, payroll records, salary amounts, or internal approval/audit records.

The portal:
- Requires a provisioned Neon Auth account before opening internal modules.
- Provides Neon Auth email-verification and password-recovery request flows; reset tokens are redeemed by Neon Auth and never stored by the portal.
- Uses Neon Auth sessions and the Data API's authenticated JWT flow.
- Reads reference tables only; it does not create, update, or delete records.
- Requests only approved columns. Salary midpoints, salary-band multipliers, location multipliers, experience multipliers, and allowance rates are not granted to the authenticated Data API role.
- Keeps payroll, approval, import-batch, audit, and job-evaluation tables outside the portal.

PostgreSQL RLS remains enabled. Column-level GRANTs are an additional restriction, not a replacement for RLS.

## Deployment
GitHub Pages is configured to publish from `main` and the repository root. The `Build Neon browser SDK` workflow bundles the pinned SDK and commits the resulting `assets/js/neon-client.js` and lockfile. No Pages source change is required.

## Operational readiness
- [x] Public White Orchid portal shell.
- [x] GitHub Pages deployment from repository root.
- [x] Neon Auth and Data API origin/CORS configured for the Pages origin.
- [x] RLS on application tables.
- [x] Column-level data permissions to prevent compensation amount exposure.
- [x] Login/session/logout flow implemented in the frontend.
- [x] Email verification and password-reset flows implemented using Neon Auth.
- [x] Read-only reference data panels implemented.
- [ ] Provision the initial authorized HRIS administrator account.
- [ ] Complete sign-in and live query tests with that authorized account.
- [ ] Approve role definitions and separate permissions before payroll or audit modules are developed.

## Important
Until an authorized user is provisioned, sign-in cannot succeed. Public registration is intentionally disabled. Empty job-family, position, and province tables will show as empty until approved data is imported into Neon.

## White Orchid master-data seed (2026-12-21)
- 10 job families, each in `PENDING_VALIDATION`.
- 250 subfamily/discipline streams.
- 5,000 draft role catalogue rows (250 disciplines × 20 career levels).
- All 5,000 roles are `PENDING_JOB_EVALUATION`; job descriptions are `DRAFT`; JES/PFM scores are null; risk tier 0 means not yet assessed.
- 38 province register rows with provisional Z1–Z5 macro-region groupings in `PENDING_VALIDATION`. These are not approved salary differentials; IKN is represented as a separate overlay.
- Portal reads the full 5,000-row catalogue using 500-row Data API range requests, and renders 50 rows per page with client-side search.

The register is a structured planning catalogue, not a statement of 5,000 approved or occupied positions. Complete job descriptions, JES/PFM scoring, risk assessment, geographic cost evidence and formal Human Capital/Finance approvals before any compensation or payroll use.

## Cross-origin session handling
The GitHub Pages origin and Neon Auth service use separate origins. The browser adapter explicitly sends cross-origin credentials with `credentials: 'include'`, while Neon Auth's trusted-origin allowlist and Data API CORS allowlist contain the GitHub Pages origin. If a browser blocks third-party cookies, allow the Neon Auth host in that browser's third-party-cookie exceptions; do not disable account verification or RLS.
