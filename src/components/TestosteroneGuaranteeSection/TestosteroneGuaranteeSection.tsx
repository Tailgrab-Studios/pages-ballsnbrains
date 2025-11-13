import React from "react";
import { ShieldCheck } from "lucide-react";

const TestosteroneGuaranteeSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-[#f2f9f4] px-4 py-14 sm:py-16">
      <div
        className="pointer-events-none absolute inset-x-0 -top-24 h-52 bg-gradient-to-b from-[#d7f0dd] to-transparent opacity-80"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-4xl overflow-hidden rounded-[32px] border border-[#b8d7bf] bg-white/90 shadow-[0_32px_70px_rgba(20,60,36,0.12)] backdrop-blur-sm">
        <div
          className="absolute -right-24 -top-24 h-48 w-48 rounded-full bg-[#125642]/5"
          aria-hidden="true"
        />
        <div
          className="absolute -left-28 bottom-0 h-40 w-40 rounded-full bg-[#125642]/10"
          aria-hidden="true"
        />
        <div className="relative flex flex-col gap-8 p-8 sm:p-12">
          <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-4 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#125642]/10 text-[#125642]">
              <ShieldCheck
                aria-hidden="true"
                className="h-7 w-7"
                strokeWidth={2.1}
              />
            </span>
            <h2 className="text-[30px] font-bold leading-tight text-[#0f3026] sm:text-[38px]">
              60-Day "Testosterone Rescue" Guarantee
            </h2>
            <p className="text-base leading-relaxed text-[#1f392f]/85 sm:text-lg">
              Get baseline labs. Try 60 days. Retest. If testosterone doesn't
              increase measurably—full refund. No questions.
            </p>
          </div>

          <div className="rounded-3xl border border-[#c3e0c9] bg-gradient-to-r from-[#ecf7ef] via-white to-[#ecf7ef] p-6 text-center sm:p-8">
            <p className="text-base font-semibold leading-relaxed text-[#125642] sm:text-lg">
              Zero risk. The only way you lose is if you jump to TRT without
              trying natural optimization first.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestosteroneGuaranteeSection;
