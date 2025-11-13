import React from "react";
import { AlertTriangle, Package } from "lucide-react";
import { Button } from "../ui/button";
import bgBalls from "@/assets/images/bg-balls.webp";

const LimitedInventoryAlert: React.FC = () => {
  return (
    <section
      className="bg-[#141414] py-12 sm:py-16 px-4"
      style={{
        backgroundImage: `linear-gradient(rgba(20, 20, 20, 0.85), rgba(20, 20, 20, 0.85)), url(${bgBalls})`,
        backgroundSize: "cover",
        backgroundPosition: "top",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="mx-auto max-w-[1100px] overflow-hidden rounded-3xl border border-white/40 p-[1px]">
        <div className="h-full w-full rounded-[calc(1.5rem-1px)] p-6 sm:p-10">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4 text-center sm:text-left">
              <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:justify-start">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#C49A43]/10">
                  <AlertTriangle
                    aria-hidden="true"
                    className="h-6 w-6 text-[#C49A43]"
                    strokeWidth={2.2}
                  />
                </span>
                <p className="text-xs font-semibold uppercase text-white">
                  Limited Inventory
                </p>
              </div>
              <h2 className="text-3xl font-bold leading-tight text-[#C49A43] sm:text-[34px]">
                Premium ingredients are difficult to source. Quantities are
                limited every month.
              </h2>
              <p className="text-base leading-relaxed text-[#C5C5C5] sm:text-lg">
                Sold out{" "}
                <span className="text-white font-semibold">
                  3 times in the last 6 months
                </span>
                . Current inventory:
                <span className="ml-2 inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-[#E63946] to-[#9c230d]/50 px-3 py-1 text-sm font-semibold text-white">
                  <Package className="h-4 w-4" aria-hidden="true" /> Running low
                </span>
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="p-5 text-left text-sm text-white border border-white/25 rounded-[8px] bg-white/5">
                <p className="text-white text-xs font-semibold uppercase">
                  Why the waitlist forms
                </p>
                <p className="mt-2 text-base text-[#C5C5C5]">
                  Each batch is produced in small runs to keep potency high and
                  sourcing ethical.
                </p>
              </div>
              <div className="p-5 text-left text-sm text-white border border-white/25 rounded-[8px] bg-white/5">
                <p className="text-white text-xs font-semibold uppercase">
                  Your moment
                </p>
                <p className="mt-2 text-base text-[#C5C5C5]">
                  If you want to experience natural optimization before
                  committing to TRT, now is the time to act.
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center gap-4">
              <a href="#buy" className="w-full sm:w-auto">
                <Button className="w-full rounded-full bg-[#C49A43] py-6 font-bold text-white transition hover:bg-[#A26524] hover:text-white hover:cursor-pointer">
                  RESCUE MY TESTOSTERONE NOW →
                </Button>
              </a>
              <p className="max-w-xl text-center text-sm font-medium text-[#C5C5C5] sm:text-left">
                If you're ready to try natural optimization before TRT—act now.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LimitedInventoryAlert;
