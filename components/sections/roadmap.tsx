"use client";

import { Check } from "lucide-react";
import { SectionReveal } from "@/components/section-reveal";
import { cn } from "@/lib/utils";
import { useI18n } from "@/lib/i18n";

type MilestoneState = "done" | "next" | "future";

type MilestoneData = {
  id: string;
  quarter: string;
  title: string;
  body: string;
  state: MilestoneState;
};

// The app shipped, so the timeline reads shipped → under way → next rather
// than a list of future quarters. Keep `done` items first.
const milestoneKeys = [
  { key: "live", state: "done" as const },
  { key: "identity", state: "done" as const },
  { key: "pilot", state: "next" as const },
  { key: "tips", state: "future" as const },
  { key: "api", state: "future" as const },
  { key: "beyond", state: "future" as const },
];

const labelTone: Record<MilestoneState, string> = {
  done: "text-teal",
  next: "text-coral-700",
  future: "text-inkMuted",
};

export function Roadmap() {
  const { t } = useI18n();
  const milestones: MilestoneData[] = milestoneKeys.map((m) => ({
    id: m.key,
    quarter: t(`roadmap.items.${m.key}.q`),
    title: t(`roadmap.items.${m.key}.title`),
    body: t(`roadmap.items.${m.key}.body`),
    state: m.state,
  }));

  return (
    <section
      id="roadmap"
      className="section-padding bg-cream"
      aria-labelledby="roadmap-heading"
    >
      <div className="container-content">
        <SectionReveal className="max-w-3xl">
          <span className="eyebrow">{t("roadmap.eyebrow")}</span>
          <h2 id="roadmap-heading" className="mt-4 text-display-lg">
            {t("roadmap.heading")}
          </h2>
          <p className="mt-5 text-lg text-inkSoft">{t("roadmap.intro")}</p>
        </SectionReveal>

        {/* Desktop horizontal timeline */}
        <div className="hidden lg:block mt-16 relative">
          <div aria-hidden className="absolute left-0 right-0 top-9 h-px bg-ink/10" />
          <ol className="grid grid-cols-6 gap-3 relative">
            {milestones.map((m, i) => (
              <SectionReveal key={m.id} delay={i * 0.06}>
                <Milestone {...m} />
              </SectionReveal>
            ))}
          </ol>
        </div>

        {/* Mobile vertical timeline */}
        <ol className="lg:hidden mt-12 space-y-6 relative">
          <span aria-hidden className="absolute left-3.5 top-2 bottom-2 w-px bg-ink/10" />
          {milestones.map((m, i) => (
            <SectionReveal key={m.id} delay={i * 0.04}>
              <li className="relative pl-12">
                <Dot state={m.state} className="absolute left-0 top-1" />
                <p
                  className={cn(
                    "text-xs font-medium uppercase tracking-wider",
                    labelTone[m.state]
                  )}
                >
                  {m.quarter}
                </p>
                <h3 className="mt-1 font-display text-xl tracking-tight">{m.title}</h3>
                <p className="mt-1 text-inkSoft leading-relaxed">{m.body}</p>
              </li>
            </SectionReveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Dot({ state, className }: { state: MilestoneState; className?: string }) {
  return (
    <span
      className={cn(
        "z-10 flex h-7 w-7 items-center justify-center rounded-full border-2",
        state === "done"
          ? "border-teal bg-teal"
          : state === "next"
            ? "border-coral bg-cream"
            : "border-ink/20 bg-cream",
        className
      )}
      aria-hidden
    >
      {state === "done" ? (
        <Check className="h-3.5 w-3.5 text-cream" strokeWidth={3} />
      ) : (
        <span
          className={cn(
            "h-2 w-2 rounded-full",
            state === "next" ? "bg-coral" : "bg-ink/30"
          )}
        />
      )}
    </span>
  );
}

function Milestone({ quarter, title, body, state }: MilestoneData) {
  return (
    <li className="relative">
      <Dot state={state} className="relative mx-auto" />
      <div className="mt-5 text-center">
        <p
          className={cn(
            "text-xs font-medium uppercase tracking-wider",
            labelTone[state]
          )}
        >
          {quarter}
        </p>
        <h3 className="mt-1 font-display text-lg tracking-tight">{title}</h3>
        <p className="mt-1.5 text-sm text-inkSoft leading-relaxed">{body}</p>
      </div>
    </li>
  );
}
