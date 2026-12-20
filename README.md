# Jeet Patel — Portfolio

Personal portfolio website for **Jeet Patel**, AI / Agentic Systems Engineer.

**Live site:** https://jeet-patel-portfolio-seven.vercel.app

## Features

- Single-page portfolio with hero, case studies, recruiter drawer, and contact form
- Smooth scroll progress, contour and liquid-sheen visual effects
- Downloadable resume served at `/Jeet_Patel_Resume.pdf`
- Dynamic Open Graph image and SEO metadata
- Contact form backed by a serverless `/api/contact` route that delivers messages by email through [Resend](https://resend.com), with validation, a honeypot field, and per-IP rate limiting

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- Resend API for contact email delivery
- Deployed on [Vercel](https://vercel.com/) with automatic deployments from `main`

## Project structure

```
src/app/            Pages, layout, metadata, OG image, and /api/contact route
src/components/     UI components (Hero, CaseStudies, Contact, RecruiterDrawer, ...)
src/lib/            Content, contact validation, and data helpers
public/             Resume PDF and portrait images
migrations/         Optional SQL schema for local database storage
```

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Environment variables

Set these in Vercel (Project → Settings → Environment Variables) or in a local `.env.local` file. Never commit secret values.

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes (for email delivery) | Resend API key used by `/api/contact` to send messages |
| `CONTACT_TO_EMAIL` | Optional | Inbox that receives contact messages (defaults to the site owner's Gmail) |
| `CONTACT_FROM_EMAIL` | Optional | Sender shown on contact emails (defaults to `Jeet Patel Portfolio <onboarding@resend.dev>`) |
| `NEXT_PUBLIC_SITE_URL` | Optional | Canonical site URL for metadata (defaults to the live Vercel URL) |

## Checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Contact

- Portfolio: https://jeet-patel-portfolio-seven.vercel.app
