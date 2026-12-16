# OrgAtlas — Role Explorer

[![Live Website](https://img.shields.io/badge/Live%20Website-Open%20OrgAtlas-brightgreen?style=for-the-badge)](https://orgatlas-role-explorer.vercel.app)

**Live website:** https://orgatlas-role-explorer.vercel.app

OrgAtlas is a searchable guide to common company roles. It explains reporting relationships, decision rights, responsibilities, contributions, indicative pay, skills, tools, and related titles across software and hardware organisations.

The application data contains 24 role profiles with 13 fields per profile. Pay ranges are rough 2026 India estimates, not verified compensation benchmarks or an offer of employment. They vary by company, city, sector, seniority, and experience.

## Features

- Search roles by title, group, responsibility, skills, or tools.
- Open a role profile to view its details.
- Optional browser speech synthesis, when supported by the device.
- Read-only JSON endpoints for the role dataset and service health.
- Responsive layout and keyboard-accessible controls.

## Project layout

```text
orgatlas-role-explorer/
├── .github/workflows/ci.yml
├── docs/SECURITY.md
├── src/
│   ├── api/health.js
│   ├── api/roles.js
│   ├── data/roles.json
│   ├── app.js
│   ├── dev-server.js
│   ├── index.html
│   ├── package.json
│   ├── security-check.js
│   ├── style.css
│   ├── test.js
│   └── vercel.json
├── .gitattributes
├── .gitignore
└── README.md
```

## Requirements

- Node.js 22 or newer
- npm (bundled with Node.js)

The deployed application has no runtime npm dependencies. The API uses Node.js built-ins and a local JSON data file. The Vercel build copies the static frontend into `src/public/`; API handlers remain in `src/api/`.

## Run locally

```bash
cd src
npm run dev
```

Open `http://127.0.0.1:4173`.

## Verify

Run from `src/`:

```bash
npm ci
npm test
npm run build
npm run security-check
npm audit --audit-level=high
```

The project intentionally has no runtime dependencies. Security checks reduce risk but do not prove that an application is vulnerability-free.

## API

| Method | Path | Purpose |
|---|---|---|
| GET | `/api/roles` | Returns the role profiles as JSON |
| HEAD | `/api/roles` | Returns headers only |
| GET | `/api/health` | Returns a minimal health response |
| HEAD | `/api/health` | Returns headers only |

Write methods are rejected by the read-only endpoints.

## Live deployment

Production website: **[https://orgatlas-role-explorer.vercel.app](https://orgatlas-role-explorer.vercel.app)**

The production deployment is hosted on Vercel and serves the application from the `main` branch source.

## Deploy on Vercel

The Vercel project root should be set to `src/`. The build command is `npm run build` and the output directory is `public`. Connect the GitHub repository `DARSHAN13302/orgatlas-role-explorer` and deploy the `main` branch. Vercel can then build and deploy subsequent pushes automatically. Keep any future secrets in Vercel Environment Variables; never commit `.env` files or tokens.

## Security notes

- API data is rendered with DOM text APIs rather than HTML-string insertion.
- Content Security Policy, anti-framing, MIME-sniffing, referrer, and permissions headers are configured in `src/vercel.json`.
- The API is read-only and validates request methods.
- Environment files, private keys, generated output, and local Vercel configuration are excluded by `.gitignore`.
- Keep dependencies minimal and review CI and deployment results after changes.

No `LICENSE` file is included. A public repository without a license does not grant general permission to reuse its code; add a license only after choosing the intended terms.

## Source provenance

This repository snapshot was reconstructed from the source files and live role-data API available in the existing OrgAtlas Vercel production deployment on 15 December 2026. It preserves the role data served by that deployment and hardens client-side rendering and API method handling. It has not been read directly from the Windows folder `D:\Downloads\GATE_2027\orgatlas-role-explorer`; reconcile any local-only changes before treating this as a byte-for-byte mirror of that folder.
