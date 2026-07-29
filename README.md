# Jojo's Junk Removal — Website

Next.js 16 + React 19 + TypeScript + Tailwind CSS v4. Multi-step quote builder with photo upload,
instant email (and optional SMS) lead notifications, a lead database, and an AI chatbot
("Jojo's Assistant") powered by the Anthropic Claude API.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Required setup before going live

Copy `.env.local.example` to `.env.local` and fill in:

1. **Email lead notifications (Gmail SMTP App Password)** — required for `jojosjunkco@gmail.com` to
   actually receive quote/contact leads:
   - Turn on 2-Step Verification on the Google account.
   - Visit https://myaccount.google.com/apppasswords, create an app password for "Mail".
   - Set `GMAIL_USER` and `GMAIL_APP_PASSWORD` in `.env.local`.
   - Without this, leads still save to the local database, but no email fires (a warning is logged
     to the server console instead).

2. **AI chatbot (Anthropic API key)** — required for "Jojo's Assistant" to actually respond:
   - Get a key at https://console.anthropic.com/settings/keys.
   - Set `ANTHROPIC_API_KEY` in `.env.local`.
   - Without this, the widget shows a graceful fallback message pointing customers to call/text.

3. **SMS lead notifications (optional, Twilio)** — the integration is fully built; it's just
   inactive until you provide credentials:
   - Sign up at https://www.twilio.com, buy a phone number.
   - Set `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_FROM_NUMBER`, `LEAD_NOTIFY_PHONE`.
   - Leave blank to skip — email notifications still fire on every lead.

## Where leads go

Every quote/contact submission is saved to a local SQLite database at `data/leads.db` (via Node's
built-in `node:sqlite`), then triggers `notifyNewLead()` in `src/lib/notifyLead.ts`, which sends the
email (and SMS if configured). Uploaded customer photos are stored outside `public/` at
`uploads/<leadId>/` and served through a token-gated route
(`/api/photos/[leadId]?token=...`) — the link included in notification emails/texts.

Both `data/` and `uploads/` are gitignored and contain real customer PII — do not commit them.

### Moving to a hosted database later

If you deploy to a serverless platform (e.g. Vercel) instead of a persistent server/VPS, the local
SQLite file won't survive between requests. All lead reads/writes go through
`src/lib/db/leads.ts` and `src/lib/db/client.ts` — swap `getDb()` for a hosted database client
(e.g. Turso/libSQL) there without touching any route or component code.

## Replacing placeholder imagery

There are no stock photos in this build — the hero, service cards, before/after gallery, and team
section use custom illustrations/gradient placeholders instead of fabricated stock photography.
Swap in real photos of the crew, the GMC Savana 2500, and job-site before/afters:

- `src/components/illustrations/JunkVanIllustration.tsx` — hero graphic.
- `src/components/AboutTeam.tsx` — 4 "photo coming soon" tiles.
- `src/components/BeforeAfterSlider.tsx` — before/after panels per category.
- `src/components/ReviewsSection.tsx` — replace `[REAL CUSTOMER REVIEW]` placeholders once you have
  real reviews. Never fabricate reviews, employee names, or credentials.

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm run lint` — ESLint
