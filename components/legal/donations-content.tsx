"use client";

import Link from "next/link";
import { AlertTriangle, Check, X, Info, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n, Rich } from "@/lib/i18n";

const DOC_URL =
  "https://github.com/pinka-finance/landing/blob/main/docs/pravni-okvir-primanja-sredstava.md";

// Redoslijed redaka matrice; `allow` boja i ikonu, `needs` je tekst desno.
const ROWS = [
  { key: "assocOwn", allow: "yes" },
  { key: "assocHum", allow: "cond" },
  { key: "anyAction", allow: "cond" },
  { key: "selfFamily", allow: "no" },
  { key: "publicAction", allow: "cond" },
  { key: "health", allow: "yes" },
  { key: "company", allow: "cond" },
  { key: "sponsorship", allow: "yes" },
  { key: "equity", allow: "no" },
] as const;

export function DonationsContent() {
  const { t } = useI18n();
  return (
    <article className="container-content max-w-3xl">
      <p className="eyebrow">{t("donations.eyebrow")}</p>
      <h1 className="mt-4 text-display-md">{t("donations.title")}</h1>
      <p className="mt-3 text-sm text-inkMuted">{t("donations.updated")}</p>
      <p className="mt-6 text-lg leading-relaxed text-inkSoft">{t("donations.intro")}</p>

      <Callout tone="neutral" icon={<Info className="h-4 w-4" aria-hidden />}>
        <p className="font-medium text-ink">{t("donations.disclaimerTitle")}</p>
        <p className="mt-1">{t("donations.disclaimerBody")}</p>
      </Callout>

      {/* ── Matrica ── */}
      <Section title={t("donations.matrixTitle")}>
        <p>{t("donations.matrixIntro")}</p>
        <div className="-mx-1 mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-ink/10 text-left text-xs uppercase tracking-wider text-inkMuted">
                <th scope="col" className="pb-2 pr-3 font-medium">{t("donations.colRecipient")}</th>
                <th scope="col" className="pb-2 pr-3 font-medium">{t("donations.colPurpose")}</th>
                <th scope="col" className="pb-2 pr-3 font-medium">{t("donations.colAllowed")}</th>
                <th scope="col" className="pb-2 font-medium">{t("donations.colNeeds")}</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.key} className="border-b border-ink/8 align-top">
                  <th scope="row" className="py-3 pr-3 text-left font-medium text-ink">
                    {t(`donations.rows.${r.key}.recipient`)}
                  </th>
                  <td className="py-3 pr-3 text-inkSoft">
                    {t(`donations.rows.${r.key}.purpose`)}
                  </td>
                  <td className="py-3 pr-3 whitespace-nowrap">
                    <Allow value={r.allow} />
                  </td>
                  <td className="py-3 text-inkSoft">{t(`donations.rows.${r.key}.needs`)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* ── Zabrana iz čl. 23 ── */}
      <Section title={t("donations.banTitle")}>
        <p>
          <Rich>{t("donations.banBody")}</Rich>
        </p>
        <blockquote className="my-4 border-l-2 border-coral/50 pl-4 text-inkSoft italic">
          {t("donations.banQuote")}
          <footer className="mt-2 text-xs not-italic text-inkMuted">
            {t("donations.banSource")}
          </footer>
        </blockquote>
        <Callout tone="warn" icon={<AlertTriangle className="h-4 w-4" aria-hidden />}>
          <Rich>{t("donations.banConsequence")}</Rich>
        </Callout>
        <p className="mt-5 font-medium text-ink">{t("donations.banAlternativesTitle")}</p>
        <ul>
          <li><Rich>{t("donations.banAlt1")}</Rich></li>
          <li><Rich>{t("donations.banAlt2")}</Rich></li>
          <li><Rich>{t("donations.banAlt3")}</Rich></li>
        </ul>
      </Section>

      {/* ── Porez ── */}
      <Section title={t("donations.taxTitle")}>
        <p>{t("donations.taxIntro")}</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-forest/25 bg-forest/[0.04] p-4">
            <p className="flex items-center gap-1.5 text-sm font-medium text-forest">
              <Check className="h-4 w-4" aria-hidden /> {t("donations.taxSafe")}
            </p>
            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-inkSoft">
              <li><Rich>{t("donations.taxSafe1")}</Rich></li>
              <li><Rich>{t("donations.taxSafe2")}</Rich></li>
              <li><Rich>{t("donations.taxSafe3")}</Rich></li>
            </ul>
          </div>
          <div className="rounded-lg border border-rust/30 bg-rust/[0.04] p-4">
            <p className="flex items-center gap-1.5 text-sm font-medium text-rust">
              <X className="h-4 w-4" aria-hidden /> {t("donations.taxRisk")}
            </p>
            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-inkSoft">
              <li><Rich>{t("donations.taxRisk1")}</Rich></li>
              <li><Rich>{t("donations.taxRisk2")}</Rich></li>
            </ul>
          </div>
        </div>
        <p className="mt-3 text-xs text-inkMuted">{t("donations.taxSource")}</p>
      </Section>

      {/* ── Račun ── */}
      <Section title={t("donations.invoiceTitle")}>
        <p>
          <Rich>{t("donations.invoiceIntro")}</Rich>
        </p>
        <div className="-mx-1 mt-4 overflow-x-auto">
          <table className="w-full min-w-[420px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-ink/10 text-left text-xs uppercase tracking-wider text-inkMuted">
                <th scope="col" className="pb-2 pr-3 font-medium" />
                <th scope="col" className="pb-2 pr-3 font-medium">{t("donations.invoiceCol1")}</th>
                <th scope="col" className="pb-2 font-medium">{t("donations.invoiceCol2")}</th>
              </tr>
            </thead>
            <tbody>
              {([1, 2, 3, 4] as const).map((n) => (
                <tr key={n} className="border-b border-ink/8 align-top">
                  <th scope="row" className="py-2.5 pr-3 text-left font-medium text-ink">
                    {t(`donations.invoiceRow${n}`)}
                  </th>
                  <td className="py-2.5 pr-3 text-inkSoft">{t(`donations.invoiceRow${n}a`)}</td>
                  <td className="py-2.5 text-inkSoft">{t(`donations.invoiceRow${n}b`)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4">
          <Rich>{t("donations.invoiceMore")}</Rich>
        </p>
        <Callout tone="neutral" icon={<Info className="h-4 w-4" aria-hidden />}>
          <Rich>{t("donations.ticketsNote")}</Rich>
        </Callout>
      </Section>

      {/* ── Equity ── */}
      <Section title={t("donations.equityTitle")}>
        <p>
          <Rich>{t("donations.equityBody")}</Rich>
        </p>
        <p className="mt-2 text-xs text-inkMuted">{t("donations.equitySource")}</p>
      </Section>

      {/* ── Kako pinka primjenjuje ── */}
      <Section title={t("donations.pinkaTitle")}>
        <p>{t("donations.pinkaIntro")}</p>
        <ul>
          <li><Rich>{t("donations.pinka1")}</Rich></li>
          <li><Rich>{t("donations.pinka2")}</Rich></li>
          <li><Rich>{t("donations.pinka3")}</Rich></li>
          <li><Rich>{t("donations.pinka4")}</Rich></li>
        </ul>
        <p className="mt-4 text-sm text-inkMuted">{t("donations.pinkaNote")}</p>
        <Button asChild size="lg" className="mt-5">
          <a href="https://pinka.io/dashboard/new" target="_blank" rel="noopener noreferrer">
            {t("donations.pinkaCta")}
          </a>
        </Button>
      </Section>

      {/* ── Izvori ── */}
      <Section title={t("donations.sourcesTitle")}>
        <p>{t("donations.sourcesNote")}</p>
        <p className="mt-3">
          <a
            href={DOC_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="link inline-flex items-center gap-1"
          >
            {t("donations.sourceRepo")}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </a>
        </p>
      </Section>

      <p className="mt-12">
        <Link href="/" className="link">
          {t("legal.backHome")}
        </Link>
      </p>
    </article>
  );
}

function Allow({ value }: { value: "yes" | "no" | "cond" }) {
  const { t } = useI18n();
  if (value === "yes") {
    return (
      <span className="inline-flex items-center gap-1 text-forest">
        <Check className="h-3.5 w-3.5" aria-hidden /> {t("donations.yes")}
      </span>
    );
  }
  if (value === "no") {
    return (
      <span className="inline-flex items-center gap-1 font-medium text-rust">
        <X className="h-3.5 w-3.5" aria-hidden /> {t("donations.no")}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-inkMuted">
      <AlertTriangle className="h-3.5 w-3.5" aria-hidden /> {t("donations.conditional")}
    </span>
  );
}

function Callout({
  tone,
  icon,
  children,
}: {
  tone: "neutral" | "warn";
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div
      className={
        "mt-5 flex gap-3 rounded-lg border p-4 text-sm leading-relaxed " +
        (tone === "warn"
          ? "border-rust/30 bg-rust/[0.04] text-inkSoft"
          : "border-ink/10 bg-sand/60 text-inkSoft")
      }
    >
      <span className={tone === "warn" ? "mt-0.5 text-rust" : "mt-0.5 text-inkMuted"}>{icon}</span>
      <div>{children}</div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="font-display text-2xl tracking-tight text-ink">{title}</h2>
      <div className="mt-3 space-y-3 text-inkSoft leading-relaxed [&_a.link]:text-coral [&_a.link]:underline-offset-2 [&_a.link:hover]:underline [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2">
        {children}
      </div>
    </section>
  );
}
