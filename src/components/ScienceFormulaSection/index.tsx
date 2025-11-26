import React from "react";

import { Button } from "../ui/button";
import { FaLock, FaHeart, FaCheckDouble } from "react-icons/fa";

interface LevelDetails {
  label: string;
  title: string;
  summary?: string;
  points?: string[];
}

interface TimelineMilestone {
  period: string;
  detail: string;
}

const levels: LevelDetails[] = [
  {
    label: "LEVEL 1",
    title: "Eliminate Cortisol Block",
    summary:
      "🍄 10-Mushroom Complex = Stress adaptation without HPG axis suppression",
  },
  {
    label: "LEVEL 2",
    title: "Reactivate HPG Axis",
    points: [
      "💪 Tongkat Ali = Amplifies LH signal",
      "💪 Tribulus & Horny Goat Weed = Increases testicular sensitivity",
      " 💪 Comprehensive Adaptogens = Removes cortisol brake",
      "Result: Testosterone increases 15-46%",
    ],
  },
  {
    label: "LEVEL 3",
    title: "Block T-to-Estrogen Conversion",
    summary: "🛡️ Zinc + Chaga = Aromatase inhibition",
  },
];

const timelineMilestones: TimelineMilestone[] = [
  { period: "Day 1-2", detail: "⚡ Cortisol stabilizing" },
  {
    period: "Day 3-4",
    detail: "🌅 Morning erections returning",
  },
  {
    period: "Day 6-8",
    detail: "📈 Testosterone measurably increased",
  },
  {
    period: "Day 7-14",
    detail: "🚀 Full optimization",
  },
];

const LevelCard: React.FC<
  LevelDetails & { level: number; isCenter?: boolean }
> = ({ label, title, summary, points, level, isCenter }) => {
  const icons = [FaLock, FaHeart, FaCheckDouble];
  const IconComponent = icons[level - 1] || FaLock;

  return (
    <div
      className={`relative transition-all duration-300 ${
        isCenter
          ? "bg-white shadow-lg scale-105 lg:scale-110"
          : "bg-white shadow-md hover:shadow-lg hover:scale-102"
      } rounded-xl p-6 sm:p-8`}
    >
      {/* Ícone */}
      <div
        className={`text-4xl mb-4 ${
          isCenter ? "text-[#C49A43]" : "text-[#C49A43]"
        }`}
      >
        <IconComponent />
      </div>

      <p className="text-[#C49A43] text-xs font-extrabold uppercase tracking-[0.2em] mb-2">
        {label}
      </p>
      <h3 className="text-gray-800 text-xl sm:text-2xl font-bold leading-tight mb-4">
        {title}
      </h3>
      {summary && (
        <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
          {summary}
        </p>
      )}
      {points && (
        <ul className="space-y-3">
          {points.map((point) => (
            <li
              key={point}
              className="text-gray-700 text-sm sm:text-base leading-relaxed flex items-start gap-2"
            >
              <span className="text-[#C49A43] font-bold mt-1">✓</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const TimelineMobile: React.FC = () => (
  <div className="relative lg:hidden">
    <div
      className="absolute left-[21px] top-1 bottom-1 w-1 bg-gradient-to-b from-[#C49A43] to-[#C49A43]/30"
      aria-hidden="true"
    />
    <div className="space-y-8">
      {timelineMilestones.map((milestone) => (
        <div key={milestone.period} className="relative pl-16">
          <span
            aria-hidden="true"
            className="absolute left-[12px] top-2 flex h-7 w-7 items-center justify-center rounded-full border-3 border-[#C49A43] bg-white shadow-md z-10"
          >
            <span className="h-3 w-3 rounded-full bg-[#C49A43]" />
          </span>
          <div className="rounded-lg border-2 border-[#C49A43] bg-white px-5 py-4 shadow-md hover:shadow-lg transition-all">
            <p className="text-[#C49A43] text-sm font-bold uppercase tracking-[0.1em] mb-1">
              {milestone.period}
            </p>
            <p className="text-gray-700 text-sm font-medium leading-relaxed">
              {milestone.detail}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const TimelineDesktop: React.FC = () => (
  <div className="hidden lg:block">
    <div className="flex justify-between gap-4 lg:gap-2">
      {timelineMilestones.map((milestone, index) => (
        <div
          key={milestone.period}
          className="flex-1 flex flex-col items-center text-center gap-3"
        >
          <p className="text-[#C49A43] text-sm font-bold uppercase tracking-[0.1em] whitespace-nowrap">
            {milestone.period}
          </p>
          <div className="flex w-full items-center gap-2">
            {index !== 0 && (
              <span
                className="h-1 flex-1 bg-gradient-to-r from-[#C49A43] to-[#C49A43]/30"
                aria-hidden="true"
              />
            )}
            <span
              aria-hidden="true"
              className="relative flex h-8 w-8 items-center justify-center rounded-full border-3 border-[#C49A43] bg-white shadow-md flex-shrink-0"
            >
              <span className="h-3 w-3 rounded-full bg-[#C49A43]" />
            </span>
            {index !== timelineMilestones.length - 1 && (
              <span
                className="h-1 flex-1 bg-gradient-to-r from-[#C49A43]/30 to-[#C49A43]"
                aria-hidden="true"
              />
            )}
          </div>
          <div className="rounded-lg border-2 border-[#C49A43] bg-white px-5 py-5 shadow-md hover:shadow-lg transition-all w-full h-full">
            <p className="text-gray-700 text-sm font-medium leading-relaxed">
              {milestone.detail}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const ScienceFormulaSection: React.FC = () => (
  <section className="bg-gray-50 py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
    <div className="max-w-[1100px] mx-auto">
      <div className="text-center mb-10 sm:mb-14 max-w-[762px] mx-auto">
        <h2 className="text-[#C49A43] text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight mb-4">
          The Science: HPG Axis Rescue System
        </h2>
        <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
          Three defense levels work in sequence to unlock sustainable
          testosterone production and keep estrogen conversion in check.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
        {levels.map((level, index) => (
          <LevelCard
            key={level.label}
            {...level}
            level={index + 1}
            isCenter={index === 1}
          />
        ))}
      </div>

      <div className="mt-16 sm:mt-20">
        <div className="text-center mb-8 sm:mb-12">
          <h3 className="text-gray-800 text-2xl sm:text-3xl font-bold uppercase mb-2">
            Your Transformation Timeline
          </h3>
          <p className="text-gray-600 text-sm sm:text-base">
            Track your progress week by week
          </p>
        </div>
        <TimelineMobile />
        <TimelineDesktop />
      </div>

      <div className="animate-fade-in [--animation-delay:1200ms] w-full max-w-[400px] mx-auto mt-12">
        <a href="#buy">
          <Button className="w-full hover:cursor-pointer bg-gradient-to-r from-[#C49A43] to-[#e9aa2d] hover:from-[#b8862e] hover:to-[#d99d28] rounded-[46px] border-2 border-solid border-[#C49A43] px-8 py-6 transition-colors">
            <span className="font-bold text-white text-sm md:text-base text-center tracking-[0] whitespace-nowrap">
              YES! RESCUE MY TESTOSTERONE NOW →
            </span>
          </Button>
        </a>
      </div>
    </div>
  </section>
);

export default ScienceFormulaSection;
