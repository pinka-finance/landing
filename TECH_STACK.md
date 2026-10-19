# Landing Page Tech Stack — Replication Blueprint

Izolirani tehnički blueprint korišten za `pinka.finance` landing. Cilj: replicirati identičan stack za drugi projekt sa zasebnim contentom. Sve odluke i konfiguracije su provjerene u kodu — kopiraj strukturu, zamijeni copy/branding.

---

## 1. Core stack (verzije fiksne)

| Sloj | Tehnologija | Verzija |
|------|-------------|---------|
| Framework | Next.js (App Router) | `^14.2.35` |
| Jezik | TypeScript (strict, `noUncheckedIndexedAccess`) | `^5.6.3` |
| Runtime | Node.js | `>=20` (vidi `.nvmrc`) |
| UI runtime | React + ReactDOM | `^18.3.1` |
| Styling | Tailwind CSS | `^3.4.14` |
| Tailwind plugin | `tailwindcss-animate` | `^1.0.7` |
| Animations | Framer Motion | `^11.11.10` |
| Icons | `lucide-react` | `^0.460.0` |
| Primitives (a11y) | Radix UI (`accordion`, `checkbox`, `dialog`, `label`, `radio-group`, `select`, `slot`) | `^1.x / ^2.x` |
| Variant API | `class-variance-authority` + `clsx` + `tailwind-merge` | `^0.7 / ^2.1 / ^2.5` |
| Forms | `react-hook-form` + `@hookform/resolvers` | `^7.53 / ^3.9` |
| Validation | `zod` (klijent) + ručna validacija u Workeru | `^3.23` |
| i18n | vlastiti klijentski katalog (`lib/i18n`), HR izvor istine | — |
| Hosting | Cloudflare Workers + Static Assets | `wrangler ^4.96` |
| DB | Cloudflare **D1** (SQLite) | binding `DB` |
| Transactional email | Resend preko `fetch` iz Workera | REST API |
| Build/lint | `eslint`, `eslint-config-next` | `^8.57 / ^14.2` |

> **Nema Prisme, Postgresa, Vercela ni Dockera.** Landing je čisti statički export;
> jedini runtime je Worker. Ranije verzije ovog dokumenta opisivale su
> Vercel/Docker/Prisma stack — to više ne vrijedi.

NPM scripts (`package.json`):
```json
{
  "dev": "next dev",
  "build": "next build",
  "start": "npx serve out",
  "lint": "next lint",
  "typecheck": "tsc --noEmit",
  "cf:d1:init": "wrangler d1 execute pinka-landing --remote --file=./d1/schema.sql",
  "cf:deploy": "npm run build && wrangler deploy"
}
```

---

## 2. Project layout

```
app/
  privacy/page.tsx
  terms/page.tsx
  globals.css                 # @tailwind + custom @layer base & components
  layout.tsx                  # fonts, Metadata, Viewport, JSON-LD, MotionProvider
  page.tsx                    # composes sections
  icon.tsx                    # dynamic favicon (next/og style)
  opengraph-image.tsx         # runtime="edge", ImageResponse — 1200×630 PNG
  robots.ts                   # MetadataRoute.Robots
  sitemap.ts                  # MetadataRoute.Sitemap

components/
  sections/                   # 1 file per landing section
    navigation.tsx hero.tsx problem.tsx how-it-works.tsx
    podcast.tsx football.tsx           # vertical examples
    built-on.tsx verified.tsx          # infrastructure + eID/on-chain trust
    transparency.tsx open-source.tsx   # fee model + MIT/white-label
    roadmap.tsx team.tsx faq.tsx waitlist-section.tsx footer.tsx
  waitlist/
    waitlist-form.tsx         # react-hook-form + zodResolver, discriminated union by role
    waitlist-dialog.tsx       # Radix Dialog wrapper
  ui/                         # shadcn-style primitives over Radix
    accordion.tsx button.tsx checkbox.tsx dialog.tsx
    input.tsx label.tsx radio-group.tsx select.tsx textarea.tsx
  logo.tsx
  language-switcher.tsx       # HR/EN toggle
  seo-sync.tsx                # rewrites title/description/OG + hreflang per locale
  motion-provider.tsx         # <MotionConfig reducedMotion="user">
  section-reveal.tsx          # scroll-reveal wrapper around motion.div
  phone-mockup.tsx            # animated hero device

lib/
  i18n/index.tsx              # I18nProvider / useI18n / t() / <Rich> + CLDR plurals
  i18n/messages.ts            # HR = source of truth, EN typed against it
  fees.ts                     # SSOT for every fee number quoted in copy
  waitlist-schema.ts          # zod discriminatedUnion(role), make*Schema(t) factories
  utils.ts                    # cn() = twMerge(clsx(...))

worker/
  index.js                    # serves out/ + POST /api/waitlist, /api/newsletter → D1

d1/
  schema.sql                  # waitlist_signups + newsletter_signups

wrangler.toml                 # assets binding, route, D1 binding, observability
public/_headers               # security headers + PNG MIME for /icon, /opengraph-image
next.config.mjs               # output: "export", optimizePackageImports
tailwind.config.ts            # full design tokens (boje, fontovi, shadows, animacije)
postcss.config.mjs            # tailwindcss + autoprefixer
tsconfig.json                 # strict + bundler resolution + "@/*" alias
.env.example                  # samo NEXT_PUBLIC_SITE_URL — tajne su Worker secrets
.nvmrc                        # 20
```

---

## 3. Next.js konfiguracija (`next.config.mjs`)

```js
const nextConfig = {
  output: "export",                 // → ./out, served by Workers Static Assets
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true },    // no Image Optimization server in a static export
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
};
```

**Security headeri NE idu u `next.config.mjs`** — `headers()` se ne primjenjuje na
statički export. Žive u `public/_headers` (kopira se u `out/`, Workers Static Assets
ga čita):

```
/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  X-DNS-Prefetch-Control: on
  Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
  Permissions-Policy: camera=(), microphone=(), geolocation=(), browsing-topics=()

# Next metadata images export to extensionless paths — set MIME explicitly.
/icon
  Content-Type: image/png
/opengraph-image
  Content-Type: image/png
```

`tsconfig.json` ključne opcije:
- `"strict": true`, `"noUncheckedIndexedAccess": true`
- `"moduleResolution": "bundler"`, `"module": "esnext"`, `"target": "ES2022"`
- alias `"@/*": ["./*"]`

---

## 4. Tailwind design system (`tailwind.config.ts`)

Pattern: **proširi default theme custom tokenima**, ne mijenjaj defaulte.

- `darkMode: ["class"]` (light-only u praksi, ali pripremljeno)
- `content`: samo `./app/**/*.{ts,tsx}` i `./components/**/*.{ts,tsx}`
- Container centrirani, responsive padding (1.25rem → 4rem), max `2xl: 1280px`
- Extended opacities (3/4/6/8/12/15/18/85) za fino podešavanje borders/backgrounds
- Custom palete: `cream / sand / sandDeep / ink / inkSoft / inkMuted`, brand `coral` (10 nijansi), `teal` (10 nijansi), `forest`, `rust`, `border` (rgba), `ring`
- **Fluid typography**: `display-xl/lg/md` koriste `clamp()` umjesto media queriesa
- Custom fontovi mapirani na CSS varijable: `var(--font-sans)`, `var(--font-display)`
- `maxWidth: { content: "1200px", hero: "1280px" }`
- Radii `lg:16 md:12 sm:8`
- Custom shadows: `soft / lift / coral` (brand-glow)
- Keyframes: `accordion-down/up` (vezano za Radix CSS var `--radix-accordion-content-height`), `fade-in`
- Plugin: `tailwindcss-animate`

Globalni CSS (`app/globals.css`) dodaje:
- `@layer base`: font-smoothing, `text-rendering: optimizeLegibility`, `scroll-behavior: smooth`, `prefers-reduced-motion` override, `::selection` boja, default heading/paragraph stilovi, `.form-error`
- `@layer components`: `.container-content`, `.container-hero`, `.section-padding`, `.eyebrow`, `.card-base`, `.gradient-text`, `.grain` (SVG-noise overlay inline), `.focus-ring`

---

## 5. Fontovi & SEO (`app/layout.tsx`)

```tsx
import { Inter, Fraunces } from "next/font/google";
const inter = Inter({ subsets: ["latin","latin-ext"], variable: "--font-sans", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin","latin-ext"], variable: "--font-display",
                            display: "swap", axes: ["opsz","SOFT"] });
```
Klase `${inter.variable} ${fraunces.variable}` idu na `<html>`.

**Metadata API** — sve preko Next.js `Metadata` i `Viewport` exporta:
- `metadataBase` iz `NEXT_PUBLIC_SITE_URL`
- `title` template (`"%s · brand"`)
- `keywords`, `authors`, `creator`
- `openGraph` s referencom na `/opengraph-image` (1200×630)
- `twitter` `summary_large_image`
- `robots.googleBot.max-image-preview: "large"`
- `icons.icon: "/icon"` (dinamični kroz `app/icon.tsx`)
- `alternates.canonical`

**Viewport**: locked `maximumScale=1, userScalable=false` (svjesni a11y trade-off; iOS ignorira), `themeColor: "#FBF8F3"`, `colorScheme: "light"`.

**Skip-link** za keyboard navigaciju kao prvi child `<body>`.

**JSON-LD `Organization`** ubačen kroz `<script type="application/ld+json">` u root layoutu.

**Dynamic OG image** (`app/opengraph-image.tsx`) — `runtime = "edge"`, koristi `ImageResponse` iz `next/og`, čisti CSS-in-style, gradijent + circle blobs + brand wordmark + headline.

**`robots.ts` i `sitemap.ts`** koriste `MetadataRoute` tipove (file-based routing).

---

## 6. Motion sustav

```tsx
// components/motion-provider.tsx
<MotionConfig reducedMotion="user">{children}</MotionConfig>
```
Globalno poštuje `prefers-reduced-motion` — nema potrebe za `useReducedMotion` po komponenti.

```tsx
// components/section-reveal.tsx — reusable scroll-reveal wrapper
<motion.div
  initial={{ opacity: 0, y: 18 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
  viewport={{ once: true, margin: "-80px 0px -40px 0px" }}
/>
```
Renderira isti `motion.div` na serveru i klijentu (bez hydration mismatcha).

---

## 7. UI primitive pattern (shadcn-style)

Svaki UI primitive je tanki wrapper preko Radix + `cva` za varijante + `cn()` za merge.

```tsx
// components/ui/button.tsx
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full ...",
  {
    variants: {
      variant: { primary: "...", secondary: "...", outline: "...", ghost: "...", link: "..." },
      size:    { default: "h-12 px-6", sm: "h-10 px-4 text-sm", lg: "h-14 px-8 text-lg", icon: "h-11 w-11" },
    },
    defaultVariants: { variant: "primary", size: "default" },
  }
);
// asChild via Radix Slot
```

`lib/utils.ts`:
```ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }
```

---

## 8. Forms (React Hook Form + Zod)

**Shared schema** (`lib/waitlist-schema.ts`) — koristi se i na klijentu (validacija prije submita) i na serveru (re-parse u API ruti):
```ts
export const waitlistSchema = z.discriminatedUnion("role", [
  donorSchema, creatorSchema, investorSchema, mediaSchema,
]);
```

Poruke o greškama su lokalizirane preko `make*Schema(t)` factoryja — schema se
gradi iz `t()` funkcije, pa validacija govori jezikom koji je korisnik odabrao.

Klijent (`components/waitlist/waitlist-form.tsx`):
```ts
const form = useForm<WaitlistInput>({ resolver: zodResolver(makeWaitlistSchema(t)), ... });
```

Server (`worker/index.js`, `POST /api/waitlist`) — ručna validacija, bez zoda:
- provjera oblika e-maila, dozvoljenog `role`, duljina polja → 400 s porukom
- `INSERT ... ON CONFLICT(email) DO UPDATE` u D1 (idempotentno na re-submit)
- IP hashing: `sha256(x-forwarded-for[0] ?? CF-Connecting-IP).slice(0, 32)` — pohrani hash, ne raw IP
- UA cap na 1000 chars
- Confirmation email best-effort (try/catch — ne ruši request ako Resend padne)
- Optional admin notify preko `WAITLIST_NOTIFY_EMAIL`

---

## 9. Database (Cloudflare D1)

D1 je SQLite; nema ORM-a i nema migration alata — schema je jedan `.sql` fajl
koji se primjenjuje jednom:

```sql
CREATE TABLE IF NOT EXISTS waitlist_signups (
  email       TEXT PRIMARY KEY,
  name        TEXT,
  role        TEXT NOT NULL,
  source      TEXT,
  details     TEXT,            -- JSON blob of role-specific fields
  ip_hash     TEXT,
  user_agent  TEXT,
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at  TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS newsletter_signups (
  email TEXT PRIMARY KEY, ip_hash TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
```

```bash
npm run cf:d1:init   # wrangler d1 execute pinka-landing --remote --file=./d1/schema.sql
```

Strategija je ista kao prije: **lagana auditing polja** (`ip_hash` = sha-256, ne
sirovi IP; `user_agent`, `source`, `created_at`) + role-specific polja spremljena
kao JSON u `details`, umjesto širokog nullable modela. `email` je PK →
`ON CONFLICT ... DO UPDATE` daje idempotentnu prijavu.

---

## 10. Worker (`worker/index.js`)

Jedan fajl, bez frameworka. Odgovornosti:

1. `POST /api/waitlist` i `POST /api/newsletter` → validacija → `env.DB.prepare(...)`
2. sve ostalo → `env.ASSETS.fetch(request)` (statički export)

Validacija je **ručno napisana u Workeru** — zod živi samo na klijentu. To je
namjerno: Worker bundle ostaje sitan, a klijentska i serverska pravila se
dokumentiraju jedna uz drugu (`lib/waitlist-schema.ts` ↔ `worker/index.js`).
Ako mijenjaš polja, mijenjaš oba mjesta.

---

## 11. Transactional email (Resend preko fetch)

Nema `resend` npm paketa — Worker zove REST API direktno:

```js
await fetch("https://api.resend.com/emails", {
  method: "POST",
  headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, "content-type": "application/json" },
  body: JSON.stringify({ from: env.RESEND_FROM ?? "pinka <hello@pinka.finance>", to, subject, html }),
});
```

Ako `RESEND_API_KEY` nije postavljen, slanje se preskače — prijava svejedno
uspije. HTML template je inline-styled string; `escapeHtml` helper za svaki
user-supplied input. Domena mora biti verificirana u Resendu.

---

## 12. Deploy — Cloudflare Workers + Static Assets

`wrangler.toml`:
```toml
name = "pinka-finance-landing"
main = "worker/index.js"
compatibility_date = "2025-05-01"
account_id = "<cloudflare account id>"

assets = { directory = "./out", binding = "ASSETS", not_found_handling = "404-page" }

routes = [ { pattern = "example.tld/*", zone_name = "example.tld" } ]

[[d1_databases]]
binding = "DB"
database_name = "<db name>"
database_id = "<db id>"

[observability]
enabled = true
```

```bash
export CLOUDFLARE_ACCOUNT_ID=<account id>
npm run cf:deploy     # next build → out/ → wrangler deploy
npx wrangler dev      # local full stack: assets + /api/* + local D1
```

Napomena: match na `assets` posluži platforma bez pokretanja Workera, pa Worker
troši invokacije samo na `/api/*`. Ako je domena bila iza Cloudflare Accessa,
dodavanje rute na Worker preuzme serviranje apexa.

---

## 13. Env vars

Build-time postoji **samo jedna** varijabla; sve tajne su Worker secrets.

```env
# .env.example — build time
NEXT_PUBLIC_SITE_URL="https://your-domain.tld"
```

```bash
# runtime — Worker secrets
wrangler secret put RESEND_API_KEY         # optional — enables confirmation emails
wrangler secret put WAITLIST_NOTIFY_EMAIL  # optional — admin signup notifications
# RESEND_FROM ide pod [vars] u wrangler.toml
```

---

## 14. A11y & UX defaults

- Skip-link kao prvi `<body>` child
- `<html lang="hr">` (ili koji god jezik) — postavi eksplicitno
- `focus-visible:ring-2 ring-ring ring-offset-2` standardno na interaktivnima
- `prefers-reduced-motion` poštovan globalno (CSS + Framer)
- Radix primitives daju keyboard nav + ARIA out-of-the-box
- Form errors: `.form-error` klasa, `aria-invalid` preko `react-hook-form` state-a
- `::selection` brand-color (subtle)

---

## 15. Replication checklist — što mijenjaš kad kreiraš novi projekt

1. **`package.json`**: `name`, `description`
2. **`README.md`**, **`LICENSE`**, **`SECURITY.md`**, **`CONTRIBUTING.md`**, **`CODE_OF_CONDUCT.md`**
3. **Brand palette** u `tailwind.config.ts` — zamijeni `coral`, `teal`, `forest`, `rust` i neutralne `cream/sand/ink*` svojima
4. **Fontovi** u `app/layout.tsx` — `Inter` + `Fraunces` (sans + display serif) ili tvoj izbor (drži `var(--font-sans)` / `var(--font-display)` API)
5. **Metadata** u `app/layout.tsx` — `title`, `description`, `keywords`, `locale`, JSON-LD `Organization`
6. **OG image** u `app/opengraph-image.tsx` — copy, gradient stops, brand wordmark
7. **Sections** u `components/sections/*.tsx` — copy & layout per sekcija; struktura ostaje (`Hero`, `Problem`, `HowItWorks`, `BuiltOn`, `Verified`, `Transparency`, `OpenSource`, `Roadmap`, `Team`, `FAQ`, `WaitlistSection`, `Footer`) ili svoj set
8. **Copy** u `lib/i18n/messages.ts` — HR je izvor istine, EN je tipiziran protiv njega (`Messages = typeof hr`), pa build pukne ako ključ fali u jednom jeziku
9. **Brojke o naknadama** u `lib/fees.ts` — jedan SSOT; nikad ne hard-kodiraj stopu u copy
10. **D1 schema** u `d1/schema.sql` — preimenuj tablice, prilagodi polja
11. **Zod schema** u `lib/waitlist-schema.ts` **i** ručnu validaciju u `worker/index.js` — mijenjaj oba
12. **Email template** u `worker/index.js` — copy, boje, potpis, impresum
13. **`wrangler.toml`** — `name`, `account_id`, `routes`, D1 `database_name`/`database_id`
14. **Worker secrets** — `wrangler secret put RESEND_API_KEY` (+ verificiraj domenu u Resendu)
15. **`.env.example`** — samo `NEXT_PUBLIC_SITE_URL`

Ne mijenjaš: `next.config.mjs`, `tsconfig.json`, `postcss.config.mjs`, `lib/utils.ts`, `lib/i18n/index.tsx`, `components/motion-provider.tsx`, `components/section-reveal.tsx`, `components/ui/*` primitives.

---

## 16. Bootstrap commands za novi projekt

```bash
# 1. Novi repo kao starting point
git clone <new-repo> && cd <new-repo>

# 2. Kopiraj configs/structure iz pinka-finance/landing
cp -r ../pinka-finance/landing/{app,components,lib,worker,d1,public} .
cp ../pinka-finance/landing/{next.config.mjs,wrangler.toml} .
cp ../pinka-finance/landing/{tailwind.config.ts,tsconfig.json,postcss.config.mjs} .
cp ../pinka-finance/landing/{package.json,.env.example,.gitignore,.nvmrc} .

# 3. Reset npm state, install
rm -rf node_modules package-lock.json
npm install

# 4. Cloudflare: kreiraj D1 i upiši id u wrangler.toml
npx wrangler d1 create <db-name>
npm run cf:d1:init

# 5. Run
npm run dev            # http://localhost:3000 (bez /api/* — to je Worker)
npx wrangler dev       # http://localhost:8787 (assets + /api/* + lokalni D1)
npm run typecheck
npm run lint
```

---

## 17. Quality gates prije deploya

- `npm run typecheck` → 0 errors (strict mode); ovo ujedno dokazuje HR/EN paritet copyja
- `npm run lint` → 0 warnings
- `npm run build` → producira `out/`
- `npx wrangler dev` → prijava na `/api/waitlist` završi u lokalnom D1
- `prefers-reduced-motion: reduce` testirati ručno (DevTools → Rendering → Emulate CSS media)
- Lighthouse (mobile): Performance ≥ 90, Accessibility ≥ 95, SEO = 100
- OG image preview: opengraph.xyz ili `https://your-domain.tld/opengraph-image`
- `robots.txt` i `sitemap.xml` accessible
- Privacy + Terms stranice prisutne i linkane iz footera; impresum u footeru

---

*Zadnji pregled: `pinka-finance/landing`, kolovoz 2026. — statički export + Cloudflare Worker/D1, bez Prisme, Postgresa, Vercela i Dockera. Stack je intencionalno konzervativan: Next 14 App Router, Radix + Tailwind, Framer Motion, Workers + D1 + Resend.*
