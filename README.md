# axiom_website

Marketing site for Axiom ERP — a Vite + React static SPA with a serverless contact form that creates Leads in ERPNext.

## Local development

```bash
pnpm install
cp .env.example .env
pnpm run dev
```

## Environment variables

Copy `.env.example` to `.env` and set your ERPNext API credentials. These are **server-side only** — never prefix them with `VITE_`. Restart the dev server after changing `.env`.

| Variable | Description |
| --- | --- |
| `ERPNEXT_BASE_URL` | Your ERPNext site URL (e.g. `https://erp.example.com`) |
| `ERPNEXT_API_KEY` | API key from the ERPNext user profile |
| `ERPNEXT_API_SECRET` | API secret shown once when keys are generated |
| `ERPNEXT_LEAD_SOURCE` | Optional Lead source value (defaults to `Website`) |
| `ERPNEXT_COMPANY` | ERPNext company name (required for Opportunities) |
| `ERPNEXT_OPPORTUNITY_TYPE` | Optional Opportunity Type in ERPNext |

### ERPNext setup

1. In ERPNext, open the **User** that will own website leads (e.g. a dedicated API user).
2. Go to **Settings → API Access → Generate Keys**.
3. Copy the **API Key** and **API Secret** into your `.env`.
4. Ensure that user has permission to create **Lead** and **Opportunity** documents.
5. Set `ERPNEXT_COMPANY` to your ERPNext company name (e.g. `Holdco`).
6. Optionally create a **Lead Source** named `Website` (or set `ERPNEXT_LEAD_SOURCE` to match your source).

### Contact form flow

- **First submission (new email):** creates a **Lead** and an **Opportunity** linked to that Lead, then adds the message as a **Comment** on the Lead.
- **Repeat submission (same email):** finds the existing Lead and creates only a new **Opportunity** linked to it (avoids the duplicate email error).

## Build

```bash
pnpm run build
pnpm run preview
```

Production output is written to `dist/`.

## Deploy to Vercel

This project is configured for [Vercel](https://vercel.com) with:

- `vercel.json` SPA rewrites (excluding `/api/*`)
- `api/contact.ts` serverless function that posts to ERPNext

1. Push the repo to GitHub.
2. Import the project in Vercel (framework preset: **Vite**).
3. Add `ERPNEXT_BASE_URL`, `ERPNEXT_API_KEY`, and `ERPNEXT_API_SECRET` in **Project Settings → Environment Variables**.
4. Deploy — Vercel runs `pnpm run build`, serves `dist/`, and runs `/api/contact` as a serverless function.

### Routes

| Page | URL |
| --- | --- |
| Home | `/` |
| Solutions | `/solutions` |
| Services | `/services` |
| Business Sectors | `/sectors` |
| Pricing | `/pricing` |
| Resources | `/resources` |
| Contact | `/contact` |

Direct links and browser refresh work on all routes thanks to SPA rewrites.

## Original design

Figma source: https://www.figma.com/design/ABRuoSsWIj2mY0mAuYSXmA/Axiom-ERP-Website
