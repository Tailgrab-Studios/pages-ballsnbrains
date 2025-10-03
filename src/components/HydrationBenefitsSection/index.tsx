import React from "react";

// Import images
import expertImage from "@/assets/images/founder/maria.webp";
import boostedEnergyIcon from "../../assets/images/mgab3yo1-et10ume.svg";
import deepSleepIcon from "../../assets/images/mgab3yo1-t3wgby7.svg";
import elevatedMoodIcon from "../../assets/images/mgab3yo1-bhs50s8.svg";
import hormonalBalanceIcon from "../../assets/images/mgab3yo1-p1wy7ek.svg";
import increasedFocusIcon from "../../assets/images/mgab3yo1-z5s2tn8.svg";
import deeperSleepIcon from "../../assets/images/mgab3yo1-5fjxq36.svg";

interface BenefitCardProps {
  icon: string;
  title: string;
  className?: string;
}

const BenefitCard: React.FC<BenefitCardProps> = ({
  icon,
  title,
  className = "",
}) => (
  <div
    className={`flex flex-col items-center justify-center bg-white border border-gray-300 rounded-md p-4 sm:p-6 ${className}`}
  >
    <img
      src={icon}
      alt={title}
      className="w-8 h-8 sm:w-10 sm:h-10 mb-3 sm:mb-4"
    />
    <p className="text-[#639D3D] text-sm sm:text-base font-medium text-center leading-tight">
      {title}
    </p>
  </div>
);

const HydrationBenefitsSection: React.FC = () => {
  const benefits = [
    { icon: boostedEnergyIcon, title: "Food Freedom" },
    { icon: elevatedMoodIcon, title: "Consistent Energy" },
    { icon: increasedFocusIcon, title: "Guilt-Free Living" },
    { icon: deepSleepIcon, title: "Effortless Control" },
    { icon: hormonalBalanceIcon, title: "Hormonal Harmony" },
    { icon: deeperSleepIcon, title: "Easier Weight Loss" },
  ];

  return (
    <section className="bg-[#639D3D]/5 py-6 sm:py-8 lg:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1100px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 lg:gap-12">
          {/* Left Content */}
          <div className="flex-1 lg:max-w-lg">
            <h2 className="text-[#639D3D] text-xl sm:text-2xl lg:text-3xl font-bold leading-tight mb-4 sm:mb-6 text-center sm:text-start">
              Experience What Life Without Cravings Actually Feels Like
            </h2>

            <p className="text-[#125642] text-sm sm:text-base leading-relaxed mb-4 sm:mb-6 text-center sm:text-start">
              Most women walk around feeling like they're constantly at war with
              their own appetite, without realizing it's a battle they can
              actually win. If you're dealing with constant food noise,
              afternoon energy slumps, or feeling out of control around food -
              here's what will change when you finally quiet the cravings:
            </p>

            {/* Expert Testimonial */}
            <div className="bg-white border border-gray-300 rounded-xl p-4 sm:p-6 flex items-center gap-4 flex-col sm:flex-row">
              <div className="w-full sm:max-w-[124px] h-[180px]">
                <img
                  src={expertImage}
                  alt="Dr. Amber B"
                  className="w-full h-full rounded-md object-cover object-top"
                />
              </div>
              <div className="flex-1">
                <h3 className="text-[#639D3D] text-sm sm:text-base font-bold mb-2">
                  Meet Our Expert Advisor
                </h3>
                <p className="text-[#125642] text-sm sm:text-base font-medium leading-relaxed mb-2">
                  "I've seen countless women struggle with cravings they think
                  are a personal failure. Bom Dia GLP-1 is the first natural
                  formula that addresses the biological root cause, which is why
                  it's so effective."
                </p>
                <p className="text-[#125642] text-xs sm:text-sm">
                  Maria F., Brazilian nutritionist
                </p>
              </div>
            </div>
          </div>

          {/* Right Content - Benefits Grid */}
          <div className="flex-1 lg:max-w-lg">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
              {benefits.map((benefit, index) => (
                <BenefitCard
                  key={index}
                  icon={benefit.icon}
                  title={benefit.title}
                  className={index >= 4 ? "sm:col-span-1" : ""}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HydrationBenefitsSection;
