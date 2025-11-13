import React from "react";
import { ShieldCheck } from "lucide-react";
import { Button } from "../ui/button";

const YourMoveSection: React.FC = () => {
  return (
    <section className="bg-gray-400/5 px-4 mx-auto pt-12">
      {/* <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[32px] border border-[#1f3e32] bg-gradient-to-br from-[#0b1f17] via-[#06100c] to-[#030606] shadow-[0_28px_68px_rgba(0,0,0,0.35)]"> */}
      <div className="flex mx-auto max-w-[1100px]">
        <div className="grid w-full gap-6 lg:grid-cols-2">
          <div className="flex h-full flex-col gap-6 rounded-3xl p-8 text-start border border-[#C49A43] bg-[#C49A43]/5">
            <div className="flex flex-col gap-4">
              <h3 className="text-[28px] font-bold leading-tight text-[#C49A43] sm:text-[32px] lg:text-[34px]">
                60-Day "Testosterone Rescue" Guarantee
              </h3>
              <p className="text-base leading-relaxed text-[#272727] sm:text-lg">
                Get baseline labs. Try 60 days. Retest. If testosterone doesn't
                increase measurably—full refund. No questions.
              </p>
            </div>
            <div className="rounded-2xl bg-[#C49A43]/5 p-5 sm:p-6 border border-[#C49A43]/15">
              <p className="text-base font-semibold leading-relaxed text-[#C49A43] sm:text-lg">
                Zero risk. The only way you lose is if you jump to TRT without
                trying natural optimization first.
              </p>
            </div>
          </div>
          <div className="flex h-full flex-col gap-6 rounded-[14px] p-8 text-start border border-[#C49A43] bg-[#C49A43]/5">
            <div className="flex flex-col gap-4">
              <h2 className="text-3xl font-bold leading-tight text-[#C49A43] sm:text-[38px]">
                Your Move.
              </h2>
              <p className="text-base leading-relaxed text-[#272727]/85 sm:text-lg">
                You're researching TRT because 380 ng/dL isn't working—even if
                your doctor says it's "normal."
              </p>
              <p className="text-base leading-relaxed text-[#272727]/85 sm:text-lg">
                <strong>Two choices:</strong> Accept pharmaceutical dependency
                for life... or rescue natural production first.
              </p>
              <p className="text-base leading-relaxed text-[#272727]/85 sm:text-lg">
                Most men never need TRT once they remove the cortisol block.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-4 py-8">
        <a href="#buy" className="mx-auto w-fit">
          <Button className="w-full rounded-full bg-[#C49A43] py-6 font-bold text-white transition hover:bg-[#A26524] hover:text-white hover:cursor-pointer">
            RESCUE MY TESTOSTERONE NOW →
          </Button>
        </a>
        <p className="text-center text-sm font-medium leading-relaxed text-[#110E06]">
          <strong>Stop accepting decline. Start optimizing naturally.</strong>
        </p>
      </div>
    </section>
  );
};

export default YourMoveSection;
