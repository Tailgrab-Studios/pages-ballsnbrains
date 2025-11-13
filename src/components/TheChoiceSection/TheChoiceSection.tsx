import React from "react";
import { CheckCircle, XCircle } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type PathCard = {
  id: string;
  pathLabel: string;
  headline: string;
  tagline?: string;
  priceLabel: string;
  priceNote?: string;
  bullets: string[];
  icon: LucideIcon;
  accentColor: string;
  backgroundClass: string;
  isPreferred?: boolean;
};

const pathCards: PathCard[] = [
  {
    id: "trt",
    pathLabel: "PATH 1",
    headline: "TRT",
    tagline: "Pharmaceutical Dependency",
    priceLabel: "$300-500/month",
    priceNote: "forever",
    bullets: [
      "Weekly injections",
      "Testicular atrophy, infertility",
      "Natural production shut down permanently",
      "Can never stop",
    ],
    icon: XCircle,
    accentColor: "#cc3737",
    backgroundClass: "bg-white",
  },
  {
    id: "natural",
    pathLabel: "PATH 2",
    headline: "Natural Optimization",
    tagline: "Natural Rescue",
    priceLabel: "$49.99/month",
    bullets: [
      "One morning scoop",
      "Supports natural function",
      "60-day guarantee",
      "Try BEFORE pharmaceutical intervention",
    ],
    icon: CheckCircle,
    accentColor: "#1f7a3f",
    backgroundClass: "bg-[#f7fbf7]",
    isPreferred: true,
  },
];

const TheChoiceSection: React.FC = () => {
  return (
    <section className="bg-[#585858]/5 py-12 sm:py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-[#101010] text-3xl md:text-[40px] font-bold leading-tight">
            The Choice: Pharmaceutical{" "}
            <span className="text-[#cc3737]">Dependency</span> Or{" "}
            <span className="text-[#1f7a3f]">Natural Rescue</span>?
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {pathCards.map((card) => {
            const Icon = card.icon;

            return (
              <article
                key={card.id}
                className={`relative flex h-full flex-col gap-6 rounded-3xl border-2 p-8 shadow-[0_18px_40px_rgba(0,0,0,0.08)] ${card.backgroundClass}`}
                style={{ borderColor: card.accentColor }}
              >
                {card.isPreferred && (
                  <span className="absolute right-6 top-6 rounded-full bg-[#125642] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white">
                    Recommended
                  </span>
                )}

                <header className="space-y-2 text-left">
                  <p
                    className="text-xs font-semibold uppercase tracking-[0.35em]"
                    style={{ color: card.accentColor }}
                  >
                    {card.pathLabel}
                  </p>
                  <h3 className="text-2xl md:text-[28px] font-bold text-[#0f2f26]">
                    {card.headline}
                  </h3>
                  {card.tagline && (
                    <p
                      className="text-sm font-semibold uppercase tracking-[0.18em]"
                      style={{ color: card.accentColor }}
                    >
                      {card.tagline}
                    </p>
                  )}
                  <p
                    className="mt-4 text-[26px] font-extrabold text-[#0f2f26]"
                    style={{ color: card.accentColor }}
                  >
                    {card.priceLabel}
                    {card.priceNote && (
                      <span className="ml-1 text-base font-semibold uppercase text-[#6b6b6b]">
                        {card.priceNote}
                      </span>
                    )}
                  </p>
                </header>

                <ul className="space-y-3 text-left">
                  {card.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-base leading-relaxed"
                    >
                      <Icon
                        aria-hidden="true"
                        className="mt-0.5 h-5 w-5 flex-shrink-0"
                        strokeWidth={2.2}
                        style={{ color: card.accentColor }}
                      />
                      <span className="text-[#1f1f1f]">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <p className="mt-10 text-center text-base md:text-lg font-semibold text-[#272727]">
          Even if you need TRT eventually, try this first. Most men never do.
        </p>
      </div>
    </section>
  );
};

export default TheChoiceSection;
