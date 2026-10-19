// Translation catalogue for the pinka.finance landing page. Croatian (hr) is the
// source of truth and the default; English (en) is typed against it (`Messages`)
// so every key must exist in both. Leaf values are plain strings with optional
// {var} interpolation and **bold** / `code` markup rendered via <Rich/>. See
// lib/i18n/index.tsx for the runtime. Locale is chosen via ?lang= + localStorage.

export type Plural = { one: string; few?: string; many?: string; other: string };

export type Locale = "hr" | "en";

const hr = {
  seo: {
    title: "pinka — prikupljaj sredstva jednim skenom",
    description:
      "Pinka je onchain platforma za grupno financiranje, živa na pinka.io. SEPA Instant + Monerium EURe — podržavatelji uplate skenom, a kreatori, udruge i timovi primaju sredstva izravno, bez kartičnih provizija.",
  },

  nav: {
    cta: "Otvori pinka.io",
    ctaShort: "pinka.io",
    ariaLabel: "Glavna navigacija",
    homeAria: "pinka — početna",
    skipToContent: "Preskoči na sadržaj",
    pilot: "Pilot za klubove",
  },

  hero: {
    badge: "Aplikacija je živa · pinka.io",
    titleA: "Prikupljaj sredstva",
    titleHighlight: "jednim skenom.",
    titleB: "Bez naknada. U sekundi.",
    subtitle:
      "Pinka je onchain platforma za grupno financiranje — živa i otvorena za sve. Spaja SEPA Instant i Monerium EURe pa podržavatelji uplate skenom, a kreatori, udruge i timovi primaju sredstva izravno — bez kartičnih provizija, bez čekanja, bez kompromisa.",
    cta: "Pokreni kampanju",
    ctaSecondary: "Pogledaj kampanje",
    how: "Kako radi",
    statFee: "Provizija",
    statSpeed: "Brzina",
    statCoverage: "Pokrivenost",
  },

  mockup: {
    campaignTitle: "Obnova igrališta",
    campaignMeta: "Crowdfunding · 3.240 € od 5.000 €",
    support: "Podrži kampanju",
    scanInBank: "Skeniraj u svojoj banci.",
    recipientLine: "SEPA Instant · primatelj: Obnova igrališta",
    inYourBank: "U tvojoj banci",
    amount: "20,00 €",
    reference: "Obnova igrališta · referenca PK-2048",
    sent: "20,00 € poslano",
    arrived: "Stiglo u sekundi.",
    viewOnchain: "Vidi on-chain",
  },

  problem: {
    eyebrow: "Problem",
    heading: "Prikupljanje sredstava ne bi trebalo biti komplicirano.",
    intro:
      "Današnja infrastruktura kažnjava male kreatore, udruge i timove. Što manje primaš, to te provizija više boli.",
    cards: {
      fees: {
        title: "Kartica uzima 1,5 % + 0,25 € po uplati.",
        body: "Postotak boli na velikim iznosima, fiksni dio na malima. Od napojnice od 2 € nestane 14 % prije nego išta vidiš — zato mikrouplate na karticama nemaju smisla.",
      },
      transfers: {
        title: "Bankovni nalog naplaćuje se po komadu.",
        body: "Klasične hrvatske banke uzimaju 0,25–0,40 € po nalogu, plaća ih pošiljatelj. Primatelj dobije sve, ali podržavatelju uplata od 1 € nosi trošak od 40 % — pa je ni ne pošalje.",
      },
      platforms: {
        title: "Platforme za kreatore uzimaju 10 % i više.",
        body: "Patreon novim kreatorima naplaćuje 10 % povrh obrade plaćanja; GoFundMe i Kickstarter imaju svoje rezove. Svaka traži svoj račun i ima svoja pravila.",
      },
    },
    closerPre: "Zato smo napravili ",
    closerBrand: "pinku",
    closerPost: ".",
  },

  how: {
    eyebrow: "Kako radi",
    heading: "Jednostavno za sve.",
    intro:
      "Iste tračnice, dvije strane: podržavatelj vidi QR i potvrdu, organizator vidi sredstva na računu — bez posrednika koji uzima dio na putu.",
    tabSupporter: "Za podržavatelje",
    tabCreator: "Za organizatore",
    supporterTitle: "Za podržavatelje",
    supporterSubtitle: "Tri koraka. Bez otvaranja računa.",
    creatorTitle: "Za kreatore, udruge i timove",
    creatorSubtitle: "Četiri koraka. Bez tehničke gimnastike.",
    supporter: {
      scan: {
        title: "Skeniraj QR kôd",
        body: "na stranici kampanje ili tamo gdje je organizator podijeli — telefonom, kao bilo koju drugu uplatu.",
      },
      confirm: {
        title: "Potvrdi u svojoj banci ili Revolutu",
        body: "iznos sam biraš. Bez otvaranja računa, bez kartice, bez novih aplikacija.",
      },
      settled: {
        title: "Uplata stigne u sekundi",
        body: "kampanji koju si odabrao. Ti dobiješ potvrdu, organizator dobije sredstva.",
      },
    },
    creator: {
      launch: {
        title: "Pokreni kampanju uz e-Osobnu",
        body: "prijaviš se hrvatskom e-Osobnom (Certilia), odabereš tip — donacija, crowdfunding, ulaznice, soft tokenizacija ili nekretnina — i postaviš cilj.",
      },
      share: {
        title: "Pinka generira trajni QR i poveznicu",
        body: "jedan QR vrijedi za sve uplate — isprintaj ga i objesi u klupskoj prostoriji ili ga dijeli na webu i društvenim mrežama. Svaka uplata bilježi se zasebno.",
      },
      onchain: {
        title: "Sredstva se prikupljaju on-chain",
        body: "javno, transparentno, u stvarnom vremenu. Ti i tvoja zajednica vidite isto stanje u istom trenu — i svatko ga može provjeriti na Gnosisscanu.",
      },
      withdraw: {
        title: "Podigni kad budeš spreman",
        body: "sredstvima upravlja isključivo tvoj Safe novčanik, otključan passkeyem — Face ID ili otisak prsta, bez lozinki i seed fraze. Isplata na tvoj IBAN u par klikova, bez minimuma.",
      },
    },
  },

  football: {
    eyebrow: "Primjer · nogomet",
    heading: "Krećemo tamo gdje je emocija najveća.",
    intro:
      "Amaterski nogomet je najjača lokalna zajednica u Hrvatskoj — i ona koja novac danas skuplja najteže: gotovinom, uplatnicama i privatnim računima. Klubovi već prikupljaju; Pinka to samo digitalizira, transparentno i bez provizija.",
    statClub: "klub",
    statStadium: "stadiona",
    statPitch: "igrališta",
    statCounty: "županija",
    mapNote:
      "Cijela hrvatska nogometna mreža, popisana i geolocirana iz HNS-a, SofaScorea, HR-nogometa i Registra udruga.",
    mapLink: "Vidi sve na karti",
    useCases: {
      memberships: {
        title: "Članarine",
        body: "Igrači, mladež i članovi plaćaju skenom — roditelj jednim QR-om, klub odmah vidi tko je uplatio.",
      },
      equipment: {
        title: "Oprema i putovanja",
        body: "Dresovi za pionire, put na turnir, lopte za sezonu — kampanja s ciljanim iznosom.",
      },
      renovation: {
        title: "Obnova igrališta",
        body: "Svlačionica, reflektori, tribina. Velika emotivna akcija cijelog mjesta, transparentno on-chain.",
      },
      tickets: {
        title: "Ulaznice",
        body: "Derbi ili event — prodaja ulaznica gdje svaka kupnja troši komad iz zalihe.",
      },
      donations: {
        title: "Donacije i dijaspora",
        body: "Jednokratno ili trajno, bez protučinidbe. Idealno za podršku iseljenika svom rodnom klubu.",
      },
      status: {
        title: "Navijački status",
        body: "On-chain potvrda članstva i podrške (badge). Pripadnost, ne vrijednosni papir — bez dividendi.",
      },
    },
    ctaLead: "Nogomet je tek jedan primjer.",
    ctaBody:
      " Isti rail radi za svaku zajednicu koja skuplja novac — sportske klubove, vatrogasce, kulturne udruge, škole, vjerske i lokalne inicijative, kreatore i dijasporu.",
    ctaButton: "Prijavi svoj klub",
  },

  podcast: {
    eyebrow: "Primjer · podcast",
    heading: "Mikropodrška koja zapravo dođe do kreatora.",
    intro:
      "Kartica i platforme naplaćuju fiksni trošak po transakciji — pa mikronapojnice gube smisao: od donacije od 2 € kartica pojede 14 % prije nego išta vidiš. Pinka koristi SEPA sken bez kartičnih provizija, pa i napojnica od 1 € po epizodi ostaje 1 €.",
    statFixedVal: "0,25 €",
    statFixed: "fiksna naknada po kartičnoj uplati",
    statLostVal: "14 %",
    statLost: "nestane od napojnice od 2 €",
    statPatreonVal: "10 %",
    statPatreon: "Patreon provizija + obrada",
    statPinkaVal: "0 %",
    statPinka: "pinka — jedan SEPA sken",
    feeNote:
      "Kartica: 1,5 % + 0,25 € po transakciji (Stripe EEA, srpanj 2026.). Što je iznos manji, to fiksni trošak boli više — zato su mikronapojnice na karticama gotovo besmislene.",
    feeLink: "Vidi punu usporedbu",
    nativeBadge: "Native integracija",
    nativeTitle: "Podrška izravno u playeru na domovina.ai",
    nativeBody:
      "Podcasti na domovina.ai dobivaju native pinka.io kampanje — slušatelji podrže epizodu jednim skenom bez napuštanja playera, uz plaćanje izravno kroz wallet.domovina.ai.",
    nativeLink: "Otvori domovina.ai",
    useCases: {
      tipPerEpisode: {
        title: "Napojnica po epizodi",
        body: "QR u opisu epizode, na YouTubeu ili u podcast aplikaciji. Slušatelj skenira i podrži — mikrodonacija od 1 € ostaje 1 €.",
      },
      membership: {
        title: "Mjesečna podrška",
        body: "Redovita podrška bez prisilnog terećenja kartice — slušatelj sam potvrđuje svaku uplatu. Bez zaboravljenih pretplata.",
      },
      exclusive: {
        title: "Bonus i ekskluziva",
        body: "On-chain badge otključava bonus epizode i zajednicu. Pripadnost, ne još jedan paywall.",
      },
      season: {
        title: "Crowdfunding sezone",
        body: "Nova oprema, gostovanja, produkcija — kampanja s ciljem koju zajednica prati u stvarnom vremenu.",
      },
      live: {
        title: "Live snimanja i ulaznice",
        body: "Snimanje uživo ili meetup — prodaja ulaznica gdje svaka kupnja troši komad iz zalihe.",
      },
      direct: {
        title: "Izravno, bez posrednika",
        body: "Sredstva idu na tvoj Safe novčanik, ne na račun platforme. Bez vendor lock-ina i zamrznutih isplata.",
      },
    },
    ctaLead: "Tvoja publika te već želi podržati.",
    ctaBody:
      " Pinka samo makne kartični trošak s puta — izgradi pinka.io kampanju za svoj podcast i podijeli QR u sljedećoj epizodi.",
    ctaButton: "Prijavi svoj podcast",
    ctaPreview: "Pogledaj pinka.io",
  },

  builtOn: {
    eyebrow: "Infrastruktura",
    heading: "Izgrađeno na ozbiljnoj infrastrukturi.",
    intro:
      "Ne gradimo od nule. Stojimo na licenciranim, u praksi dokazanim protokolima koji već pomiču milijarde eura kroz reguliranu mrežu — i na railu koji sami vozimo u produkciji.",
    partners: {
      monerium: {
        role: "Programabilni euro",
        body: "Licencirana EU institucija za izdavanje elektroničkog novca. Izdaje EURe — regulirani euro on-chain pod okvirom MiCA. Sve uplate i isplate idu kroz reguliranu infrastrukturu.",
      },
      safe: {
        role: "Sigurnost sredstava",
        body: "Industrijski standard za multisig upravljanje sredstvima. Ono što čuva milijarde u DeFi riznicama — to čuva i sredstva korisnika pinke.",
      },
      gnosis: {
        role: "Sloj za namiru",
        body: "Brz i jeftin EVM ekosustav optimiziran za stablecoin transakcije. EURe se kreće za sitne djeliće centa, u sekundi.",
      },
      mpt: {
        role: "Platni rail",
        body: "Mint Pay Transfer — tok novca od banke do lanca s 0 % naknada za korisnika, dokumentiran korak po korak i pokriven testovima. Pinka ga koristi u produkciji: svaki SEPA sken putuje tim railom.",
      },
      wallet: {
        role: "Novčanik i prijava",
        body: "DOMOVINA wallet drži račun svake kampanje. Prijava passkeyem — Face ID ili otisak prsta, bez lozinki i bez seed fraze. Sredstvima upravlja isključivo organizator.",
      },
      certilia: {
        role: "Identitet · eID",
        body: "Certilia je pružatelj prijave hrvatskom e-Osobnom. Kampanju otvara samo provjerena osoba, a uplate uz prijavu nose oznaku verificirano — provjera identiteta, ne obećanje.",
      },
    },
    learnMore: "Saznaj više →",
  },

  verified: {
    eyebrow: "Provjereno",
    heading: "Povjerenje koje se može provjeriti, ne samo obećati.",
    intro:
      "Uplata nekome koga ne poznaješ traži povjerenje. Pinka ga zamjenjuje s dvije provjerljive stvari: tko je čovjek iza kampanje i gdje je novac u ovom trenutku.",
    cards: {
      eid: {
        title: "Kampanju otvara provjerena osoba",
        body: "Organizator se prijavljuje hrvatskom e-Osobnom (Certilia). Bez te provjere nema kampanje — to je ujedno temelj naše KYC/AML obveze.",
      },
      double: {
        title: "Dvostruka provjera uplate",
        body: "Kad se ime iz e-Osobne podudara s imenom pošiljatelja SEPA uplate, doprinos nosi oznaku „dvostruko verificirano“. Ime dolazi iz banke, ne iz obrasca.",
      },
      onchain: {
        title: "Svaki euro javno na lancu",
        body: "Račun svake kampanje je Safe na Gnosis lancu. Saldo i svaki priljev provjeriš na Gnosisscanu — neovisno o nama i bez ičijeg dopuštenja.",
      },
      custody: {
        title: "Novac nikad nije kod nas",
        body: "Safe otključava passkey organizatora. Ni pinka ni bilo tko treći ne može pomaknuti sredstva, zamrznuti isplatu ni ugasiti kampanju.",
      },
    },
    ctaLead: "Ne moraš nam vjerovati na riječ.",
    ctaBody:
      " Otvori bilo koju kampanju na pinka.io i klikni na provjeru na lancu — vidiš isto što i mi.",
    ctaButton: "Pogledaj kampanje",
  },

  transparency: {
    eyebrow: "Transparentnost",
    heading: "Bez skrivenih naknada. Evo kako se uzdržavamo.",
    p1: "Pinka ne uzima proviziju na prikupljena sredstva — ni obaveznu ni neobaveznu. Danas ne postoji nikakav rez na uplate. Neobavezna napojnica platformi, koju bi podržavatelj sam dodao pri uplati, **u planu je razvoja i još nije uključena**.",
    p2: "Drugi izvor prihoda je **white-label**: organizacijama koje žele vlastitu platformu pod svojim brandom postavljamo je kao paketiranu uslugu razvojnog konzaltinga. Kod je otvoren pa ga možeš i sam forkati — plaćaš samo ako želiš da to odradimo mi.",
    closerA: "100 % sredstava ide organizatoru kampanje.",
    closerB: "100 % transparentno. 0 % iznenađenja.",
    chartTitle: "Koliko od uplate stigne organizatoru",
    colChannel: "Kanal",
    colAmount: "od {amount}",
    rows: {
      pinka: { name: "Pinka", note: "0 % — bez ikakvog reza na uplatu" },
      card: { name: "Kartica (Stripe EEA)", note: "1,5 % + 0,25 € po transakciji" },
      sepa: { name: "Bankovni nalog (HR)", note: "0,25–0,40 € fiksno, plaća pošiljatelj" },
      patreon: { name: "Patreon", note: "10 % platforma + obrada plaćanja" },
    },
    disclaimer:
      "Kartica: Stripe EEA 1,5 % + 0,25 € po transakciji (srpanj 2026.). Bankovni nalog: fiksna naknada 0,25–0,40 € koju klasične hrvatske banke (ZABA, PBZ, Erste, OTP, HPB) naplaćuju pošiljatelju — primatelj dobije sve, ali malu uplatu plaća onaj tko je šalje. Patreon: 10 % platformske naknade uz procjenu obrade plaćanja.",
  },

  openSource: {
    eyebrow: "Otvoreni kod",
    heading: "Sve što ovdje piše možeš pročitati i u kodu.",
    intro:
      "Transparentnost ne staje na lancu. Aplikacija, novčanik, ugovori i ova stranica javni su pod MIT licencom — pročitaj ih, provjeri ili pokreni sam.",
    repos: {
      app: {
        name: "pinka-finance/pinka-app",
        body: "pinka aplikacija — kampanje, checkout i dashboard",
      },
      wallet: {
        name: "domovinatv/pay.domovina.ai",
        body: "DOMOVINA wallet — passkey novčanik i SEPA ↔ EURe rail",
      },
      landing: {
        name: "pinka-finance/landing",
        body: "pinka.finance — ova stranica",
      },
      mvp: {
        name: "pinka-finance/pinka-finance-mvp",
        body: "pinka MVP — pametni ugovori i rani eksperimenti (nisu auditirani)",
      },
    },
    whiteLabelBadge: "White-label",
    whiteLabelTitle: "Napravi svoju Pinku",
    whiteLabelBody:
      "Želiš **vlastitu platformu za kampanje ili vlastiti novčanik pod svojim brandom** — za udrugu, župu, klub, medij ili zajednicu? Forkaj i prilagodi: boje, ime, domena — sve je tvoje.",
    consultingBody:
      "A ako želiš da to **napravimo mi**: postavljanje pod tvojim brandingom nudimo kao paketiranu uslugu razvojnog konzaltinga — ti dobiješ platformu ključ u ruke, mi odradimo tehnički dio.",
    contactCta: "Javi nam se",
  },

  roadmap: {
    eyebrow: "Plan razvoja",
    heading: "Što je gotovo, a što slijedi.",
    intro:
      "Ne prodajemo budućnost. Lijevo je ono što već radi, desno ono što tek dolazi — a skaliramo kad korisnici kažu da je vrijeme, ne kad tablica kaže da je vrijeme.",
    items: {
      live: {
        q: "Isporučeno",
        title: "Aplikacija je živa",
        body: "pinka.io radi: kampanje svih pet tipova, SEPA i on-chain uplate, trajni QR i vlastiti Safe račun po kampanji.",
      },
      identity: {
        q: "Isporučeno",
        title: "e-Osobna i javna provjera",
        body: "Prijava hrvatskom e-Osobnom, verificirane kampanje i uplate, javna provjera svakog salda na Gnosisscanu. Cijeli kod otvoren pod MIT licencom.",
      },
      pilot: {
        q: "Otvorene prijave",
        title: "Pilot s klubovima i udrugama",
        body: "Primamo prijave klubova i udruga koje želimo uvesti ručno — svaku postavljamo zajedno i slušamo povratne informacije prije šireg otvaranja.",
      },
      tips: {
        q: "Slijedi",
        title: "Neobavezna napojnica",
        body: "Podržavatelj će pri uplati moći sam dodati malu napojnicu platformi. Organizatoru i dalje ide 100 %.",
      },
      api: {
        q: "Slijedi",
        title: "Javni API i integracije",
        body: "Platforme i organizacije ugrađuju pinku izravno u svoje tijekove rada.",
      },
      beyond: {
        q: "Dalje",
        title: "Prekogranično i mobilna aplikacija",
        body: "Podržavatelji iz cijele EU i EEA, više valuta te izvorna iOS/Android aplikacija. Plan razvoja koji prati zajednica.",
      },
    },
  },

  team: {
    eyebrow: "Tim",
    heading: "Mali tim, velika nakana.",
    p1: "Pinku gradimo iz kuhinje, ne iz konferencijske dvorane. Iza projekta je tim koji godinama prati hrvatsku kreativnu i blockchain scenu — suradnici lokalnih kreatora i udruga te korisnici Monerium ekosustava od prvog dana.",
    p2: "Vjerujemo da se crowdfunding u eurima bez naknada može napraviti pošteno — bez tokena, bez obećanja prinosa, bez „revolucionarnih“ priča.",
    linkedin: "LinkedIn",
    hiringTitle: "Gradi s nama.",
    hiringBody:
      "Cijeli kod je otvoren pod MIT licencom — pull requestovi, prijave grešaka i ideje dobrodošli. ",
    hiringLink: "Otvori na GitHubu →",
    portraitFounder: "Osnivač",
    portraitMeta: "Zagreb, Hrvatska",
    portraitBadge: "U produkciji",
  },

  faq: {
    eyebrow: "Česta pitanja",
    heading: "Brza pitanja, kratki odgovori.",
    wallet: {
      q: "Trebam li kripto novčanik kao podržavatelj?",
      a: "Ne. Plaćaš preko svoje banke ili Revoluta kao bilo koju SEPA uplatu. Nema novih računa, nema novih aplikacija, nema priča o „seed phraseu“.",
    },
    types: {
      q: "Koje vrste kampanja mogu pokrenuti?",
      a: "Donacije, crowdfunding s ciljanim iznosom, prodaju ulaznica, soft tokenizaciju (on-chain potvrdu doprinosa — bez vrijednosnih papira i dividendi) te grupno financiranje nekretnina. Tip biraš pri pokretanju kampanje.",
    },
    regulated: {
      q: "Je li pinka regulirana?",
      a1: "Pinka **nije** licencirana platna usluga i nikad ne drži tvoj novac. Mi smo non-custodial softver: sredstva stoje u Safe novčaniku kojim upravlja isključivo organizator. Regulirane funkcije — izdavanje elektroničkog novca i KYC — obavlja ",
      link: "Monerium",
      a2: ", licencirana EU institucija za izdavanje elektroničkog novca pod okvirom MiCA. Ova stranica nije investicijski ni pravni savjet.",
    },
    cost: {
      q: "Koliko košta?",
      a: "Trenutno ništa — ni obavezno ni neobavezno. Kreatori, udruge i timovi ne plaćaju ništa, a na uplate nema nikakvog reza. Neobavezna napojnica platformi (slično modelu Zeffyja) **u planu je razvoja**. Naplaćujemo samo ako želiš da ti **mi** postavimo vlastitu platformu pod tvojim brandom — to je razvojni konzalting, ne rez na donacije.",
    },
    taxes: {
      q: "Kakvi porezi vrijede za primatelje?",
      a: "Standardni porezi za zemlju primatelja. Pinka generira potvrde i izvještaje za računovodstvo — onaj papir koji tvoj knjigovođa stvarno traži.",
    },
    custody: {
      q: "Što ako organizator ne podigne sredstva odmah?",
      a: "Sredstva sigurno stoje on-chain pod multisig kontrolom (Safe). Mogu se podići kad god organizator bude spreman — sutra, za mjesec ili za godinu. Ništa ne istječe.",
    },
    countries: {
      q: "Koje države podržavate?",
      a: "Prvenstveno EU/EEA SEPA zonu, uključujući Hrvatsku. Šire prekogranične uplate diljem cijele EU u planu su razvoja.",
    },
    who: {
      q: "Tko stoji iza projekta?",
      a: "Pinka je proizvod tvrtke ITalk d.o.o. iz Zagreba — iste koja stoji iza mpt.hr i airkuna.com. Kontakt: ",
    },
    launch: {
      q: "Mogu li već pokrenuti kampanju?",
      a1: "Da. Aplikacija je živa na ",
      link: "pinka.io",
      a2: " — prijaviš se e-Osobnom i pokreneš kampanju. Klubovi i udruge koji žele da ih uvedemo ručno mogu se javiti u pilot program.",
    },
  },

  waitlistSection: {
    eyebrow: "Pilot program",
    heading: "Uvedimo tvoj klub ili udrugu — ručno.",
    intro:
      "Aplikacija je otvorena svima, ali prvu skupinu klubova, udruga i kreatora želimo uvesti osobno: postavimo kampanju zajedno s tobom, pripremimo QR za print i ostanemo na vezi dok sve ne proradi.",
    bullet1: "Osobno postavljanje prve kampanje, bez tehničke gimnastike.",
    bullet2: "Izravan kontakt s timom dok pilot traje.",
    bullet3: "Bez obveze — ako ti se ne čeka, kreni odmah na pinka.io.",
  },

  footer: {
    tagline: "Prikupljaj sredstva jednim skenom. Bez naknada. U sekundi.",
    poweredBy:
      "Pokreće Monerium EURe, Safe i Gnosis Chain — preko MPT raila. Rađeno u Hrvatskoj.",
    colProduct: "Pinka",
    colResources: "Resursi",
    colConnect: "Poveži se",
    colFamily: "Obitelj proizvoda",
    linkApp: "Otvori pinka.io",
    linkHow: "Kako radi",
    linkFootball: "Nogomet",
    linkPodcast: "Podcast",
    linkVerified: "Provjereno",
    linkTech: "Tehnologija",
    linkOpenSource: "Otvoreni kod",
    linkRoadmap: "Plan razvoja",
    linkFaq: "Česta pitanja",
    linkDonations: "Tko smije primati donacije",
    linkPrivacy: "Privatnost",
    linkTerms: "Uvjeti",
    linkSecurity: "Sigurnost",
    copyright: "© {year} pinka.finance · ITalk d.o.o.",
    imprintLead: "pinka",
    imprint:
      "je proizvod tvrtke ITalk d.o.o. za informacijske tehnologije · IX. Južna obala 20, 10000 Zagreb, Hrvatska · OIB: 54872935051 · MBS: 081042440 · EUID: HRSR.081042440 · Trgovački sud u Zagrebu · direktor: Matija Stepanić",
    legalNote:
      "Pinka nije licencirana platna usluga — ITalk je non-custodial pružatelj softvera, a regulirane funkcije (izdavanje elektroničkog novca, KYC) obavlja licencirani izdavatelj Monerium (EMI / MiCA EMT). Sredstva kampanje drži Safe novčanik organizatora, ne pinka. Ova stranica nije investicijski ni pravni savjet.",
    newsletter: "Newsletter",
    emailPlaceholder: "ti@primjer.hr",
    subscribe: "Prijavi",
    newsletterSuccess: "Hvala — javit ćemo se kad lansiramo.",
    errorRetry: "Pokušaj ponovno.",
    errorNetwork: "Mreža je trenutno nedostupna.",
  },

  form: {
    legend: "Tko si?",
    roleError: "Odaberi jednu opciju.",
    required: "obavezno",
    emailLabel: "Email",
    emailPlaceholder: "ti@primjer.hr",
    nameLabel: "Ime",
    namePlaceholder: "Marin",
    submit: "Pošalji prijavu",
    submitting: "Spremam…",
    errorGeneric: "Nešto je pošlo po krivu. Pokušaj ponovno.",
    errorNetwork: "Mreža trenutno ne radi. Pokušaj ponovno za par sekundi.",
    privacyNote:
      "Tvoji podaci ostaju kod nas. Ne dijelimo ih, ne prodajemo i ne šaljemo spam. ",
    privacyLink: "Pravila privatnosti",
    successTitle: "Prijava zaprimljena. ✓",
    successBody:
      "Poslali smo potvrdu na {email}. Javimo se uskoro — u međuvremenu slobodno pogledaj pinka.io.",
    roles: {
      donor: {
        label: "Podržavatelj",
        description: "Želim podržavati kampanje, projekte i organizacije.",
      },
      creator: {
        label: "Klub / udruga / kreator",
        description: "Pokrećem kampanju i primam sredstva (npr. nogometni klub).",
      },
      investor: {
        label: "Investitor / Partner",
        description: "Pratim projekt iz fonda ili partnerstva.",
      },
      media: {
        label: "Medij / Community",
        description: "Pišem o projektu ili pokrivam scenu.",
      },
    },
    donor: {
      interestsLabel: "Što bi želio podržati?",
      interestsPlaceholder: "npr. lokalne udruge, kreatori, projekti, klubovi…",
      interestsHint: "Neobavezno — pomaže nam odrediti prioritete pilota.",
    },
    creator: {
      orgNameLabel: "Naziv kampanje / organizacije",
      linkLabel: "Web ili social",
      linkPlaceholder: "https://… ili @handle",
      audienceLabel: "Veličina zajednice",
      audiencePlaceholder: "npr. ~3.000 pratitelja / članova",
      typeLabel: "Vrsta",
      typePlaceholder: "Odaberi…",
      typeKreator: "Kreator / individualac",
      typeNeprofit: "Neprofitna organizacija",
      typeFirma: "Firma",
      typeDrugo: "Drugo",
    },
    investor: {
      fundNameLabel: "Naziv fonda / firme",
      fundLinkLabel: "Web",
      fundLinkPlaceholder: "https://…",
      typesLabel: "Tip ulaganja / suradnje",
    },
    media: {
      publicationLabel: "Naziv publikacije",
      coverageLabel: "Tip pokrivanja",
      coveragePlaceholder: "npr. članak, intervju, spomen u newsletteru…",
    },
  },

  dialog: {
    title: "Prijavi se u pilot.",
    description:
      "Javimo se u roku od par dana i dogovorimo postavljanje. Bez spama.",
    close: "Zatvori",
  },

  validation: {
    emailInvalid: "Unesi ispravan email.",
    nameRequired: "Naziv je obavezan.",
    linkRequired: "Web ili social link je obavezan.",
    linkInvalid: "Unesi URL ili handle (npr. https://… ili @handle).",
    typeRequired: "Odaberi vrstu.",
    fundLinkRequired: "Web je obavezan.",
    fundLinkInvalid: "Unesi ispravan web URL.",
    investTypesMin: "Odaberi barem jednu opciju.",
    publicationRequired: "Naziv publikacije je obavezan.",
  },

  donations: {
    seoTitle: "Tko smije primati donacije u Hrvatskoj",
    seoDesc:
      "Udruge, zaklade, fizičke osobe i tvrtke — tko smije prikupljati sredstva, kada treba rješenje, kada račun i kakav je porezni tretman. Pregled s izvorima.",
    eyebrow: "Pravni okvir",
    title: "Tko u Hrvatskoj smije primati donacije",
    intro:
      "Prikupljanje sredstava u Hrvatskoj nije jednako za sve. Udruga, fizička osoba i tvrtka imaju različita pravila, a jedan zakon izrijekom zabranjuje ono što je drugdje u svijetu uobičajeno. Ovo je pregled koji smo napravili za sebe dok smo gradili pinku — objavljujemo ga jer nam je nedostajao.",
    updated: "Provjereno 8. kolovoza 2026.",
    disclaimerTitle: "Ovo nije pravni savjet",
    disclaimerBody:
      "Ovo je činjenična podloga s poveznicama na propise, a ne pravni ni porezni savjet. Za konkretnu situaciju pitaj odvjetnika ili poreznog savjetnika. Uz svaku tvrdnju stoji izvor pa možeš provjeriti sam.",

    matrixTitle: "Brzi pregled",
    matrixIntro:
      "Presjek onoga tko prima i zašto. Detalji su niže; svaki redak ima svoj odjeljak.",
    colRecipient: "Primatelj",
    colPurpose: "Svrha",
    colAllowed: "Smije?",
    colNeeds: "Što treba",
    yes: "da",
    no: "ne",
    conditional: "uvjetno",
    rows: {
      assocOwn: {
        recipient: "Udruga ili zaklada",
        purpose: "vlastita djelatnost — članarine, oprema, obnova, projekti",
        needs: "statut koji pokriva svrhu, žiroračun organizacije, neprofitno računovodstvo",
      },
      assocHum: {
        recipient: "Udruga ili zaklada",
        purpose: "humanitarna pomoć, trajno kroz godinu",
        needs: "status stalnog prikupljača — rješenje nadležnog ureda",
      },
      anyAction: {
        recipient: "Bilo tko",
        purpose: "humanitarna akcija za određenog korisnika",
        needs: "rješenje prije početka, zaseban račun, rok do 90 dana, završno izvješće",
      },
      selfFamily: {
        recipient: "Fizička osoba",
        purpose: "za sebe, partnera ili srodnika do 2. stupnja",
        needs: "zabranjeno kao humanitarna akcija — vidi objašnjenje niže",
      },
      publicAction: {
        recipient: "Fizička osoba u potrebi",
        purpose: "vlastite potrebe, osjetljiva skupina",
        needs: "javno objavljen namjenski račun i dokaziva potrebitost",
      },
      health: {
        recipient: "Fizička osoba",
        purpose: "zdravstvene potrebe koje osiguranje ne pokriva",
        needs: "uplata na račun primatelja ili ustanove, uz vjerodostojne isprave",
      },
      company: {
        recipient: "Tvrtka ili obrt",
        purpose: "podrška poslovanju",
        needs: "smije, ali je primljeno prihod i oporezuje se",
      },
      sponsorship: {
        recipient: "Bilo tko",
        purpose: "uz protučinidbu — logo, vidljivost, promidžba",
        needs: "to je sponzorstvo: račun i PDV",
      },
      equity: {
        recipient: "Bilo tko",
        purpose: "uz vlasnički udio ili kamatu",
        needs: "odobrenje HANFA-e (ECSP) — vidi niže",
      },
    },

    banTitle: "Zabrana koju većina ne zna",
    banBody:
      "Zakon o humanitarnoj pomoći iz 2023. izrijekom zabranjuje fizičkoj osobi da organizira humanitarnu akciju **za sebe, bračnog ili izvanbračnog druga, životnog partnera te srodnika do zaključno drugog stupnja**.",
    banQuote:
      "„Fizička osoba ne može biti organizator humanitarne akcije ako prikuplja humanitarnu pomoć za osobne potrebe, potrebe bračnog ili izvanbračnog druga, životnog ili neformalnog životnog partnera, srodnika u ravnoj lozi i srodnika u pobočnoj lozi do zaključno drugog stupnja srodstva.”",
    banSource: "Zakon o humanitarnoj pomoći, NN 156/23, čl. 23",
    banConsequence:
      "Drugim riječima: kampanja „pomozite mi platiti liječenje” koju pokreće sama osoba ili njezin brat **nije dopuštena** kao humanitarna akcija u Hrvatskoj. Prikupljanje bez rješenja kažnjivo je novčano — od 2.650 do 6.630 € za pravnu osobu.",
    banAlternativesTitle: "Što je onda dopušteno",
    banAlt1:
      "**Javno oglašena akcija** — porezni propis priznaje akciju općekorisne svrhe u korist osjetljive skupine, iz koje nedvojbeno proizlazi potrebitost, uz javno objavljen namjenski račun osobe u potrebi. Ne traži rješenje.",
    banAlt2:
      "**Zdravstvene potrebe** — darovanja za liječenje koje osiguranje ne pokriva, uz uplatu na račun primatelja ili ustanove.",
    banAlt3:
      "**Neka akciju organizira udruga ili osoba izvan tog kruga srodstva**, uz rješenje nadležnog ureda.",

    taxTitle: "Kada je primljeno oporezivo",
    taxIntro:
      "Kod fizičke osobe darovanje nije dohodak samo ako je prikupljeno na jedan od priznatih načina. Nije stvar iznosa ni kanala, nego pravne osnove.",
    taxSafe: "Nije dohodak",
    taxSafe1: "prikupljeno u **humanitarnoj akciji** po zakonu, dakle uz rješenje",
    taxSafe2:
      "prikupljeno u **javno oglašenoj akciji** — općekorisna svrha, osjetljiva skupina, javno objavljen račun",
    taxSafe3: "**darovanje za zdravstvene potrebe** uz uplatu na račun i uredne isprave",
    taxRisk: "Postaje oporezivo",
    taxRisk1: "sve izvan tih osnova",
    taxRisk2:
      "**neutrošena sredstva** — ako se prikupljeno ne potroši za navedenu svrhu, višak se smatra oporezivim primitkom",
    taxSource: "Zakon o porezu na dohodak, čl. 8. st. 1. t. 5.",

    invoiceTitle: "Kada treba izdati račun",
    invoiceIntro:
      "Pravilo je jednostavno: **postoji li protučinidba?** Ako podržavatelj za svoj novac nešto dobiva, to više nije donacija.",
    invoiceCol1: "Donacija",
    invoiceCol2: "Sponzorstvo",
    invoiceRow1: "Protučinidba",
    invoiceRow1a: "nema",
    invoiceRow1b: "ima — logo, vidljivost, promidžba",
    invoiceRow2: "Račun",
    invoiceRow2a: "ne",
    invoiceRow2b: "obvezno",
    invoiceRow3: "PDV",
    invoiceRow3a: "novčana donacija nije predmet PDV-a",
    invoiceRow3b: "obračunava se",
    invoiceRow4: "Kod davatelja",
    invoiceRow4a: "priznato do 2 % prihoda prethodne godine",
    invoiceRow4b: "trošak promidžbe, bez postotnog ograničenja",
    invoiceMore:
      "Isto vrijedi za **nagradni model**: ako podržavatelj dobiva majicu, album ili ulaznicu, to je isporuka uz naknadu — račun, PDV i fiskalizacija.",
    ticketsNote:
      "**Ulaznice i PDV.** Prodaja ulaznica je gospodarska djelatnost i za udrugu. Prelaskom 40.000 € godišnjeg prometa nastaje obveza PDV-a, a obveznici PDV-a od 1. siječnja 2026. izdaju i primaju eRačune.",

    equityTitle: "Udjeli i zajmovi su druga priča",
    equityBody:
      "Europska uredba o skupnom financiranju **ne primjenjuje se** na donacijski ni nagradni model, ni kad je nositelj projekta potrošač. Ali čim se nudi **vlasnički udio ili kamata**, potrebno je odobrenje HANFA-e. Pinka zato ne posreduje u udjelima ni zajmovima.",
    equitySource: "Uredba (EU) 2020/1503 · Zakon o provedbi, NN 144/21",

    pinkaTitle: "Kako pinka ovo primjenjuje",
    pinkaIntro:
      "Pravila iznad nisu samo tekst — ugrađena su u obrazac za kreiranje kampanje na pinka.io.",
    pinka1:
      "**Tip primatelja je prvo pitanje.** Udruga, zaklada, ustanova, fizička osoba ili tvrtka — o tome ovisi cijeli ostatak obrasca.",
    pinka2:
      "**Donacija fizičkoj osobi traži pravnu osnovu.** Biraš između javno oglašene akcije, humanitarne akcije uz broj rješenja ili zdravstvenih potreba.",
    pinka3:
      "**Prikupljanje za sebe ili blisku obitelj kao humanitarna akcija je blokirano.** Obrazac ne dopušta slanje i objašnjava koje su alternative.",
    pinka4:
      "**Kontekstualna upozorenja** — oporezivost donacije tvrtki, obveza računa kod ulaznica, rokovi humanitarne akcije i sudbina neutrošenih sredstava.",
    pinkaNote:
      "Pinka je tehnički pružatelj: sredstva nikad ne prolaze kroz nas, nego idu izravno na račun primatelja. Odgovornost za pravnu osnovu i porezni tretman ostaje na organizatoru kampanje.",
    pinkaCta: "Pokreni kampanju",

    sourcesTitle: "Izvori",
    sourcesNote:
      "Sve tvrdnje na ovoj stranici provjerene su na primarnim izvorima. Puna interna analiza, s dodatnim detaljima i otvorenim pitanjima, javna je u repozitoriju.",
    sourceRepo: "Pogledaj punu analizu u repozitoriju",
  },
  legal: {
    backHome: "← Nazad na početnu",
    updated: "Zadnje ažuriranje: 8. kolovoza 2026.",
    privacy: {
      eyebrow: "Privatnost",
      title: "Pravila privatnosti",
      whoTitle: "Tko smo",
      whoA1:
        "Pinka je proizvod tvrtke **ITalk d.o.o. za informacijske tehnologije**, IX. Južna obala 20, 10000 Zagreb, Hrvatska (OIB: 54872935051), koja je i voditelj obrade podataka prikupljenih na ovoj stranici. Kontakt: ",
      whoA2:
        ". Ista tvrtka stoji iza mpt.hr i airkuna.com.",
      collectTitle: "Što prikupljamo",
      collect1: "**Email adresa** — kad se prijaviš na waitlist ili newsletter.",
      collect2: "**Ime** — opcionalno, ako ga sam(a) podijeliš.",
      collect3:
        "**Podaci ovisni o ulozi** — ovisno o tome jesi li podržavatelj, kreator/organizacija, investitor ili medij (npr. naziv organizacije, web poveznica).",
      collect4:
        "**Tehnički podaci** — hash IP adrese (sha-256, ne čuvamo izvornu IP adresu) i niz user-agenta, isključivo za otkrivanje zlouporabe obrasca.",
      whyTitle: "Zašto prikupljamo",
      whyBody:
        "Da te kontaktiramo kad budemo spremni za pilot ili javno lansiranje. Da odredimo prioritete razvoja prema profilu zainteresiranih (više kreatora? više investitora?). Da spriječimo automatske prijave botova.",
      shareTitle: "Kome ne prosljeđujemo",
      shareBody:
        "Tvoje podatke ne prodajemo, ne licenciramo niti ih razmjenjujemo s trećim stranama u marketinške svrhe. Koristimo Resend (pružatelj e-mail infrastrukture, EU/US uz Standardne ugovorne klauzule) za slanje transakcijske pošte te Cloudflare (hosting i baza prijava). Oba imaju svoje ugovore o obradi podataka (DPA).",
      rightsTitle: "Tvoja prava",
      rightsA1:
        "Po GDPR-u možeš zatražiti pristup, ispravak, brisanje ili prijenos svojih podataka. Pošalji email na ",
      rightsA2: " i odgovorit ćemo u roku od 30 dana.",
      cookiesTitle: "Cookies",
      cookiesBody:
        "Trenutno ne koristimo analitičke ni kolačiće za praćenje. Ako ih dodamo prije lansiranja, ažurirat ćemo ovu politiku i dodati banner s privolom sukladno ePrivacy direktivi.",
    },
    terms: {
      eyebrow: "Uvjeti",
      title: "Uvjeti korištenja",
      prelaunchTitle: "Što je živo, a što u pripremi",
      prelaunchBody:
        "Aplikacija je živa na **pinka.io** — kampanje, SEPA i on-chain uplate, verifikacija e-Osobnom i isplate rade u produkciji. pinka.finance je informativna stranica i ulaz u pilot program. Značajke označene kao „u planu razvoja“ (javni API, šire prekogranične uplate, mobilna aplikacija) još nisu isporučene i podložne su promjeni.",
      noAdviceTitle: "Bez financijskih savjeta",
      noAdviceBody:
        "Ništa na ovoj stranici nije financijski, porezni, pravni ili investicijski savjet. Ne nudimo investicijske proizvode niti jamčimo prinose. Doprinosi i donacije nisu ulaganja. Pinka nije licencirana platna usluga: ITalk je non-custodial pružatelj softvera, sredstva kampanje drži Safe novčanik organizatora, a regulirane funkcije obavlja licencirani izdavatelj elektroničkog novca (Monerium).",
      noTokenTitle: "Bez tokena",
      noTokenBody:
        "Pinka nema kripto token. Nema airdropa, nema pre-sale-a, nema ICO-a. Ako negdje vidiš nešto što tvrdi suprotno — to nije autentično.",
      securityTitle: "Sigurnosna pitanja",
      securityA1: "Ako pronađeš sigurnosni propust, javi se na ",
      securityA2: " u skladu s ",
      securityLink2: "SECURITY.md",
      securityA3: " politikom.",
      lawTitle: "Mjerodavno pravo",
      lawBody:
        "Hrvatsko pravo, nadležnost nadležnih sudova u Zagrebu. Ako neka odredba ne vrijedi, ostatak ostaje na snazi.",
    },
  },
};

export type Messages = typeof hr;

const en: Messages = {
  seo: {
    title: "pinka — raise funds with a single scan",
    description:
      "Pinka is an onchain platform for group funding, live at pinka.io. SEPA Instant + Monerium EURe — supporters pay with a scan, and creators, clubs and teams receive funds directly, with no card fees.",
  },

  nav: {
    cta: "Open pinka.io",
    ctaShort: "pinka.io",
    ariaLabel: "Main navigation",
    homeAria: "pinka — home",
    skipToContent: "Skip to content",
    pilot: "Club pilot",
  },

  hero: {
    badge: "The app is live · pinka.io",
    titleA: "Raise funds",
    titleHighlight: "with a single scan.",
    titleB: "No fees. In seconds.",
    subtitle:
      "Pinka is an onchain platform for group funding — live and open to everyone. It combines SEPA Instant and Monerium EURe, so supporters pay with a scan and creators, clubs and teams receive funds directly — no card fees, no waiting, no compromises.",
    cta: "Start a campaign",
    ctaSecondary: "Browse campaigns",
    how: "How it works",
    statFee: "Fee",
    statSpeed: "Speed",
    statCoverage: "Coverage",
  },

  mockup: {
    campaignTitle: "Pitch renovation",
    campaignMeta: "Crowdfunding · €3,240 of €5,000",
    support: "Support a campaign",
    scanInBank: "Scan in your banking app.",
    recipientLine: "SEPA Instant · recipient: Pitch renovation",
    inYourBank: "In your bank",
    amount: "€20.00",
    reference: "Pitch renovation · reference PK-2048",
    sent: "€20.00 sent",
    arrived: "Arrived in a second.",
    viewOnchain: "View on-chain",
  },

  problem: {
    eyebrow: "Problem",
    heading: "Raising money shouldn’t be complicated.",
    intro:
      "Today’s infrastructure punishes small creators, clubs and teams. The less you take in, the more the fees hurt.",
    cards: {
      fees: {
        title: "Cards take 1.5 % + €0.25 per payment.",
        body: "The percentage hurts on large amounts, the fixed part on small ones. A €2 tip loses 14 % before you see a cent — which is why card micropayments make no sense.",
      },
      transfers: {
        title: "Bank orders are charged per item.",
        body: "Classic Croatian banks take €0.25–0.40 per order, paid by the sender. The recipient gets everything, but a €1 payment costs the supporter 40 % — so they never send it.",
      },
      platforms: {
        title: "Creator platforms take 10 % and up.",
        body: "Patreon charges new creators 10 % on top of payment processing; GoFundMe and Kickstarter have their own cuts. Each demands its own account and its own rules.",
      },
    },
    closerPre: "That’s why we built ",
    closerBrand: "pinka",
    closerPost: ".",
  },

  how: {
    eyebrow: "How it works",
    heading: "Simple for everyone.",
    intro:
      "Same rails, two sides: the supporter sees a QR and a confirmation, the organiser sees funds in their account — with no middleman taking a slice along the way.",
    tabSupporter: "For supporters",
    tabCreator: "For organisers",
    supporterTitle: "For supporters",
    supporterSubtitle: "Three steps. No account to open.",
    creatorTitle: "For creators, clubs and teams",
    creatorSubtitle: "Four steps. No technical gymnastics.",
    supporter: {
      scan: {
        title: "Scan the QR code",
        body: "on the campaign page or wherever the organiser shares it — on your phone, like any other payment.",
      },
      confirm: {
        title: "Confirm in your bank or Revolut",
        body: "you choose the amount. No account to open, no card, no new apps.",
      },
      settled: {
        title: "The payment lands in seconds",
        body: "to the campaign you chose. You get a confirmation, the organiser gets the funds.",
      },
    },
    creator: {
      launch: {
        title: "Launch a campaign with your eID",
        body: "you sign in with the Croatian eID (Certilia), pick a type — donation, crowdfunding, tickets, soft tokenisation or real estate — and set a goal.",
      },
      share: {
        title: "Pinka generates a permanent QR and a link",
        body: "one QR covers every payment — print it and hang it in the clubhouse, or share it on the web and social media. Each payment is still recorded separately.",
      },
      onchain: {
        title: "Funds are raised on-chain",
        body: "publicly, transparently, in real time. You and your community see the same balance at the same moment — and anyone can verify it on Gnosisscan.",
      },
      withdraw: {
        title: "Withdraw when you’re ready",
        body: "only your Safe wallet holds the funds, unlocked with a passkey — Face ID or a fingerprint, no passwords and no seed phrase. Payout to your IBAN in a few clicks, no minimums.",
      },
    },
  },

  football: {
    eyebrow: "Example · football",
    heading: "We start where the emotion runs highest.",
    intro:
      "Amateur football is the strongest local community in Croatia — and the one that has the hardest time collecting money today: in cash, via paper slips and private accounts. Clubs already raise funds; Pinka simply makes it digital, transparent and fee-free.",
    statClub: "clubs",
    statStadium: "stadiums",
    statPitch: "pitches",
    statCounty: "counties",
    mapNote:
      "The entire Croatian football network, mapped and geolocated from HNS, SofaScore, HR-nogomet and the Associations Registry.",
    mapLink: "See it all on the map",
    useCases: {
      memberships: {
        title: "Memberships",
        body: "Players, youth and members pay by scan — a parent with one QR, the club instantly sees who paid.",
      },
      equipment: {
        title: "Gear and travel",
        body: "Kits for the youth squad, a trip to a tournament, balls for the season — a campaign with a target amount.",
      },
      renovation: {
        title: "Pitch renovation",
        body: "Locker room, floodlights, stands. A big emotional drive for the whole town, transparent on-chain.",
      },
      tickets: {
        title: "Tickets",
        body: "Derby or event — ticket sales where each purchase draws down a piece from stock.",
      },
      donations: {
        title: "Donations and diaspora",
        body: "One-off or recurring, with nothing expected back. Ideal for emigrants supporting their home club.",
      },
      status: {
        title: "Supporter status",
        body: "On-chain proof of membership and support (a badge). Belonging, not a security — no dividends.",
      },
    },
    ctaLead: "Football is just one example.",
    ctaBody:
      " The same rail works for any community that raises money — sports clubs, fire brigades, cultural associations, schools, religious and local initiatives, creators and the diaspora.",
    ctaButton: "Register your club",
  },

  podcast: {
    eyebrow: "Example · podcast",
    heading: "Micro-support that actually reaches the creator.",
    intro:
      "Cards and platforms charge a fixed fee per transaction — so micro-tips stop making sense: a card eats 14 % of a €2 donation before you see a cent. Pinka uses a SEPA scan with no card fees, so even a €1 tip per episode stays €1.",
    statFixedVal: "€0.25",
    statFixed: "fixed fee per card payment",
    statLostVal: "14 %",
    statLost: "lost from a €2 tip",
    statPatreonVal: "10 %",
    statPatreon: "Patreon fee + processing",
    statPinkaVal: "0 %",
    statPinka: "pinka — one SEPA scan",
    feeNote:
      "Card: 1.5 % + €0.25 per transaction (Stripe EEA, July 2026). The smaller the amount, the more the fixed fee hurts — which is why card micro-tips are almost pointless.",
    feeLink: "See the full comparison",
    nativeBadge: "Native integration",
    nativeTitle: "Support right inside the player on domovina.ai",
    nativeBody:
      "Podcasts on domovina.ai get native pinka.io campaigns — listeners support an episode with a single scan without leaving the player, paying directly through wallet.domovina.ai.",
    nativeLink: "Open domovina.ai",
    useCases: {
      tipPerEpisode: {
        title: "Tip per episode",
        body: "A QR in the episode description, on YouTube or in the podcast app. A listener scans and supports — a €1 micro-tip stays €1.",
      },
      membership: {
        title: "Monthly support",
        body: "Recurring support with no forced card charge — the listener approves each payment themselves. No forgotten subscriptions.",
      },
      exclusive: {
        title: "Bonus and exclusives",
        body: "An on-chain badge unlocks bonus episodes and the community. Belonging, not yet another paywall.",
      },
      season: {
        title: "Season crowdfunding",
        body: "New gear, guests, production — a goal-based campaign the community follows in real time.",
      },
      live: {
        title: "Live recordings and tickets",
        body: "A live recording or meetup — ticket sales where each purchase draws down from stock.",
      },
      direct: {
        title: "Direct, no middleman",
        body: "Funds go to your Safe wallet, not a platform’s account. No vendor lock-in and no frozen payouts.",
      },
    },
    ctaLead: "Your audience already wants to support you.",
    ctaBody:
      " Pinka just takes the card fee out of the way — build a pinka.io campaign for your podcast and share the QR in your next episode.",
    ctaButton: "Register your podcast",
    ctaPreview: "View pinka.io",
  },

  builtOn: {
    eyebrow: "Infrastructure",
    heading: "Built on serious infrastructure.",
    intro:
      "We’re not building from scratch. We stand on licensed, battle-tested protocols that already move billions of euros across a regulated network — and on a rail we run in production ourselves.",
    partners: {
      monerium: {
        role: "Programmable euro",
        body: "A licensed EU electronic money institution. It issues EURe — a regulated euro on-chain under the MiCA framework. Every payment and payout runs through regulated infrastructure.",
      },
      safe: {
        role: "Custody security",
        body: "The industry standard for multisig fund management. What safeguards billions in DeFi treasuries safeguards pinka users’ funds too.",
      },
      gnosis: {
        role: "Settlement layer",
        body: "A fast, cheap EVM ecosystem optimised for stablecoin transactions. EURe moves for tiny fractions of a cent, in seconds.",
      },
      mpt: {
        role: "Payment rail",
        body: "Mint Pay Transfer — a bank-to-chain money flow with 0 % fees for the user, documented step by step and covered by invariant tests. Pinka runs on it in production: every SEPA scan travels that rail.",
      },
      wallet: {
        role: "Wallet and sign-in",
        body: "The DOMOVINA wallet holds each campaign’s account. Sign in with a passkey — Face ID or a fingerprint, no passwords and no seed phrase. Only the organiser controls the funds.",
      },
      certilia: {
        role: "Identity · eID",
        body: "Certilia provides sign-in with the Croatian eID. Only a verified person can open a campaign, and payments made while signed in carry a verified badge — a check, not a promise.",
      },
    },
    learnMore: "Learn more →",
  },

  verified: {
    eyebrow: "Verified",
    heading: "Trust you can check, not just take our word for.",
    intro:
      "Paying someone you don’t know takes trust. Pinka replaces it with two things you can verify: who the person behind the campaign is, and where the money is right now.",
    cards: {
      eid: {
        title: "Only a verified person opens a campaign",
        body: "The organiser signs in with the Croatian eID (Certilia). No verification, no campaign — it’s also the basis of our KYC/AML obligation.",
      },
      double: {
        title: "Double-checked payments",
        body: "When the eID name matches the name on the SEPA transfer, the contribution is marked “double-verified”. The name comes from the bank, not from a form field.",
      },
      onchain: {
        title: "Every euro public on-chain",
        body: "Each campaign’s account is a Safe on the Gnosis chain. Check the balance and every inflow on Gnosisscan — independently of us, with nobody’s permission.",
      },
      custody: {
        title: "We never hold the money",
        body: "The Safe is unlocked by the organiser’s passkey. Neither pinka nor anyone else can move the funds, freeze a payout or shut a campaign down.",
      },
    },
    ctaLead: "You don’t have to take our word for it.",
    ctaBody:
      " Open any campaign on pinka.io and click through to the on-chain check — you see exactly what we see.",
    ctaButton: "Browse campaigns",
  },

  transparency: {
    eyebrow: "Transparency",
    heading: "No hidden fees. Here’s how we sustain ourselves.",
    p1: "Pinka takes no cut of the funds you raise — neither mandatory nor optional. Today there is no cut on payments at all. An optional tip to the platform, added by the supporter at payment time, is **on the roadmap and not enabled yet**.",
    p2: "Our second revenue stream is **white-label**: for organisations that want their own platform under their own brand, we set it up as a packaged development-consulting service. The code is open, so you can fork it yourself — you only pay if you want us to do it.",
    closerA: "100 % of funds go to the campaign organiser.",
    closerB: "100 % transparent. 0 % surprises.",
    chartTitle: "How much of a payment reaches the organiser",
    colChannel: "Channel",
    colAmount: "of {amount}",
    rows: {
      pinka: { name: "Pinka", note: "0 % — no cut on the payment at all" },
      card: { name: "Card (Stripe EEA)", note: "1.5 % + €0.25 per transaction" },
      sepa: { name: "Bank order (HR)", note: "€0.25–0.40 fixed, paid by the sender" },
      patreon: { name: "Patreon", note: "10 % platform + payment processing" },
    },
    disclaimer:
      "Card: Stripe EEA 1.5 % + €0.25 per transaction (July 2026). Bank order: the fixed €0.25–0.40 fee classic Croatian banks (ZABA, PBZ, Erste, OTP, HPB) charge the sender — the recipient gets everything, but whoever sends a small payment pays for it. Patreon: a 10 % platform fee plus an estimate for payment processing.",
  },

  openSource: {
    eyebrow: "Open source",
    heading: "Everything on this page can be read in the code.",
    intro:
      "Transparency doesn’t stop at the chain. The app, the wallet, the contracts and this very page are public under the MIT licence — read them, check them or run them yourself.",
    repos: {
      app: {
        name: "pinka-finance/pinka-app",
        body: "the pinka app — campaigns, checkout and dashboard",
      },
      wallet: {
        name: "domovinatv/pay.domovina.ai",
        body: "DOMOVINA wallet — passkey wallet and the SEPA ↔ EURe rail",
      },
      landing: {
        name: "pinka-finance/landing",
        body: "pinka.finance — this page",
      },
      mvp: {
        name: "pinka-finance/pinka-finance-mvp",
        body: "pinka MVP — smart contracts and early experiments (not audited)",
      },
    },
    whiteLabelBadge: "White-label",
    whiteLabelTitle: "Build your own Pinka",
    whiteLabelBody:
      "Want **your own campaign platform or your own wallet under your own brand** — for an association, a parish, a club, a publication or a community? Fork it and adapt: colours, name, domain — it’s all yours.",
    consultingBody:
      "And if you’d rather **we** did it: setting it up with your branding is offered as a packaged development-consulting service — you get a turnkey platform, we handle the technical side.",
    contactCta: "Get in touch",
  },

  roadmap: {
    eyebrow: "Roadmap",
    heading: "What’s done, and what’s next.",
    intro:
      "We don’t sell the future. On the left is what already works, on the right what is still to come — and we scale when users say it’s time, not when a spreadsheet says it’s time.",
    items: {
      live: {
        q: "Shipped",
        title: "The app is live",
        body: "pinka.io works: campaigns of all five types, SEPA and on-chain payments, a permanent QR and a dedicated Safe account per campaign.",
      },
      identity: {
        q: "Shipped",
        title: "eID and public verification",
        body: "Sign-in with the Croatian eID, verified campaigns and payments, and public verification of every balance on Gnosisscan. The whole codebase is open under the MIT licence.",
      },
      pilot: {
        q: "Applications open",
        title: "Pilot with clubs and associations",
        body: "We are taking applications from clubs and associations we want to onboard by hand — setting each one up together and listening to feedback before opening wider.",
      },
      tips: {
        q: "Next",
        title: "Optional tipping",
        body: "Supporters will be able to add a small tip to the platform at payment time. The organiser still receives 100 %.",
      },
      api: {
        q: "Next",
        title: "Public API and integrations",
        body: "Platforms and organisations embed pinka directly into their own workflows.",
      },
      beyond: {
        q: "Beyond",
        title: "Cross-border and a mobile app",
        body: "Supporters from across the EU and EEA, more currencies and a native iOS/Android app. A roadmap the community helps shape.",
      },
    },
  },

  team: {
    eyebrow: "Team",
    heading: "Small team, big intent.",
    p1: "We build pinka from the kitchen table, not a conference room. Behind the project is a team that has followed Croatia’s creative and blockchain scene for years — collaborators with local creators and associations, and Monerium ecosystem users from day one.",
    p2: "We believe fee-free euro crowdfunding can be done honestly — no token, no promised yields, no “revolutionary” stories.",
    linkedin: "LinkedIn",
    hiringTitle: "Build with us.",
    hiringBody:
      "The whole codebase is open under the MIT licence — pull requests, bug reports and ideas welcome. ",
    hiringLink: "Open on GitHub →",
    portraitFounder: "Founder",
    portraitMeta: "Zagreb, Croatia",
    portraitBadge: "In production",
  },

  faq: {
    eyebrow: "FAQ",
    heading: "Quick questions, short answers.",
    wallet: {
      q: "Do I need a crypto wallet as a supporter?",
      a: "No. You pay through your bank or Revolut like any SEPA payment. No new accounts, no new apps, no talk of a “seed phrase”.",
    },
    types: {
      q: "What kinds of campaigns can I run?",
      a: "Donations, goal-based crowdfunding, ticket sales, soft tokenisation (an on-chain proof of contribution — no securities, no dividends) and group real-estate funding. You pick the type when you launch a campaign.",
    },
    regulated: {
      q: "Is pinka regulated?",
      a1: "Pinka is **not** a licensed payment service and never holds your money. We are non-custodial software: funds sit in a Safe wallet controlled solely by the organiser. The regulated functions — issuing electronic money and KYC — are performed by ",
      link: "Monerium",
      a2: ", a licensed EU electronic money institution under the MiCA framework. This page is not investment or legal advice.",
    },
    cost: {
      q: "How much does it cost?",
      a: "Nothing at the moment — neither mandatory nor optional. Creators, clubs and teams pay nothing, and there is no cut on payments. An optional tip to the platform (similar to Zeffy’s model) is **on the roadmap**. We only charge if you want **us** to set up your own platform under your own brand — that’s development consulting, not a cut of donations.",
    },
    taxes: {
      q: "What taxes apply to recipients?",
      a: "Standard taxes for the recipient’s country. Pinka generates receipts and accounting reports — the paperwork your bookkeeper actually asks for.",
    },
    custody: {
      q: "What if the organiser doesn’t withdraw right away?",
      a: "The funds sit safely on-chain under multisig control (Safe). They can be withdrawn whenever the organiser is ready — tomorrow, in a month, or in a year. Nothing expires.",
    },
    countries: {
      q: "Which countries do you support?",
      a: "Primarily the EU/EEA SEPA zone, including Croatia. Wider cross-border payments across the whole EU are on the roadmap.",
    },
    who: {
      q: "Who’s behind the project?",
      a: "Pinka is a product of ITalk d.o.o. from Zagreb — the same company behind mpt.hr and airkuna.com. Contact: ",
    },
    launch: {
      q: "Can I start a campaign already?",
      a1: "Yes. The app is live at ",
      link: "pinka.io",
      a2: " — sign in with your eID and launch a campaign. Clubs and associations that want us to onboard them by hand can apply to the pilot programme.",
    },
  },

  waitlistSection: {
    eyebrow: "Pilot programme",
    heading: "Let us onboard your club or association — by hand.",
    intro:
      "The app is open to everyone, but we want to onboard the first group of clubs, associations and creators personally: we set the campaign up together with you, prepare a printable QR and stay on the line until it all works.",
    bullet1: "We set up your first campaign personally — no technical gymnastics.",
    bullet2: "A direct line to the team for as long as the pilot runs.",
    bullet3: "No obligation — if you’d rather not wait, start right away on pinka.io.",
  },

  footer: {
    tagline: "Raise funds with a single scan. No fees. In seconds.",
    poweredBy:
      "Powered by Monerium EURe, Safe and Gnosis Chain — over the MPT rail. Made in Croatia.",
    colProduct: "Pinka",
    colResources: "Resources",
    colConnect: "Connect",
    colFamily: "Product family",
    linkApp: "Open pinka.io",
    linkHow: "How it works",
    linkFootball: "Football",
    linkPodcast: "Podcast",
    linkVerified: "Verified",
    linkTech: "Technology",
    linkOpenSource: "Open source",
    linkRoadmap: "Roadmap",
    linkFaq: "FAQ",
    linkDonations: "Who may receive donations",
    linkPrivacy: "Privacy",
    linkTerms: "Terms",
    linkSecurity: "Security",
    copyright: "© {year} pinka.finance · ITalk d.o.o.",
    imprintLead: "pinka",
    imprint:
      "is a product of ITalk d.o.o. za informacijske tehnologije · IX. Južna obala 20, 10000 Zagreb, Croatia · OIB: 54872935051 · MBS: 081042440 · EUID: HRSR.081042440 · Commercial Court in Zagreb · director: Matija Stepanić",
    legalNote:
      "Pinka is not a licensed payment service — ITalk is a non-custodial software provider, and the regulated functions (issuing electronic money, KYC) are performed by a licensed issuer, Monerium (EMI / MiCA EMT). Campaign funds are held by the organiser’s Safe wallet, not by pinka. This page is not investment or legal advice.",
    newsletter: "Newsletter",
    emailPlaceholder: "you@example.com",
    subscribe: "Subscribe",
    newsletterSuccess: "Thanks — we’ll be in touch when we launch.",
    errorRetry: "Please try again.",
    errorNetwork: "The network is currently unavailable.",
  },

  form: {
    legend: "Who are you?",
    roleError: "Pick one option.",
    required: "required",
    emailLabel: "Email",
    emailPlaceholder: "you@example.com",
    nameLabel: "Name",
    namePlaceholder: "Marin",
    submit: "Send application",
    submitting: "Saving…",
    errorGeneric: "Something went wrong. Please try again.",
    errorNetwork: "The network is down right now. Try again in a few seconds.",
    privacyNote:
      "Your data stays with us. We don’t share it, sell it or send spam. ",
    privacyLink: "Privacy policy",
    successTitle: "Application received. ✓",
    successBody:
      "We’ve sent a confirmation to {email}. We’ll be in touch shortly — in the meantime, feel free to explore pinka.io.",
    roles: {
      donor: {
        label: "Supporter",
        description: "I want to support campaigns, projects and organisations.",
      },
      creator: {
        label: "Club / association / creator",
        description: "I run a campaign and receive funds (e.g. a football club).",
      },
      investor: {
        label: "Investor / Partner",
        description: "I follow the project from a fund or partnership.",
      },
      media: {
        label: "Media / Community",
        description: "I write about the project or cover the scene.",
      },
    },
    donor: {
      interestsLabel: "What would you like to support?",
      interestsPlaceholder: "e.g. local associations, creators, projects, clubs…",
      interestsHint: "Optional — it helps us prioritise the pilot.",
    },
    creator: {
      orgNameLabel: "Campaign / organisation name",
      linkLabel: "Web or social",
      linkPlaceholder: "https://… or @handle",
      audienceLabel: "Community size",
      audiencePlaceholder: "e.g. ~3,000 followers / members",
      typeLabel: "Type",
      typePlaceholder: "Choose…",
      typeKreator: "Creator / individual",
      typeNeprofit: "Non-profit organisation",
      typeFirma: "Company",
      typeDrugo: "Other",
    },
    investor: {
      fundNameLabel: "Fund / company name",
      fundLinkLabel: "Web",
      fundLinkPlaceholder: "https://…",
      typesLabel: "Type of investment / collaboration",
    },
    media: {
      publicationLabel: "Publication name",
      coverageLabel: "Type of coverage",
      coveragePlaceholder: "e.g. article, interview, newsletter mention…",
    },
  },

  dialog: {
    title: "Apply to the pilot.",
    description:
      "We’ll get back to you within a few days to arrange the setup. No spam.",
    close: "Close",
  },

  validation: {
    emailInvalid: "Enter a valid email.",
    nameRequired: "A name is required.",
    linkRequired: "A web or social link is required.",
    linkInvalid: "Enter a URL or handle (e.g. https://… or @handle).",
    typeRequired: "Pick a type.",
    fundLinkRequired: "Web is required.",
    fundLinkInvalid: "Enter a valid web URL.",
    investTypesMin: "Pick at least one option.",
    publicationRequired: "A publication name is required.",
  },

  donations: {
    seoTitle: "Who may receive donations in Croatia",
    seoDesc:
      "Associations, foundations, individuals and companies — who may collect funds, when a permit is required, when an invoice is required, and how it is taxed. An overview with sources.",
    eyebrow: "Legal framework",
    title: "Who may receive donations in Croatia",
    intro:
      "Fundraising in Croatia is not the same for everyone. Associations, individuals and companies each follow different rules, and one law expressly forbids something that is routine elsewhere in the world. This is the overview we put together for ourselves while building pinka — we are publishing it because we could not find one.",
    updated: "Verified 8 August 2026.",
    disclaimerTitle: "This is not legal advice",
    disclaimerBody:
      "This is a factual overview with links to the legislation, not legal or tax advice. For your specific situation, ask a lawyer or a tax adviser. Every claim carries its source so you can check it yourself.",

    matrixTitle: "Quick overview",
    matrixIntro:
      "A cross-section of who receives and why. Details follow below; each row has its own section.",
    colRecipient: "Recipient",
    colPurpose: "Purpose",
    colAllowed: "Allowed?",
    colNeeds: "What it takes",
    yes: "yes",
    no: "no",
    conditional: "conditional",
    rows: {
      assocOwn: {
        recipient: "Association or foundation",
        purpose: "its own activity — fees, equipment, renovation, projects",
        needs: "a statute covering the purpose, the organisation's account, non-profit accounting",
      },
      assocHum: {
        recipient: "Association or foundation",
        purpose: "humanitarian aid, continuously through the year",
        needs: "permanent-collector status — a decision from the competent office",
      },
      anyAction: {
        recipient: "Anyone",
        purpose: "a humanitarian action for a specific beneficiary",
        needs: "a permit before starting, a separate account, max 90 days, a final report",
      },
      selfFamily: {
        recipient: "A natural person",
        purpose: "for themselves, a partner or a relative to the 2nd degree",
        needs: "forbidden as a humanitarian action — see the explanation below",
      },
      publicAction: {
        recipient: "A person in need",
        purpose: "their own needs, a vulnerable group",
        needs: "a publicly published dedicated account and demonstrable need",
      },
      health: {
        recipient: "A natural person",
        purpose: "health needs not covered by insurance",
        needs: "payment to the recipient's or the institution's account, with documentation",
      },
      company: {
        recipient: "A company or sole trader",
        purpose: "support for the business",
        needs: "allowed, but what is received is revenue and is taxed",
      },
      sponsorship: {
        recipient: "Anyone",
        purpose: "in exchange for something — logo, visibility, promotion",
        needs: "that is sponsorship: invoice and VAT",
      },
      equity: {
        recipient: "Anyone",
        purpose: "in exchange for an ownership stake or interest",
        needs: "HANFA authorisation (ECSP) — see below",
      },
    },

    banTitle: "The prohibition most people don't know about",
    banBody:
      "The 2023 Humanitarian Aid Act expressly forbids a natural person from organising a humanitarian action **for themselves, a spouse or partner, or a relative up to and including the second degree**.",
    banQuote:
      "\u201cA natural person may not be the organiser of a humanitarian action if they are collecting humanitarian aid for their own needs, the needs of a spouse or common-law partner, a life or informal life partner, a relative in the direct line or a relative in the collateral line up to and including the second degree of kinship.\u201d",
    banSource: "Humanitarian Aid Act, NN 156/23, art. 23",
    banConsequence:
      "In other words: a \u201chelp me pay for my treatment\u201d campaign run by the person themselves or by their sibling is **not permitted** as a humanitarian action in Croatia. Collecting without a permit carries a fine — from €2,650 to €6,630 for a legal entity.",
    banAlternativesTitle: "What is permitted instead",
    banAlt1:
      "**A publicly announced action** — tax law recognises an action serving a public-benefit purpose for a vulnerable group, where the need is unambiguous, with the dedicated account of the person in need publicly published. No permit required.",
    banAlt2:
      "**Health needs** — donations for treatment insurance does not cover, paid to the recipient's or the institution's account.",
    banAlt3:
      "**Have an association or someone outside that family circle organise the action**, with a permit from the competent office.",

    taxTitle: "When what is received becomes taxable",
    taxIntro:
      "For a natural person, a donation is not income only if it was collected in one of the recognised ways. It is not about the amount or the channel, but the legal basis.",
    taxSafe: "Not income",
    taxSafe1: "collected in a **humanitarian action** under the law, i.e. with a permit",
    taxSafe2:
      "collected in a **publicly announced action** — public-benefit purpose, vulnerable group, publicly published account",
    taxSafe3: "a **donation for health needs**, paid to the account with proper documentation",
    taxRisk: "Becomes taxable",
    taxRisk1: "anything outside those bases",
    taxRisk2:
      "**unspent funds** — if what was collected is not spent on the stated purpose, the surplus counts as taxable income",
    taxSource: "Income Tax Act, art. 8 para. 1 point 5",

    invoiceTitle: "When an invoice is required",
    invoiceIntro:
      "The rule is simple: **is there something in return?** If the supporter gets something for their money, it is no longer a donation.",
    invoiceCol1: "Donation",
    invoiceCol2: "Sponsorship",
    invoiceRow1: "Consideration",
    invoiceRow1a: "none",
    invoiceRow1b: "yes — logo, visibility, promotion",
    invoiceRow2: "Invoice",
    invoiceRow2a: "no",
    invoiceRow2b: "mandatory",
    invoiceRow3: "VAT",
    invoiceRow3a: "a cash donation is outside VAT",
    invoiceRow3b: "charged",
    invoiceRow4: "For the giver",
    invoiceRow4a: "deductible up to 2 % of prior-year revenue",
    invoiceRow4b: "a promotion cost, with no percentage cap",
    invoiceMore:
      "The same applies to the **reward model**: if the supporter receives a shirt, an album or a ticket, that is a supply for consideration — invoice, VAT and fiscalisation.",
    ticketsNote:
      "**Tickets and VAT.** Selling tickets is an economic activity, including for an association. Above €40,000 of annual turnover VAT registration follows, and from 1 January 2026 VAT payers issue and receive e-invoices.",

    equityTitle: "Stakes and loans are a different story",
    equityBody:
      "The European crowdfunding regulation **does not apply** to the donation or reward model, nor where the project owner is a consumer. But as soon as an **ownership stake or interest** is offered, HANFA authorisation is required. That is why pinka does not intermediate in stakes or loans.",
    equitySource: "Regulation (EU) 2020/1503 · Croatian implementing act, NN 144/21",

    pinkaTitle: "How pinka applies this",
    pinkaIntro:
      "The rules above are not just text — they are built into the campaign creation form on pinka.io.",
    pinka1:
      "**Recipient type is the first question.** Association, foundation, institution, natural person or company — the rest of the form follows from it.",
    pinka2:
      "**A donation to a natural person requires a legal basis.** You choose between a publicly announced action, a humanitarian action with a permit reference, or health needs.",
    pinka3:
      "**Collecting for yourself or close family as a humanitarian action is blocked.** The form refuses to submit and explains the alternatives.",
    pinka4:
      "**Contextual warnings** — taxability of a donation to a company, the invoice obligation for tickets, humanitarian action deadlines, and what happens to unspent funds.",
    pinkaNote:
      "Pinka is a technical provider: funds never pass through us, they go straight to the recipient's account. Responsibility for the legal basis and the tax treatment stays with the campaign organiser.",
    pinkaCta: "Start a campaign",

    sourcesTitle: "Sources",
    sourcesNote:
      "Every claim on this page was checked against primary sources. The full internal analysis, with further detail and open questions, is public in the repository.",
    sourceRepo: "See the full analysis in the repository",
  },
  legal: {
    backHome: "← Back home",
    updated: "Last updated: 8 August 2026.",
    privacy: {
      eyebrow: "Privacy",
      title: "Privacy Policy",
      whoTitle: "Who we are",
      whoA1:
        "Pinka is a product of **ITalk d.o.o. za informacijske tehnologije**, IX. Južna obala 20, 10000 Zagreb, Croatia (OIB: 54872935051), which is also the controller of the data collected on this site. Contact: ",
      whoA2:
        ". The same company is behind mpt.hr and airkuna.com.",
      collectTitle: "What we collect",
      collect1: "**Email address** — when you sign up to the waitlist or newsletter.",
      collect2: "**Name** — optional, if you choose to share it.",
      collect3:
        "**Role-dependent data** — depending on whether you’re a supporter, creator/organisation, investor or media (e.g. organisation name, web link).",
      collect4:
        "**Technical data** — a hash of your IP address (sha-256; we don’t store the raw IP) and the user-agent string, solely to detect form abuse.",
      whyTitle: "Why we collect it",
      whyBody:
        "To contact you when we’re ready for the pilot or public launch. To prioritise development based on the profile of those interested (more creators? more investors?). To prevent automated bot sign-ups.",
      shareTitle: "Who we don’t pass it to",
      shareBody:
        "We don’t sell, license or exchange your data with third parties for marketing. We use Resend (email infrastructure provider, EU/US under Standard Contractual Clauses) to send transactional mail, and Cloudflare (hosting and the sign-up database). Both have their own data processing agreements (DPAs).",
      rightsTitle: "Your rights",
      rightsA1:
        "Under GDPR you can request access, rectification, erasure or portability of your data. Email ",
      rightsA2: " and we’ll respond within 30 days.",
      cookiesTitle: "Cookies",
      cookiesBody:
        "We currently use no analytics or tracking cookies. If we add them before launch, we’ll update this policy and add a consent banner in line with the ePrivacy Directive.",
    },
    terms: {
      eyebrow: "Terms",
      title: "Terms of Service",
      prelaunchTitle: "What is live, and what is in preparation",
      prelaunchBody:
        "The app is live at **pinka.io** — campaigns, SEPA and on-chain payments, eID verification and payouts all run in production. pinka.finance is an informational page and the entry point to the pilot programme. Features marked as “on the roadmap” (public API, wider cross-border payments, mobile app) have not shipped yet and are subject to change.",
      noAdviceTitle: "No financial advice",
      noAdviceBody:
        "Nothing on this page is financial, tax, legal or investment advice. We don’t offer investment products or guarantee returns. Contributions and donations are not investments. Pinka is not a licensed payment service: ITalk is a non-custodial software provider, campaign funds are held by the organiser’s Safe wallet, and the regulated functions are performed by a licensed electronic money issuer (Monerium).",
      noTokenTitle: "No token",
      noTokenBody:
        "Pinka has no crypto token. No airdrop, no pre-sale, no ICO. If you see anything claiming otherwise — it’s not authentic.",
      securityTitle: "Security issues",
      securityA1: "If you find a security vulnerability, reach out to ",
      securityA2: " in line with the ",
      securityLink2: "SECURITY.md",
      securityA3: " policy.",
      lawTitle: "Governing law",
      lawBody:
        "Croatian law, jurisdiction of the competent courts in Zagreb. If any provision is invalid, the rest remains in force.",
    },
  },
};

export const messages: Record<Locale, Messages> = { hr, en };
