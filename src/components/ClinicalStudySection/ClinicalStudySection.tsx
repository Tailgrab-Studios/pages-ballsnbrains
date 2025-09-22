import React, { useEffect, useRef, useState } from "react";
import LazyImage from "../LazyImage/LazyImage";
import eurofins from "../../assets/images/icons/eurofins.avif";
import check from "../../assets/images/icons/checkmark-cientific-section.svg";
import waveBackground from "../../assets/images/backgrounds/grun-wave-1.svg";

interface StatItem {
  value: string;
  description: string;
}

interface VerificationItem {
  text: string;
}

const ClinicalStudySection: React.FC = () => {
  const [isCountUpLoaded, setIsCountUpLoaded] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const hasAnimatedRef = useRef(false);

  const stats: StatItem[] = [
    { value: "+36.7%", description: "Increase in energy after 3 cycles" },
    {
      value: "+83.3%",
      description: "Increase in satisfaction with menstrual cycle",
    },
    {
      value: "+40.6%",
      description: "Improvement in perceived hormone imbalance",
    },
    { value: "+27.2%", description: "Improvement in mood rating" },
  ];

  const verificationItems: VerificationItem[] = [
    { text: "Verified nutrient label accuracy" },
    { text: "Non-GMO (PCR tested)" },
    { text: "No detectable glyphosate (tested <0.01 mg/kg)" },
    { text: "Screened for 4 heavy metals" },
    { text: "Screened for bacteria, yeast, and mold" },
  ];

  useEffect(() => {
    // Load CountUp.js script dynamically
    const loadCountUpScript = () => {
      if (typeof window !== "undefined" && !isCountUpLoaded) {
        const script = document.createElement("script");
        script.src =
          "https://cdnjs.cloudflare.com/ajax/libs/countup.js/1.9.3/countUp.min.js";
        script.onload = () => setIsCountUpLoaded(true);
        document.head.appendChild(script);
      }
    };

    loadCountUpScript();

    return () => {
      // Cleanup if needed
    };
  }, [isCountUpLoaded]);

  useEffect(() => {
    if (!isCountUpLoaded || !sectionRef.current || hasAnimatedRef.current)
      return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimatedRef.current) {
            hasAnimatedRef.current = true;

            const animateStats = () => {
              const statElements =
                document.querySelectorAll(".grun-stat-number");
              statElements.forEach((el) => {
                const text = el.textContent?.trim() || "";
                const match = text.match(/([+-]?[\d,.]+)%?/);
                if (!match) return;

                const rawValue = match[1].replace(/,/g, "");
                const value = parseFloat(rawValue);

                const options = {
                  useEasing: true,
                  useGrouping: true,
                  separator: ",",
                  decimal: ".",
                  prefix: text.includes("+")
                    ? "+"
                    : text.includes("-")
                    ? "-"
                    : "",
                  suffix: text.includes("%") ? "%" : "",
                };

                // @ts-expect-error - CountUp is loaded dynamically
                const countUp = new CountUp(
                  el,
                  0,
                  Math.abs(value),
                  value % 1 !== 0 ? 1 : 0,
                  2,
                  options
                );
                countUp.start();
              });
            };

            // Small delay to ensure DOM is ready
            setTimeout(animateStats, 100);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isCountUpLoaded]);

  return (
    <div
      ref={sectionRef}
      className="bg-[#ffe5a5] relative overflow-hidden"
      style={{ backgroundColor: "#ffe5a5 !important" }}
    >
      <div className="bg-[#ffe5a5] w-full">
        <LazyImage
          src={waveBackground}
          className="w-full"
          alt="Decorative wave background"
          width={1440}
          height={77}
        />
      </div>

      <div className="bg-[#ffe5a5] shopify-section grun">
        <div className="max-w-6xl mx-auto px-5 py-10 md:px-6 md:py-16">
          <h1 className="text-center text-4xl md:text-5xl font-bold text-black mb-5 md:mb-6">
            The Science Behind{" "}
            <span className="text-[#639d3d] block md:inline">
              Bom Dia GLP-1
            </span>
          </h1>

          <p className="text-center text-lg md:text-xl font-bold text-black mb-12 md:mb-16">
            Reported results from a IRB-approved clinical trial:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-16 md:mb-24">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <span className="grun-stat-number text-4xl md:text-5xl font-bold text-[#639d3d] block mb-4">
                  {stat.value}
                </span>
                <p className="text-base md:text-lg font-bold text-black leading-tight max-w-[260px] mx-auto">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>

          <h2 className="text-center text-4xl md:text-5xl font-bold text-black mb-8 md:mb-10">
            Tested. Verified.{" "}
            <span className="text-[#639d3d] block md:inline">
              Scientifically Proven.
            </span>
          </h2>

          <p className="text-center text-lg md:text-xl font-bold text-black mb-12 md:mb-16 max-w-4xl mx-auto">
            Bom Dia GLP-1 is 3rd-party tested to ensure safety, potency and
            purity. Every batch is tested for:
          </p>

          <div className="flex flex-col lg:flex-row items-center justify-center gap-8 md:gap-12 mb-8">
            <div className="flex justify-center lg:justify-start">
              <div className="w-64 h-20 flex items-center justify-center">
                <LazyImage
                  src={eurofins}
                  alt="Eurofins Logo"
                  className="w-full h-auto"
                  width={656}
                  height={140}
                />
              </div>
            </div>

            <ul className="space-y-5 md:space-y-6 max-w-2xl">
              {verificationItems.map((item, index) => (
                <li key={index} className="flex items-start">
                  <LazyImage
                    src={check}
                    alt="Checkmark"
                    className="mr-4 mt-1 flex-shrink-0 h-[24px] w-[24px]"
                    width={60}
                    height={60}
                  />
                  <span className="text-base md:text-lg font-bold text-black min-h-8 flex items-center">
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClinicalStudySection;
