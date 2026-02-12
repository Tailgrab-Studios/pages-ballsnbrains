import { MoveRight } from "lucide-react";

import logo from "@/assets/images/logo-balls-black.svg";

type ComparisonKey =
  | "optimizesTestosterone"
  | "lowersCortisol"
  | "sustainedEnergy"
  | "clinicalDoses"
  | "tastesGreat"
  | "guarantee"
  | "replacesProducts";

interface ComparisonAttribute {
  label: string;
  key: ComparisonKey;
}

interface ComparisonRow {
  brand: string;
  brandImage?: string;
  optimizesTestosterone: string;
  lowersCortisol: string;
  sustainedEnergy: string;
  clinicalDoses: string;
  tastesGreat: string;
  guarantee: string;
  replacesProducts: string;
  isHighlight?: boolean;
}

const comparisonAttributes: ComparisonAttribute[] = [
  { label: "Optimizes Testosterone", key: "optimizesTestosterone" },
  { label: "Lowers Cortisol", key: "lowersCortisol" },
  { label: "Sustained Energy (6-8 hrs)", key: "sustainedEnergy" },
  { label: "Clinical Doses", key: "clinicalDoses" },
  { label: "Tastes Great", key: "tastesGreat" },
  { label: "365-Day Guarantee", key: "guarantee" },
  { label: "Replaces Multiple Products", key: "replacesProducts" },
];

const comparisonRows: ComparisonRow[] = [
  {
    brand: "Balls & Brains™",
    brandImage: logo,
    optimizesTestosterone: "✅ Yes (15-46% increase)",
    lowersCortisol: "✅ Yes (up to 27.9%)",
    sustainedEnergy: "✅ Yes",
    clinicalDoses: "✅ Yes",
    tastesGreat: "✅ Premium coffee taste",
    guarantee: "✅ Yes",
    replacesProducts: "✅ Yes (coffee + 5-10 supplements)",
    isHighlight: true,
  },
  {
    brand: "Regular Coffee",
    optimizesTestosterone: "❌ No (suppresses it)",
    lowersCortisol: "❌ No (spikes it 20-30%)",
    sustainedEnergy: "❌ No (2-3 hr crash)",
    clinicalDoses: "N/A",
    tastesGreat: "✅ Yes",
    guarantee: "N/A",
    replacesProducts: "❌ No",
  },
  {
    brand: "Other Mushroom Coffee",
    optimizesTestosterone: "❌ No",
    lowersCortisol: "⚠️ Minimal",
    sustainedEnergy: "⚠️ Gentler but not optimized",
    clinicalDoses: "❌ Often underdosed",
    tastesGreat: "❌ Often earthy/bitter",
    guarantee: "⚠️ Varies",
    replacesProducts: "⚠️ Replaces coffee only",
  },
  {
    brand: "Testosterone Pills",
    optimizesTestosterone: "⚠️ Sometimes (if taken separately)",
    lowersCortisol: "⚠️ Only if Ashwagandha included",
    sustainedEnergy: "❌ No energy benefit",
    clinicalDoses: "⚠️ Varies by brand",
    tastesGreat: "❌ Pills (no taste)",
    guarantee: "⚠️ Varies",
    replacesProducts: "❌ No (still need coffee)",
  },
];

export const ComparisonTable = () => {
  return (
    <>
      <div className="text-[15px] box-border caret-transparent leading-[27px] text-center mb-5 md:text-base md:leading-[28.8px] md:mb-8">
        <h2 className="text-neutral-900 text-[34px] font-bold box-border caret-transparent leading-[44px] md:leading-8">
          What Makes{" "}
          <b className="text-blue-500 font-black box-border caret-transparent leading-[44px] md:leading-8">
            Balls &amp; Brains
          </b>{" "}
          Better?
        </h2>
      </div>

      {/* Mobile View (< 768px) */}
      <div className="md:hidden flex items-center justify-end gap-2 mb-2 text-gray-500 text-sm font-medium animate-pulse [--animation-duration:50ms] [--animation-delay:100ms]">
        <span>Swipe</span>
        <MoveRight className="w-4 h-4" />
      </div>
      <div className="md:hidden flex w-full border border-gray-200 rounded-lg overflow-hidden shadow-lg bg-white">
        {/* Sticky Hero Column (Balls and Brains) */}
        <div className="w-1/2 min-w-[50%] z-20 flex flex-col shadow-[4px_0_12px_-2px_rgba(0,0,0,0.1)]">
          {/* Header */}
          <div className="bg-[#C49A43] text-white p-4 h-24 flex items-center justify-center text-center font-bold text-lg leading-tight">
            <img className="w-full max-w-[162px]" src={logo} alt="Balls and Brains" />
          </div>
          {/* Rows */}
          <div className="flex-1 bg-black text-white flex flex-col">
            {comparisonAttributes.map((attr, i) => (
              <div
                key={attr.key}
                className={`flex-1 p-4 flex flex-col justify-center items-center text-center min-h-[100px] ${
                  i !== comparisonAttributes.length - 1
                    ? "border-b border-gray-800"
                    : ""
                }`}
              >
                <span className="text-[10px] uppercase tracking-wider text-gray-400 mb-1 font-bold">
                  {attr.label}
                </span>
                <span className="font-bold text-[#C49A43] text-xs leading-5">
                  {comparisonRows[0][attr.key]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Scrollable Competitors */}
        <div className="w-1/2 min-w-[50%] overflow-x-auto snap-x snap-mandatory flex custom-scrollbar">
          {comparisonRows.slice(1).map((row) => (
            <div
              key={row.brand}
              className="min-w-full snap-start flex flex-col border-r border-gray-100 last:border-r-0"
            >
              {/* Header */}
              <div className="bg-gray-100 text-gray-800 p-4 h-24 flex items-center justify-center text-center font-bold text-sm leading-tight border-b border-gray-200">
                {row.brand}
              </div>
              {/* Rows */}
              <div className="flex-1 bg-white flex flex-col">
                {comparisonAttributes.map((attr, i) => (
                  <div
                    key={attr.key}
                    className={`flex-1 p-4 flex flex-col justify-center items-center text-center min-h-[100px] ${
                      i !== comparisonAttributes.length - 1
                        ? "border-b border-gray-100"
                        : ""
                    }`}
                  >
                    <span className="text-[10px] uppercase tracking-wider text-gray-400 mb-1 font-bold">
                      {attr.label}
                    </span>
                    <span className="text-gray-700 text-xs font-medium leading-5">
                      {row[attr.key]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Desktop View (>= 768px) */}
      <div className="hidden md:block mt-12">
        <div className="grid grid-cols-5 relative w-full">
          {/* Column Headers (Left Legend) */}
          <div className="col-span-1 flex flex-col">
            <div className="h-24"></div>
            {comparisonAttributes.map((attr) => (
              <div
                key={attr.key}
                className="h-24 flex items-center px-2 font-bold text-gray-400 text-xs uppercase tracking-wider border-b border-gray-200 last:border-0"
              >
                {attr.label}
              </div>
            ))}
          </div>

          {/* Brand Columns */}
          {comparisonRows.map((row, index) => {
            const isHero = row.isHighlight ?? index === 0;

            return (
              <div
                key={row.brand}
                className={`col-span-1 flex flex-col relative ${
                  isHero ? "z-10" : "z-0"
                }`}
              >
                {/* Hero Background Wrapper */}
                {isHero && (
                  <div className="absolute inset-0 -top-6 -bottom-6 bg-black rounded-xl shadow-2xl pointer-events-none">
                    <div className="absolute top-0 left-0 right-0 h-32 bg-[#C49A43] rounded-t-xl"></div>
                  </div>
                )}

                {/* Brand Header */}
                <div
                  className={`h-24 flex items-center justify-center text-center px-2 font-bold text-sm lg:text-base leading-tight relative ${
                    isHero
                      ? "text-white items-center"
                      : "bg-gray-50 text-gray-900 border-b border-gray-200"
                  }`}
                >
                  {isHero ? (
                    <span className="z-10">
                      <img src={row.brandImage} alt={row.brand} />
                    </span>
                  ) : (
                    <span>{row.brand}</span>
                  )}
                </div>

                {/* Values */}
                {comparisonAttributes.map((attr) => (
                  <div
                    key={attr.key}
                    className={`h-24 flex items-center justify-center text-center px-3 text-xs leading-5 font-semibold relative ${
                      isHero
                        ? "text-[#C49A43] border-b border-gray-800 last:border-0"
                        : "text-gray-600 border-b border-gray-100 last:border-0"
                    }`}
                  >
                    {row[attr.key]}
                  </div>
                ))}

                {/* Hero Bottom Label */}
                {isHero && (
                  <div className="absolute -bottom-6 left-0 right-0 h-6 flex items-center justify-center" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};
