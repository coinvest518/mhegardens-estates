# MHE Gardens — mhegardens.xyz

Hosted on Vercel project `mhe-estates-investing`. Pushes to `main` deploy to production.

Land and home buying site for Upstate New York: ways to buy (mortgage, first-time buyer and down payment matching programs, county tax auctions, land bank, fix and flip), help for sellers and investors, credit help, guides, and a free-consultation form.

## Run locally

```bash
npm install
npm run dev
```

## Settings

- `lib/site.ts` — business name, contact email, agent details, and the booking / affiliate links (placeholders are `null` until added).
- `lib/auctions.ts` — auction list. Closed auctions hide themselves (the Auctions page rebuilds daily).
- `lib/education.ts` — guides and the bundle link.
- `lib/nav.ts` — the header tabs (also used for the footer columns).
- `lib/legal.ts` — Terms, Privacy, Disclaimers and Affiliate Disclosure, shown at `/legal/[slug]`. Have a New York attorney review before relying on them.
- `lib/sources.ts` — the auction and land bank sites members see.

## Environment variables (Vercel)

| Name | What it's for |
| --- | --- |
| `RESEND_API_KEY`, `LEAD_TO_EMAIL`, `LEAD_FROM_EMAIL` | Consultation form emails |
| `NEXT_PUBLIC_FIREBASE_API_KEY`, `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`, `NEXT_PUBLIC_FIREBASE_PROJECT_ID`, `NEXT_PUBLIC_FIREBASE_APP_ID` | User sign-in (Firebase Auth). If these are missing, the sign-in button is hidden. |
| `FIREBASE_SERVICE_ACCOUNT_JSON` | Server only. The whole Firebase service account key JSON (Firebase console → Project settings → Service accounts → Generate new private key). When set, each new qualifier lead gets a site account (no password) and a set-password link in their confirmation email. When missing, this step is skipped. |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | Server only. Saves leads and chat questions. |
| `CRON_SECRET` | Server only. Lets the daily Vercel cron `/api/cron/sync-members` copy every Firebase account into the Supabase `members` table (sign-ins on the site are saved there right away). |
| `NVIDIA_API_KEY`, `MISTRAL_API_KEY` | The Ask AI chat. Optional `NVIDIA_CHAT_MODEL` / `MISTRAL_CHAT_MODEL` put a model first. |
