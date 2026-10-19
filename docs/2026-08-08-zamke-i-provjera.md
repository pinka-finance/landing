# Zamke landinga i kako provjeriti da je promjena doista živa

Zapisano 8. kolovoza 2026., iz revizije u kojoj su me tri stvari zavarale.
Ništa od ovoga ne vidi se iz koda ni iz git povijesti.

**Vezani dokumenti:** [EKOSUSTAV.md](./EKOSUSTAV.md) ·
[pravni-okvir-primanja-sredstava.md](./pravni-okvir-primanja-sredstava.md) ·
[HANDOFF.md](./HANDOFF.md)

---

## 1. Cloudflare edge servira staru stranicu ~1 min nakon deploya

Nakon `npm run cf:deploy` `wrangler` javi uspjeh, ali `curl https://pinka.finance/`
još oko minutu vraća **prethodnu** verziju:

```
cf-cache-status: HIT
cache-control: public, max-age=0, must-revalidate
```

Dvaput sam zbog toga zaključio da se deploy „nije primijenio" i krenuo tražiti
nepostojeći problem. `max-age=0, must-revalidate` ne znači da edge neće poslužiti
keširanu kopiju — znači da će je revalidirati, a dok to ne napravi, HIT je HIT.

**Kako provjeriti ispravno:**

```bash
# poll do promjene (ne chainaj sleepove)
until curl -sS https://pinka.finance/ | grep -q "<novi string>"; do sleep 5; done
```

Cache-busting parametrom (`?v=$RANDOM`) dobiješ svježu kopiju odmah, ali **ne
dokazuje** da će je i obični posjetitelj dobiti — koristi ga za brzu provjeru
sadržaja, poll za potvrdu da je propagirano.

> **HTTP 200 ne dokazuje ništa** kod SPA-ova. Isti trik me zavarao izvana:
> `lom.ff.hr/dokumenti/isplativost` vraća 200, a servira posve drugu aplikaciju
> („NK Lomnica · Klupski novčanik"). Za provjeru sadržaja SPA-a treba dohvatiti i
> **grepati deployani JS bundle**, ne HTML.

---

## 2. `**bold**` se ispiše doslovno ako komponenta ne omota u `<Rich>`

Katalog `lib/i18n/messages.ts` podržava `**bold**` i `` `code` ``, ali render radi
**samo** `<Rich>` iz `lib/i18n/index.tsx`. Ako ključ sadrži `**`, a komponenta ga
ispiše kao `{t("...")}`, u produkciju odu doslovne zvjezdice.

Dogodilo se u `transparency.tsx`: `p2` je bio omotan, `p1` nije, pa je nova
rečenica o napojnici izašla sa `**` na živoj stranici.

**Provjera koja to hvata odmah:**

```bash
npm run build && grep -c '\*\*' out/index.html   # mora biti 0
```

Vrijedi za sve stranice, ne samo naslovnicu.

---

## 3. Hrvatski navodnici lome TypeScript string

Hrvatski par je `„…”`. Ako se za zatvaranje upiše ASCII `"` unutar dvostruko
navedenog TS stringa, build pukne uz neinformativan `TS1002: Unterminated string
literal` nekoliko redaka niže.

```ts
banQuote: "„Fizička osoba ne može…srodstva."",   // ✗ puca
banQuote: "„Fizička osoba ne može…srodstva.”",   // ✓
```

Isto vrijedi za `‚…’` i za apostrof u `don’t` (koristi `’`, ne `'`).

---

## 4. HR/EN paritet dokazuje typechecker

`export type Messages = typeof hr` i `const en: Messages = {…}` znače da
`npx tsc --noEmit` **pada** ako ključ postoji u jednom jeziku a ne u drugom. To je
najjeftiniji dio testa — nema potrebe ručno uspoređivati kataloge.

Ne hvata: obrnuti slučaj (ključ u EN-u kojeg nema u HR-u ne postoji, jer je HR
izvor tipa) ni mrtve ključeve koje više nitko ne poziva.

Mrtve ključeve nađeš ovako:

```bash
# skupi t("…") pozive iz komponenti i usporedi s katalogom
grep -rho 't("\([^"]*\)"' components app | sed 's/t("//' | sort -u
```

Pazi na dinamičke pozive (`` t(`podcast.${s.key}Val`) ``) — oni izgledaju kao
mrtvi ključevi, a nisu.

---

## 5. Provjera sadržaja umjesto pretpostavke

Obrazac koji se pokazao korisnim nakon svake veće izmjene copyja: skini tagove iz
buildanog HTML-a pa provjeri **dvije** liste — što mora postojati i što mora
nestati. Druga lista hvata ono što se lako zaboravi (istekli datumi, stare stope,
emoji).

```bash
python3 - <<'PY'
import re
h = open('out/index.html', encoding='utf-8').read()
t = re.sub(r'<script.*?</script>', '', h, flags=re.S)
t = re.sub(r'<[^>]+>', ' ', t); t = re.sub(r'\s+', ' ', t)
must = ["Aplikacija je živa", "0,25–0,40"]
gone = ["Pre-launch · Pilot", "Q3 2026", "2,9 %", "🇭🇷"]
for p in must: print(("OK  " if p in t else "MISS"), p)
for p in gone: print(("OK  " if p not in t else "JOŠ TU"), "(odsutno)", p)
PY
```

Dvije stvari koje ova provjera **ne** hvata, a pale su mi kroz prste u ovoj
sesiji: raspored na mobitelu i EN prikaz (EN se renderira klijentski preko
`?lang=en`, pa ga nema u prerenderanom HTML-u).

---

## 6. Što ostaje neprovjereno

- **Vizualni pregled nije napravljen.** Tablica naknada u `#transparency` mijenjala
  je oblik dvaput (trake → tablica s ispunom), roadmap je s 5 prešao na 6 stupaca,
  a footer je dobio četvrti stupac. Sve prolazi build, ništa nije viđeno u
  pregledniku — ni na mobitelu ni u EN verziji.
- **`WAITLIST_NOTIFY_EMAIL`** nije postavljen kao Worker secret, a landing sad
  obećava odgovor „u roku od par dana" na prijavu u pilot. Prijava tiho sjedne u
  D1 i nikoga ne obavijesti.
