# Ekosustav — kako se pinka.finance uklapa u obitelj proizvoda

> Nastalo iz revizije usklađenosti landing stranica, 8. kolovoza 2026.
> Ovaj dokument je karta obitelji + **popis izmjena koje još treba napraviti u
> drugim repozitorijima**. Ovaj ciklus dirao je samo `pinka-finance/landing`.
>
> **Vezani dokumenti:** [pravni-okvir-primanja-sredstava.md](./pravni-okvir-primanja-sredstava.md) ·
> [2026-08-08-zamke-i-provjera.md](./2026-08-08-zamke-i-provjera.md) ·
> `pinka-finance/app/docs/2026-08-08-pravni-gate.md`

---

## 1. Karta properties-a

| Property | Repo | Što je | Status |
|---|---|---|---|
| **pinka.finance** | `pinka-finance/landing` | Marketing landing + ulaz u pilot program | živ |
| **pinka.io** | `pinka-finance/app` | Aplikacija: kampanje, checkout, dashboard | živ |
| **mpt.hr** | `domovinatv/mpt-landing` | MPT rail — dokumentirani tok novca s 0 % naknada | živ |
| **airkuna.com** | `airkuna/airkuna-web/com` | Proof of Croatian Personhood, funding-facing | živ |
| **airkuna.org** | `airkuna/airkuna-web/org` | Stablecoin edukacija + `/licenciranje` (HANFA/HNB) | živ |
| **domovina.ai** i pod-domene | `domovinatv/*` | wallet, pay, sms, otp, gis, klubovi | živo |
| **domovina.energy** | `pinka-finance/energy` | Registar FN elektrana + crowdfunding na pinka railu | **on hold** |
| pinka-finance-mvp | `pinka-finance/pinka-finance-mvp` | Solidity ugovori (PinkaToken/Factory/Crowdfund) | neauditirano, audit-gated |

Sve nosi isti pravni subjekt: **ITalk d.o.o. za informacijske tehnologije**,
IX. Južna obala 20, 10000 Zagreb · OIB 54872935051 · MBS 081042440 ·
EUID HRSR.081042440 · Trgovački sud u Zagrebu · direktor: Matija Stepanić.

```mermaid
flowchart TB
  subgraph ITalk["ITalk d.o.o."]
    direction TB
    AK[airkuna.com<br/>personhood protokol]
    AKO[airkuna.org<br/>stablecoin + licenciranje]
    MPT[mpt.hr<br/>MPT rail, 0% naknada]
    PF[pinka.finance<br/>landing + pilot]
    PIO[pinka.io<br/>aplikacija]
  end

  subgraph DOM["DOMOVINA infrastruktura"]
    W[wallet.domovina.ai<br/>passkey novčanik]
    PAY[pay.domovina.ai<br/>uplatni kodovi]
    RAIL[mpt.domovina.ai<br/>backend raila]
    GIS[gis.domovina.ai<br/>karta]
    CERT[Certilia eID]
  end

  MON[(Monerium EURe<br/>EMI / MiCA)]
  SAFE[(Safe multisig<br/>Gnosis Chain)]

  PF -->|CTA| PIO
  PIO --> W
  PIO --> CERT
  PIO --> RAIL
  PIO --> GIS
  RAIL --> MON
  MON --> SAFE
  W --> SAFE
  PAY --> RAIL
  MPT -.dokumentira.-> RAIL
  AK -.navodi kao dokaz.-> PIO
```

---

## 2. Što je promijenjeno na pinka.finance (ovaj ciklus)

1. **Pozicioniranje**: pre-launch → živ proizvod. Hero CTA vodi na
   `pinka.io/dashboard/new`, roadmap je prepisan u *Isporučeno / U tijeku /
   Slijedi*, lista čekanja pretvorena u **pilot program**.
2. **Nove sekcije**: `#provjereno` (Certilia eID, dvostruka verifikacija,
   Gnosisscan, non-custody) i `#otvoreni-kod` (MIT repoi + white-label/konzalting).
3. **SSOT za naknade**: `lib/fees.ts`, portan iz
   `mpt-landing/src/lib/market-fees.ts`. Nijedna stopa se više ne hard-kodira
   u copyju.
4. **Regulatorni framing**: preuzeta MPT-ova formulacija — non-custodial
   pružatelj softvera, regulirane funkcije obavlja Monerium.
5. **Impresum ITalk d.o.o.** u footeru (doslovno kao na mpt.hr) + stupac
   „Obitelj proizvoda" s cross-linkovima.
6. **`built-on`** proširen s MPT railom, DOMOVINA walletom i Certilijom.
7. `TECH_STACK.md` prepisan (bio je Vercel/Docker/Prisma), README i Worker
   e-mail usklađeni.

---

## 3. Otvoreno — izmjene u drugim repozitorijima

### 3.1 `domovinatv/mpt-landing` (mpt.hr)

- [ ] **Cross-link natrag na pinku.** Footer stupac „Tvrtka" ima airkuna.com i
      italk.hr; dodati `pinka.finance` (i `airkuna.org`) da strip bude simetričan
      s onim koji pinka sad nosi.
- [ ] **Sekcija „tko vozi ovaj rail".** MPT dokumentira rail, a pinka.io je
      njegov najveći produkcijski potrošač (`NEXT_PUBLIC_RAIL_URL=mpt.domovina.ai`).
      To se nigdje ne spominje — jedan redak s linkom dovoljno je.
- [ ] **BUG: SEPA raspon je kriv.** `src/lib/market-fees.ts` (`SEPA_FEE_MAX = 0.45`)
      i `src/i18n/dictionaries.ts` („0,25–0,45 € fiksno") tvrde **0,25–0,45 €**, dok
      **mpt.hr-ov vlastiti `CLAUDE.md` i izvorni dokument oba kažu 0,25–0,40 €**.
      Ispravno je **0,40**. Landing je ispravljen 2026-08-08; mpt.hr treba isti fix
      (mijenja i tablicu u `#why` i `SavingsCalculator`).
- [ ] Nakon tog fixa `src/lib/market-fees.ts` ostaje **kanonski prijenosnik** prema
      `landing/lib/fees.ts` — ali kanonski *izvor* je dokument iz §4.1, ne taj fajl.

### 3.2 `airkuna/airkuna-web`

- [ ] **`com/index.html` → sekcija „Zašto baš mi".** Redak za Certilia eID navodi
      `domovina.ai` i `pinka.io`; dodati i `mpt.hr` redak za rail (već postoji u
      EN `shipped` decku, ali ne na HR naslovnici).
- [ ] **Provjeriti Patreon stopu.** `docs/00-ssot-index.md` kaže 10 % (Patreon
      Help Center, kolovoz 2025.). pinka.finance sad koristi taj broj; ako se
      ažurira, ažurirati na oba mjesta.
- [ ] **Creator-economy brojke** (15–40 %, > 50 % na mikro < 3 €) trenutno žive
      samo u airkuna docsima. Razmotriti da ih pinka podcast sekcija citira s
      izvorom umjesto vlastite formulacije.
- [ ] Footer/nav: dodati `pinka.finance` u obitelj (sad nigdje nije linkana s
      airkuna stranica osim kao produkcijski dokaz).

### 3.3 `pinka-finance/app` (pinka.io)

**Riješeno 2026-08-08** na grani `feat/uskladi-s-landingom`:

- [x] **Footer nosi ITalk impresum i non-custodial napomenu.** App nema vlastite
      legal stranice, pa privatnost i uvjeti vode na pinka.finance (isti subjekt).
- [x] **Stupac „Obitelj proizvoda"** u footeru — pinka.finance, mpt.hr,
      airkuna.com, domovina.ai.
- [x] **`.env.example`** ispravljen na `https://pinka.io`. *Ispravak ranije
      tvrdnje: `.env.production.local` (stvarni build) **već je bio ispravan** —
      stale je bio samo tracked predložak, dakle problem je bio dokumentacijski,
      ne produkcijski.*
- [x] **`kako-radi` popis repoa** usklađen s `open-source.tsx` (MVP ugovori
      označeni kao neauditirani na oba mjesta).

Otvoreno:

- [ ] **App nema vlastite `/privacy` i `/terms`.** Trenutno posuđuje landingove.
      Za transakcijsku površinu s KYC-om to bi trebao pogledati pravnik.
- [ ] Sigurnosni nalazi iz `docs/SECURITY-FINDINGS.md` (A1 CSP, A2 wallet SDK,
      A3 dw_account nonce) i dalje su otvoreni — nisu dio ove revizije, ali su
      relevantniji sad kad landing aktivno šalje promet na app.

### 3.4 Ostalo

- [ ] **domovina.energy** je on hold — kad se odmrzne, dodati vertikalu na
      landing (sekcija uz `#nogomet` i `#podcast`) i u ovu kartu.
- [ ] **`WAITLIST_NOTIFY_EMAIL`** još nije postavljen kao Worker secret — nema
      admin obavijesti o novoj prijavi u pilot.

---

## 4. Pravila koja održavaju usklađenost

1. **Jedan broj = jedno mjesto istine.** Detalji o stopama naknada u §4.1;
   ostale brojke: `airkuna-web/docs/00-ssot-index.md`. Nikad ne piši stopu
   izravno u copy — u landingu sve dolazi iz `lib/fees.ts`.
2. **Regulatorni framing je jedinstven** na svim stranicama: non-custodial
   pružatelj softvera; regulirane funkcije obavlja Monerium (EMI / MiCA EMT);
   nije investicijski ni pravni savjet.
3. **Impresum je doslovan** — prepisuje se iz `mpt-landing/src/i18n/dictionaries.ts`,
   ne piše se iz sjećanja.
4. **Ne spominjati UBIK** nigdje u sadržaju — ništa nije dogovoreno.
5. **Roadmap ne nosi datume koji su prošli.** Ako kvartal prođe, stavka ide u
   „Isporučeno" ili se prepiše — ne pomiče se tiho.

### 4.1 Izvor stopa naknada — provjereno 2026-08-08

Kanonski dokument je **„Isplativost — ZEF Wallet kao companion za zef.hr"**,
nacrt 0.1, 2. srpnja 2026., autor **Zadruga za etično financiranje** (OIB
26856588936). Čitljiv na:

```
~/git/zef/zef-novcanik-prototip/docs/compliance/isplativost-wallet.md
```

Iz njega dolaze:

| Kanal | Stopa |
|---|---|
| Kartica, Stripe EEA domaća | 1,5 % + 0,25 € |
| Kartica, ne-EEA / međunarodna | 3,25 % + 0,25 € (zabilježeno u `fees.ts`, još se ne prikazuje) |
| SEPA nalog, klasične HR banke | **0,25–0,40 €**, plaća pošiljatelj |
| CAF America | 8 %, min. ~80 USD (nije relevantno za pinku) |

Patreonovih 10 % **nije** iz tog dokumenta — dolazi iz airKUNA SSOT-a.

**Ne linkati taj dokument s javnih stranica.** Tri razloga:

1. Interni je nacrt druge organizacije i sam sebe označava kao „interna radna
   analiza, ne financijski ni pravni savjet".
2. Ni `lom.ff.hr/dokumenti/isplativost` ni `zefw-prototip.domovina.ai/dokumenti/isplativost`
   trenutno **ne serviraju njegov tekst** — oba su SPA prototipa na starijem
   buildu (provjereno u deployanim bundleovima, 2026-08-08). `lom.ff.hr` je uz to
   posve druga aplikacija („NK Lomnica · Klupski novčanik").
3. Zato landing metodologiju **opisuje riječima** u disclaimeru, bez odlazne
   poveznice. Ako se dokument jednom objavi na stabilnoj javnoj adresi, link se
   može vratiti.
