# pinka.finance landing — handoff / status

> Snapshot for picking work back up after a context reset. Last updated: 2026-08-08.

## What this repo is

Marketing **landing page** for **pinka.finance** — a Croatian **onchain group-funding / crowdfunding** platform (donacije, crowdfunding, ulaznice, soft tokenizacija, nekretnine) on the SEPA Instant → Monerium EURe → Gnosis/Safe rail. HR/EN bilingual, Croatian is the source of truth.

**The product is LIVE.** As of the 2026-08 cycle the landing no longer sells a
pre-launch: the primary CTA opens the app, and the waitlist has become a
hands-on **pilot programme** for clubs and associations.

**Two separate properties** (don't confuse them):
- **pinka.finance** → this landing (this repo).
- **pinka.io** → the actual app (source: `/Users/ms/git/pinka-finance/app`), live. Any "open the app" link goes to https://pinka.io. (The app's own `.env` still says `app.pinka.finance`, which does NOT resolve — stale; the real deploy is pinka.io.)

Pinka is a product of **ITalk d.o.o.**, the same entity behind mpt.hr and
airkuna.com. See [`EKOSUSTAV.md`](./EKOSUSTAV.md) for the family map, the
cross-repo consistency rules and the still-open work in the *other* repos.

## Architecture & hosting

- **Next.js 14 static export** (`output: "export"` → `./out`). No server, no Prisma/Postgres.
- **Cloudflare Workers + Static Assets**: `worker/index.js` serves `./out` and handles `POST /api/waitlist` + `/api/newsletter`, writing signups to **D1** (`pinka-landing`, schema in `d1/schema.sql`). Optional Resend email via `fetch`.
- Config: `wrangler.toml` (account **D.O.M.** `7dc7167b7e2e00923bfa7cd697df14e4`, D1 id `3064a3a4-4db1-48e9-a3bb-fb97dfa8a8d2`, route `pinka.finance/*`). Security headers + PNG MIME for `/icon` and `/opengraph-image` live in `public/_headers`.
- **Zone** `pinka.finance` (id `90c381d5f0be2537665fe301fbaaa012`) is in the D.O.M. Cloudflare account.

### Deploy / dev commands

```bash
export CLOUDFLARE_ACCOUNT_ID=7dc7167b7e2e00923bfa7cd697df14e4
npm run dev          # Next dev server (note: /api/* only exist in the Worker)
npm run build        # static export → ./out
npm run cf:deploy    # build + wrangler deploy (uploads ./out, binds D1, attaches route)
npm run cf:d1:init   # apply d1/schema.sql (one-time)
# local full stack incl. /api + local D1:
npx wrangler dev
```

## Done — 2026-08 cycle (ecosystem alignment)

Driven by a systematic audit against `pinka-finance/app`, `domovinatv/mpt-landing`
and `airkuna/airkuna-web`. Findings and the cross-repo follow-ups are in
[`EKOSUSTAV.md`](./EKOSUSTAV.md).

- **Pre-launch → live.** Hero badge, CTA (`pinka.io/dashboard/new`), nav button,
  OG image, layout metadata, FAQ "when do you launch", terms "this is a
  pre-launch page", README badge — all rewritten. No expired quarter dates left.
- **Roadmap restructured** to Shipped / Under way / Next (`live`, `identity`,
  `pilot`, `api`, `beyond`) with a `done` state in `roadmap.tsx`.
- **Waitlist → pilot programme.** Section copy, dialog, submit button, success
  message and the Worker confirmation email now say "we'll set your first
  campaign up with you", not "we'll email you at launch".
- **Two new sections**: `verified.tsx` (`#provjereno` — Certilia eID gate,
  double-verified payments, Gnosisscan, non-custody) and `open-source.tsx`
  (`#otvoreni-kod` — the four MIT repos + white-label/consulting offer). Both
  cover things that already ship in the app but were absent from the landing.
- **Fee SSOT**: new `lib/fees.ts`, ported from `mpt-landing/src/lib/market-fees.ts`
  (Stripe EEA 1.5 % + €0.25; HR bank order €0.25–**0.40**; Patreon 10 % from the
  airKUNA SSOT). The landing had been quoting US card rates (2.9 % + €0.30).
  `transparency.tsx` derives every number across €1 / €2 / €10 / €100.
  Canonical source is the ZEF *Isplativost* analysis — see `docs/EKOSUSTAV.md` §4.1;
  `mpt-landing` still carries the wrong 0.45 and needs the same fix.
- **Regulatory framing** aligned with mpt.hr: non-custodial software provider,
  regulated functions performed by Monerium — in the FAQ, terms and footer.
- **ITalk d.o.o. imprint** in the footer (verbatim from mpt.hr) + a "Product
  family" column linking mpt.hr / airkuna.com / airkuna.org / domovina.ai /
  italk.hr. Privacy policy now names ITalk as the controller instead of "an
  entity will be registered before launch".
- **`built-on.tsx`** extended from 3 to 6 cards: MPT rail, DOMOVINA wallet and
  Certilia eID alongside Monerium/Safe/Gnosis.
- **`TECH_STACK.md` rewritten** — it still described the Vercel/Docker/Prisma
  stack; now documents static export + Worker + D1 + Resend-over-fetch.
- Emoji removed (airKUNA brand rule) from footer, OG image, email and README.
- **Legal research + public page.** `docs/pravni-okvir-primanja-sredstava.md`
  (who may receive donations in Croatia, with NN citations) and the public
  `/tko-smije-primati-donacije` page built from it. Drove P1–P3 in the app repo.
- **`docs/2026-08-08-zamke-i-provjera.md`** — deploy/i18n traps and how to verify
  a change is actually live.

## Done — earlier cycles

- Repositioned all copy from podcast-donations → **general onchain crowdfunding**; Croatian grammar/spelling cleaned, anglicisms reduced. Sections, metadata, OG image, email, privacy/terms, waitlist roles/fields.
- Converted to **static export + Worker/D1**; removed Vercel/Docker/Prisma; README + `.env.example` rewritten.
- Deployed to `pinka.finance` via wrangler; **Cloudflare Access gate removed** (was gating the apex; resolved once the Worker route took over — site is public, HTTP 200).
- **Waitlist email wired**: `RESEND_API_KEY` set as a Worker secret; `pinka.finance` is a **verified Resend domain** (eu-west-1); confirmation mail sends from `hello@pinka.finance`. Verified end-to-end.
- **Waitlist modal**: wider on desktop, two-column landscape layout (single column on mobile); investor "Tip ulaganja" is a 2×2 grid.
- **Fixed site-wide horizontal scroll**: `body { overflow-x: clip }` (sticky-safe) + clipped the hero blobs.
- **Amateur football vertical** added (flagship GTM): `components/sections/football.tsx` (`#nogomet`), strategy brief `docs/pinka-x-nogomet.md`, roadmap pilot reframed to "5 nogometnih klubova", waitlist role "Klub / udruga / kreator", footer "Nogomet" link. Backed by the DOMOVINA dataset (901 clubs, 452 stadiums, 7.163 pitches — `klubovi.domovina.ai` / `gis.domovina.ai`).

## Open loops / what's missing / next steps

- [ ] **`WAITLIST_NOTIFY_EMAIL` not set** — no admin "new signup" ping. Set with `wrangler secret put WAITLIST_NOTIFY_EMAIL` if wanted.
- [ ] **Cross-repo follow-ups** — mpt.hr and airkuna.com/.org still don't link back to pinka.finance, and the app footer has no imprint. Full list in [`EKOSUSTAV.md`](./EKOSUSTAV.md) §3.
- [ ] **`docs/pinka-x-nogomet.md` is a strategy brief from 2026-06-02** — the football numbers (901 clubs etc.) are still accurate, but the GTM framing predates the app going live.
- [ ] **Football GTM follow-through** (product, not landing): club onboarding flow in the app, link `gis.domovina.ai /klub/:slug` → pinka campaign, pilot outreach to the 222 full-contact clubs. See `docs/pinka-x-nogomet.md`.
- [x] **Branch protection**: `main` requires PRs — the 2026-08 cycle used proper PR flow (`feat/*` branch → `gh pr create`), no bypass.
- [ ] **No analytics** by design (mentioned in privacy). Add opt-in + cookie banner before launch if needed.

## Known environment notes

- `wrangler` OAuth token (stepanic.matija@gmail.com) can deploy Workers/Pages/D1 and read zones, but **cannot edit DNS or Cloudflare Access** (no Zero Trust scope). For those: dashboard or a scoped API token.
- The chrome-devtools MCP couldn't attach during this work (browser profile locked by a running Chrome) — visual changes verified at the CSS/build level, not pixel screenshots. Worth a manual visual pass.

## Key files

```
app/page.tsx                     # section composition
components/sections/*.tsx        # hero, problem, how-it-works, podcast, football,
                                 # built-on, verified, transparency, open-source,
                                 # roadmap, team, faq, waitlist-section, footer
components/waitlist/*            # form (zod) + dialog
lib/i18n/messages.ts             # ALL copy — HR is source of truth, EN typed against it
lib/fees.ts                      # SSOT for every fee number quoted in copy
worker/index.js                  # CF Worker: assets + /api/* → D1 + Resend email
d1/schema.sql                    # waitlist_signups + newsletter_signups
wrangler.toml · public/_headers  # deploy config + headers
docs/EKOSUSTAV.md                # product-family map + cross-repo consistency rules
docs/pravni-okvir-primanja-sredstava.md  # who may receive donations in HR, with NN citations
docs/2026-08-08-zamke-i-provjera.md      # deploy/i18n traps + how to verify a change is live
docs/pinka-x-nogomet.md          # football vertical strategy brief
docs/HANDOFF.md                  # this file
```
