# Max Facility Website

Marketing site for Max Facility — focused on ice rink operations (consulting,
maintenance, and the RinkReports management platform).

Built with **Next.js 16** (App Router), **React 18**, **TypeScript**, and
**Tailwind CSS**.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run build    # production build
npm run start    # serve the production build
npm run lint     # eslint
```

## Project structure

```
src/
  app/                     App Router pages
    page.tsx               Home
    ice-rink/              Ice rink solutions + RinkReports platform
    about/                 About
    pricing/               Pricing
    contact/               Contact form (client component)
    services/              Ice maintenance + consulting detail
    privacy/  terms/       Legal
    api/contact/route.ts   Contact form submission handler
    layout.tsx             Root layout (Header + Footer)
    globals.css            Tailwind layers + component utilities
  components/              Header, Footer
  lib/                     utils
tailwind.config.ts         Brand palette (navy / green / grey)
```

## Deployment (Vercel)

The recommended setup is Vercel's **Git integration**, which auto-deploys on
every push and creates a preview URL for each branch/PR.

1. Go to [vercel.com/new](https://vercel.com/new) → **Import Git Repository** →
   select this repo. If GitHub isn't linked yet, install the Vercel GitHub app
   and grant it access to the repo.
2. **Framework Preset:** Next.js (auto-detected). Leave build/output settings at
   their defaults.
3. **Production Branch** (Settings → Git): choose the branch you want to serve as
   production. Pushes to any other branch produce preview deployments.
4. Deploy.

No environment variables are required for the site to build and run — see below
for the optional integrations.

## Environment variables

Copy `.env.example` to `.env.local` for local development, and add the same keys
in **Vercel → Settings → Environment Variables** for deployed environments.

| Variable | Purpose | Required |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL (stores contact-form leads) | Optional |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key | Optional |
| `RESEND_API_KEY` | Resend API key (email notifications on new leads) | Required for lead emails |
| `CONTACT_EMAIL` | Destination address for lead notifications | Required for lead emails |
| `CONTACT_FROM_EMAIL` | Sender for lead notifications (default `Max Facility <noreply@send.maxfacility.com>`) | Optional |

## Contact form

`src/app/contact/page.tsx` POSTs to `src/app/api/contact/route.ts`, which
validates the payload, emails each submission via Resend when `RESEND_API_KEY`
and `CONTACT_EMAIL` are set, and always logs it to the server logs. If Resend is
configured but the send fails, the route returns an error so the visitor sees it
instead of the lead being silently lost. The Supabase `leads` insert remains
commented out scaffolding.

Resend only sends from a verified domain. `send.maxfacility.com` is verified
(plain `maxfacility.com` is not), so the default sender is
`noreply@send.maxfacility.com`.

## Demo requests

`/request-demo` (`src/components/DemoForm.tsx`) posts to the same route with
`serviceInterest: "demo"` and a `source` taken from `?from=` (RinkReports.com
links with `?from=rinkreports`). After it is sent, the visitor picks a time on
the embedded HubSpot scheduling page (`src/lib/demo.ts`). HubSpot is connected
to the kelly@maxfacility.com Google Calendar, so a booking creates the calendar
event, the Google Meet link and the HubSpot contact. A demo request whose email
fails still shows the calendar, because the booking captures the visitor.
