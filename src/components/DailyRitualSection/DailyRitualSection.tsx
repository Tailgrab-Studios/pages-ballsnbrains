import React from "react";
import { Button } from "../ui/button";
import { FaCoffee, FaClock, FaChartLine } from "react-icons/fa";

interface TimelineMilestone {
  period: string;
  detail: string;
}

const StepCard: React.FC<{ number: number; title: string }> = ({
  number,
  title,
}) => {
  const icons = [FaCoffee, FaClock, FaChartLine, FaClock];
  const IconComponent = icons[number - 1];

  return (
    <div className="group">
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start sm:items-center bg-gray-50 rounded-lg px-4 sm:px-6 py-5 sm:py-6 hover:bg-gray-100 transition-all duration-300 hover:shadow-md">
        {/* Step Number with Icon */}
        <div className="relative flex-shrink-0">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-3 border-[#C49A43] bg-gradient-to-br from-[#C49A43] to-[#e9aa2d] flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300">
            <span className="text-white font-bold text-xl sm:text-2xl">
              {number}
            </span>
          </div>
          {/* Icon overlay */}
          <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-1.5 shadow-md border border-gray-200">
            <IconComponent className="text-[#C49A43] text-sm" />
          </div>
        </div>

        {/* Title */}
        <div className="flex-1 min-w-0">
          <p className="text-gray-800 font-bold text-base sm:text-lg leading-snug group-hover:text-[#C49A43] transition-colors duration-300">
            {title}
          </p>
        </div>
      </div>
    </div>
  );
};

const DailyRitualSection: React.FC = () => {
  const steps = [
    {
      stepNumber: 1,
      title: "Take 1 capsule of Ultimate Ball Fuel",
    },
    {
      stepNumber: 2,
      title: "Take 2 capsules of Ultimate Mind Pump",
    },
    {
      stepNumber: 3,
      title: "Take with food and water in the morning",
    },
    {
      stepNumber: 4,
      title: "Watch testosterone rescue itself over 1-4 weeks",
    },
  ];

  const timelineMilestones: TimelineMilestone[] = [
    { period: "Day 1", detail: "Energy without jitters" },
    { period: "Day 3-4", detail: "Morning erections return" },
    { period: "Day 6", detail: "Body composition changing" },
    { period: "Day 8", detail: "Retest labs—expect 15-46% increase" },
    { period: "Day 12", detail: "Full optimization" },
  ];

  const TimelineMobile: React.FC = () => (
    <div className="relative lg:hidden">
      <div
        className="absolute left-6 top-10 bottom-0 w-0.5 bg-gradient-to-b from-[#C49A43] via-[#C49A43]/50 to-transparent"
        aria-hidden="true"
      />
      <div className="space-y-8">
        {timelineMilestones.map((milestone) => (
          <div key={milestone.period} className="relative pl-16">
            <div className="absolute left-0 top-1 w-12 h-12 rounded-full border-2 border-[#C49A43] bg-white shadow-md flex items-center justify-center z-10">
              <div className="w-2 h-2 rounded-full bg-[#C49A43]" />
            </div>
            <div className="bg-white rounded-lg border border-gray-200 px-5 py-5 shadow-sm hover:shadow-md transition-shadow">
              <p className="text-[#C49A43] text-xs font-semibold uppercase tracking-wider mb-1.5">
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
      <div className="px-3">
        {/* Timeline container with line on top */}
        <div className="relative pb-6">
          {/* Horizontal line */}
          <div className="absolute top-3 left-0 right-0 h-1 bg-gradient-to-r from-[#C49A43]/20 via-[#C49A43] to-[#C49A43]/20" />

          {/* Circles container */}
          <div className="relative flex justify-between">
            {timelineMilestones.map(() => (
              <div key={Math.random()} className="flex flex-col items-center">
                <div className="w-6 h-6 rounded-full border-3 border-[#C49A43] bg-white shadow-md" />
              </div>
            ))}
          </div>
        </div>

        {/* Cards below the line */}
        <div className="flex justify-between gap-4">
          {timelineMilestones.map((milestone) => (
            <div key={milestone.period} className="flex-1">
              {/* Period label */}
              <p className="text-[#C49A43] text-xs font-bold uppercase tracking-wider text-center mb-3">
                {milestone.period}
              </p>

              {/* Content card */}
              <div className="bg-white rounded-lg border border-gray-300 px-5 py-6 shadow-sm hover:shadow-md hover:border-[#C49A43] transition-all min-h-[140px] flex flex-col items-center justify-center relative">
                {/* Decorative dots */}
                <div className="absolute top-3 left-4 flex gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#C49A43]/30" />
                  <div className="w-1.5 h-1.5 rounded-full bg-[#C49A43]/50" />
                  <div className="w-1.5 h-1.5 rounded-full bg-[#C49A43]/30" />
                </div>

                <p className="text-gray-700 text-sm font-medium text-center leading-relaxed">
                  {milestone.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-12 lg:mb-16">
          <h2 className="text-[#C49A43] text-2xl sm:text-3xl lg:text-[33px] font-bold leading-tight max-w-[592px] mx-auto">
            Simple Daily System <br></br>(Takes 30 Seconds)
          </h2>
        </div>

        {/* Steps Section */}
        <div className="mt-12 max-w-2xl mx-auto px-4">
          <div className="space-y-3 sm:space-y-4">
            {steps.map((step) => (
              <StepCard
                key={step.stepNumber}
                number={step.stepNumber}
                title={step.title}
              />
            ))}
          </div>
        </div>

        {/* Timeline Section */}
        <div className="mt-16 sm:mt-20 lg:mt-24">
          <div className="text-center mb-8 sm:mb-10 lg:mb-12">
            <h3 className="text-gray-800 text-lg sm:text-xl font-bold uppercase">
              Timeline:
            </h3>
          </div>
          <TimelineMobile />
          <TimelineDesktop />
        </div>

        {/* CTA Button */}
        <div className="animate-fade-in [--animation-delay:1200ms] w-full max-w-[400px] mx-auto mt-16 sm:mt-20">
          <a href="#buy">
            <Button className="w-full hover:cursor-pointer bg-gradient-to-r from-[#C49A43] to-[#e9aa2d] hover:from-[#b8862e] hover:to-[#d99d28] rounded-[46px] border-2 border-solid border-[#C49A43] px-8 py-6 transition-all shadow-lg hover:shadow-xl">
              <span className="font-bold text-white text-sm md:text-base text-center tracking-[0] whitespace-nowrap">
                START RESCUE NOW →
              </span>
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default DailyRitualSection;
