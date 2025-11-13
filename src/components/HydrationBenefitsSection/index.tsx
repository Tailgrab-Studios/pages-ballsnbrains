import React from "react";

// Import images
import expertImage from "@/assets/images/founder/maria.webp";
import foodFree from "@/assets/images/icons/vantages/food-freedom.svg";
import consistentEnergy from "@/assets/images/icons/vantages/energy.svg";
import guiltFreeLiving from "@/assets/images/icons/vantages/guilt-free.svg";
import effortlessControl from "@/assets/images/icons/vantages/effortless-control.svg";
import hormonalHarmony from "@/assets/images/icons/vantages/harmony.svg";
import weightLoss from "@/assets/images/icons/vantages/weight-loss.svg";

interface BenefitCardProps {
  icon: string;
  title: string | React.ReactNode;
  className?: string;
}

const BenefitCard: React.FC<BenefitCardProps> = ({
  icon,
  title,
  className = "",
}) => {
  const isHtml = typeof title === "string" && title.includes("<");

  return (
    <div
      className={`flex flex-col items-center justify-center bg-white border-2 border-[#C49A43] rounded-md p-4 sm:p-4 ${className}`}
    >
      <img
        src={icon}
        alt={typeof title === "string" ? title : "benefit"}
        className="w-8 h-8 sm:w-10 sm:h-10 mb-3 sm:mb-4"
      />
      <p className="text-gray-700 text-sm sm:text-base font-medium text-center leading-tight">
        {isHtml ? (
          <span
            className="text-gray-800"
            dangerouslySetInnerHTML={{ __html: title as string }}
          />
        ) : (
          title
        )}
      </p>
    </div>
  );
};

const HydrationBenefitsSection: React.FC = () => {
  const benefits = [
    {
      icon: foodFree,
      title:
        "<strong>Natural Energy Returns</strong> — 6-8 hours sustained focus",
    },
    {
      icon: consistentEnergy,
      title:
        "<strong>Testosterone Rescued</strong> — 15-46% increase in 8-12 weeks",
    },
    {
      icon: guiltFreeLiving,
      title: "<strong>Mental Sharpness Restored</strong> — Brain fog lifts",
    },
    {
      icon: effortlessControl,
      title:
        "<strong>Body Responds Again</strong> — Muscle builds, fat drops, recovery overnight",
    },
    {
      icon: hormonalHarmony,
      title:
        "<strong>Libido Like Your 20s</strong> — Morning wood, sex drive, performance",
    },
    {
      icon: weightLoss,
      title: "<strong>Confidence & Drive</strong> — You feel like a MAN again",
    },
  ];

  return (
    <section className="bg-white py-6 sm:py-8 lg:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1100px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 lg:gap-12">
          {/* Left Content */}
          <div className="flex-1 lg:max-w-lg">
            <h2 className="text-[#C49A43] text-xl sm:text-2xl lg:text-3xl font-bold leading-tight mb-4 sm:mb-6 text-center sm:text-start">
              Experience What Optimal Testosterone Feels Like
            </h2>

            <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-4 sm:mb-6 text-center sm:text-start">
              Most men walk around feeling like they're constantly at war with
              their own body, without realizing it's a battle they can
              absolutely win. If you're dealing with constant fatigue, afternoon
              energy slumps, or feeling out of control— here's what will change
              when you finally optimize testosterone:
            </p>

            {/* Expert Testimonial */}
            <div className="bg-gray-50 border-2 border-[#C49A43] rounded-xl p-4 sm:p-6 flex items-center gap-4 flex-col sm:flex-row">
              <div className="w-full sm:max-w-[124px] h-[180px]">
                <img
                  src={expertImage}
                  alt="Dr. James Mitchell"
                  className="w-full h-full rounded-md object-cover object-top"
                />
              </div>
              <div className="flex-1">
                <h3 className="text-[#C49A43] text-sm sm:text-base font-bold mb-2">
                  Meet Our Expert Advisor
                </h3>
                <p className="text-gray-700 text-sm sm:text-base font-medium leading-relaxed mb-2">
                  "I see men daily with testosterone at 350-400 being told
                  they're 'normal.' It's systemic failure. Optimal is NOT the
                  same as normal.
                </p>
                <p className="text-gray-700 text-sm sm:text-base font-medium leading-relaxed mb-2">
                  Balls and Brains addresses the ROOT CAUSE—cortisol blocking
                  the HPG axis. By lowering cortisol while providing
                  testosterone support, you rescue natural production.
                </p>
                <p className="text-gray-800 text-sm sm:text-base font-bold leading-relaxed mb-2">
                  Try this before TRT. Most patients never need pharmaceutical
                  intervention."
                </p>
                <p className="text-gray-600 text-xs sm:text-sm">
                  <strong>— Dr. James Mitchell, MD</strong>, Functional Medicine
                  | Men's Hormone Specialist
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
