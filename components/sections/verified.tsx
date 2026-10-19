"use client";

import { IdCard, BadgeCheck, Link2, KeyRound, ArrowUpRight } from "lucide-react";
import { SectionReveal } from "@/components/section-reveal";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";

// Everything here already ships in the app (Certilia eID gate, double-verified
// badge, per-campaign Safe on Gnosisscan) — the landing had been silent on it.
const cards = [
  { icon: IdCard, key: "eid" },
  { icon: BadgeCheck, key: "double" },
  { icon: Link2, key: "onchain" },
  { icon: KeyRound, key: "custody" },
] as const;

export function Verified() {
  const { t } = useI18n();
  return (
    <section
      id="provjereno"
      className="section-padding bg-sand relative overflow-x-clip"
      aria-labelledby="verified-heading"
    >
      <div className="container-content relative">
        <SectionReveal className="max-w-3xl">
          <span className="eyebrow">{t("verified.eyebrow")}</span>
          <h2 id="verified-heading" className="mt-4 text-display-lg">
            {t("verified.heading")}
          </h2>
          <p className="mt-5 text-lg text-inkSoft">{t("verified.intro")}</p>
        </SectionReveal>

        <div className="mt-12 sm:mt-14 grid sm:grid-cols-2 gap-4 sm:gap-5">
          {cards.map((c, i) => {
            const Icon = c.icon;
            return (
              <SectionReveal
                key={c.key}
                delay={i * 0.06}
                className="card-base bg-white/80 hover:bg-white hover:shadow-soft border-ink/8"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-md bg-teal/10 text-teal mb-5">
                  <Icon className="h-5 w-5" aria-hidden />
                </div>
                <h3 className="text-lg font-display tracking-tight text-ink">
                  {t(`verified.cards.${c.key}.title`)}
                </h3>
                <p className="mt-1.5 text-inkSoft leading-relaxed">
                  {t(`verified.cards.${c.key}.body`)}
                </p>
              </SectionReveal>
            );
          })}
        </div>

        <SectionReveal
          delay={0.15}
          className="mt-10 sm:mt-12 flex flex-col gap-5 rounded-lg border border-teal/20 bg-teal/[0.04] p-6 sm:p-8 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="max-w-2xl text-inkSoft leading-relaxed">
            <span className="font-display text-lg text-ink">{t("verified.ctaLead")}</span>
            {t("verified.ctaBody")}
          </p>
          <Button asChild size="lg" variant="outline" className="shrink-0">
            <a href="https://pinka.io" target="_blank" rel="noopener noreferrer">
              {t("verified.ctaButton")}
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </Button>
        </SectionReveal>
      </div>
    </section>
  );
}
