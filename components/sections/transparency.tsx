"use client";

import { motion } from "framer-motion";
import { SectionReveal } from "@/components/section-reveal";
import { cn } from "@/lib/utils";
import { useI18n, Rich } from "@/lib/i18n";
import {
  cardFee,
  sepaFeeMax,
  retainedPct,
  PLATFORM_FEE_PCT,
  COMPARISON_AMOUNTS,
} from "@/lib/fees";

// Patreon's cut = platform fee on top of payment processing, so the card rate
// applies to the underlying charge. The processing part is an estimate and the
// disclaimer says so; the platform fee itself comes from the airKUNA SSOT.
const patreonFee = (amount: number) => amount * PLATFORM_FEE_PCT + cardFee(amount);

// Every number here is derived from lib/fees.ts — never hard-code a rate.
const platforms = [
  { key: "pinka", fee: () => 0, accent: "coral" },
  { key: "card", fee: cardFee, accent: "neutral" },
  { key: "sepa", fee: sepaFeeMax, accent: "neutral" },
  { key: "patreon", fee: patreonFee, accent: "neutral" },
] as const;

export function Transparency() {
  const { t, locale } = useI18n();
  const tag = locale === "hr" ? "hr-HR" : "en-GB";
  const pct = new Intl.NumberFormat(tag, { maximumFractionDigits: 1 });
  const cur = new Intl.NumberFormat(tag, {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  });

  const rows = platforms.map((p) => ({
    ...p,
    cells: COMPARISON_AMOUNTS.map((a) => retainedPct(a, p.fee(a))),
  }));

  return (
    <section
      id="transparency"
      className="section-padding bg-sand"
      aria-labelledby="transparency-heading"
    >
      <div className="container-content">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-10 lg:gap-16 items-start">
          <SectionReveal className="max-w-xl">
            <span className="eyebrow">{t("transparency.eyebrow")}</span>
            <h2 id="transparency-heading" className="mt-4 text-display-lg">
              {t("transparency.heading")}
            </h2>
            <div className="mt-6 space-y-5 text-lg text-inkSoft leading-relaxed">
              <p>
                <Rich>{t("transparency.p1")}</Rich>
              </p>
              <p>
                <Rich>{t("transparency.p2")}</Rich>
              </p>
              <p className="font-display text-xl text-ink">
                {t("transparency.closerA")}
                <br />
                {t("transparency.closerB")}
              </p>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.1}>
            <div className="rounded-lg border border-ink/8 bg-white/80 p-5 sm:p-7">
              <p className="text-xs uppercase tracking-wider text-inkMuted">
                {t("transparency.chartTitle")}
              </p>

              {/* Four amounts side by side: the fixed fee is invisible at €100
                  and brutal at €1. Cell fill doubles as the bar chart. */}
              <div className="mt-5 -mx-1 overflow-x-auto">
                <table className="w-full min-w-[380px] border-collapse text-sm">
                  <caption className="sr-only">{t("transparency.chartTitle")}</caption>
                  <thead>
                    <tr>
                      <th scope="col" className="pb-2 pr-2 text-left text-xs font-medium text-inkMuted">
                        {t("transparency.colChannel")}
                      </th>
                      {COMPARISON_AMOUNTS.map((a) => (
                        <th
                          key={a}
                          scope="col"
                          className="pb-2 px-1 text-right text-xs font-medium text-inkMuted whitespace-nowrap"
                        >
                          {t("transparency.colAmount", { amount: cur.format(a) })}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((p, i) => (
                      <tr key={p.key} className="border-t border-ink/8">
                        <th scope="row" className="py-2.5 pr-2 text-left align-middle font-normal">
                          <span
                            className={cn(
                              "block text-sm font-medium",
                              p.accent === "coral" ? "text-coral" : "text-ink"
                            )}
                          >
                            {t(`transparency.rows.${p.key}.name`)}
                          </span>
                          <span className="mt-0.5 block text-[11px] leading-snug text-inkMuted">
                            {t(`transparency.rows.${p.key}.note`)}
                          </span>
                        </th>
                        {p.cells.map((value, j) => (
                          <td key={j} className="px-1 py-2.5 align-middle">
                            <Cell
                              percent={value}
                              display={`${pct.format(value)} %`}
                              accent={p.accent}
                              delay={i * 0.05 + j * 0.03}
                            />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="mt-5 text-xs text-inkMuted leading-relaxed">
                {t("transparency.disclaimer")}
              </p>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}

// A number cell whose background fill is proportional to the retained share —
// the table reads as a heatmap without needing a separate chart.
function Cell({
  percent,
  display,
  accent,
  delay,
}: {
  percent: number;
  display: string;
  accent: "coral" | "neutral";
  delay: number;
}) {
  return (
    <div className="relative overflow-hidden rounded-md bg-ink/[0.04]">
      <motion.span
        aria-hidden
        initial={{ width: 0 }}
        whileInView={{ width: `${percent}%` }}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, margin: "-40px" }}
        className={cn(
          "absolute inset-y-0 left-0 rounded-md",
          accent === "coral" ? "bg-coral/25" : "bg-ink/12"
        )}
      />
      <span
        className={cn(
          "relative block px-1.5 py-1.5 text-right text-[13px] font-medium tabular-nums",
          accent === "coral" ? "text-coral" : "text-ink"
        )}
      >
        {display}
      </span>
    </div>
  );
}
