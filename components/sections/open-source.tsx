"use client";

import { Github, ExternalLink, Mail } from "lucide-react";
import { SectionReveal } from "@/components/section-reveal";
import { Button } from "@/components/ui/button";
import { useI18n, Rich } from "@/lib/i18n";

// Same repo list the app shows on pinka.io/kako-radi — keep the two in sync.
const REPOS = [
  { key: "app", url: "https://github.com/pinka-finance/pinka-app" },
  { key: "wallet", url: "https://github.com/domovinatv/pay.domovina.ai" },
  { key: "landing", url: "https://github.com/pinka-finance/landing" },
  { key: "mvp", url: "https://github.com/pinka-finance/pinka-finance-mvp" },
] as const;

const CONTACT_MAILTO =
  "mailto:hello@pinka.finance?subject=Vlastita%20platforma%20(white-label)";

export function OpenSource() {
  const { t } = useI18n();
  return (
    <section
      id="otvoreni-kod"
      className="section-padding bg-cream"
      aria-labelledby="opensource-heading"
    >
      <div className="container-content">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-10 lg:gap-16 items-start">
          <SectionReveal className="max-w-xl">
            <span className="eyebrow">{t("openSource.eyebrow")}</span>
            <h2 id="opensource-heading" className="mt-4 text-display-lg">
              {t("openSource.heading")}
            </h2>
            <p className="mt-5 text-lg text-inkSoft leading-relaxed">
              {t("openSource.intro")}
            </p>

            <ul className="mt-8 space-y-3">
              {REPOS.map((r) => (
                <li key={r.key}>
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-3 rounded-lg border border-ink/8 bg-white/60 px-4 py-3 transition-colors hover:border-ink/20 hover:bg-white focus-ring"
                  >
                    <Github className="mt-0.5 h-4 w-4 shrink-0 text-inkMuted" aria-hidden />
                    <span className="min-w-0">
                      <span className="block font-mono text-xs font-medium text-ink group-hover:underline">
                        {t(`openSource.repos.${r.key}.name`)}
                      </span>
                      <span className="mt-0.5 block text-sm text-inkMuted">
                        {t(`openSource.repos.${r.key}.body`)}
                      </span>
                    </span>
                    <ExternalLink
                      className="ml-auto mt-0.5 h-3.5 w-3.5 shrink-0 text-inkMuted"
                      aria-hidden
                    />
                  </a>
                </li>
              ))}
            </ul>
          </SectionReveal>

          <SectionReveal delay={0.1}>
            <div className="rounded-lg border border-coral/20 bg-coral/[0.04] p-6 sm:p-8">
              <span className="inline-flex items-center rounded-full bg-coral/10 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider text-coral">
                {t("openSource.whiteLabelBadge")}
              </span>
              <h3 className="mt-3 font-display text-2xl tracking-tight text-ink">
                {t("openSource.whiteLabelTitle")}
              </h3>
              <p className="mt-3 text-inkSoft leading-relaxed">
                <Rich>{t("openSource.whiteLabelBody")}</Rich>
              </p>
              <p className="mt-3 text-inkSoft leading-relaxed">
                <Rich>{t("openSource.consultingBody")}</Rich>
              </p>
              <Button asChild size="lg" className="mt-6">
                <a href={CONTACT_MAILTO}>
                  <Mail className="h-4 w-4" aria-hidden />
                  {t("openSource.contactCta")}
                </a>
              </Button>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
