import React, { useRef } from "react";
import { checklistItems, superfoodItems } from "./constants";
import { ChecklistItem } from "./ChecklistItem";
import { SuperfoodItem } from "./SuperfoodItem";
import { useScrollAnimation } from "./useScrollAnimation";

const BenefitBoxSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Initialize scroll animation
  useScrollAnimation();

  return (
    <div className="relative bg-[#ffe5a5] p-4 lg:pt-[42px]">
      {/* Main container with responsive padding */}
      <div className="max-w-[1170px] mx-auto rounded-[12px] border-[#639d3d] border-4 overflow-clip pb-8">
        {/* Title Section */}
        <div className="bg-[#ffe5a5] text-[22px] text-left leading-[30px] sm:text-[30px] sm:leading-[36px] md:text-[40px] md:leading-[46px] font-bold z-[1] px-5 pt-5">
          <h2 className="text-[#639d3d] tracking-normal">
            Here's Why I'm Obsessed With Brazilian Superfoods
          </h2>
        </div>

        {/* Content Section */}
        <div className="flex flex-row justify-center max-md:flex-col max-md:items-start max-sm:items-center px-5">
          {/* Checklist Section */}
          <div className="flex flex-col w-1/2 mt-[15px] max-md:w-full text-left max-md:mb-[35px] justify-center">
            <div className="container__animation mt-[5px]" ref={containerRef}>
              <ul className="flex flex-col list-none p-0 gap-[10px] max-md:gap-[5px]">
                {checklistItems.map((item) => (
                  <ChecklistItem key={item.id} item={item} />
                ))}
              </ul>
            </div>
          </div>

          {/* Superfoods Grid Section */}
          <div className="w-1/2 max-md:w-full">
            <div
              className="grid gap-x-[8px] gap-y-0 mt-0
                             grid-cols-2 grid-rows-2
                             lg:gap-x-[8px]
                             md:grid-cols-2 md:grid-rows-2 md:gap-x-[5px]"
            >
              {superfoodItems.map((item) => (
                <SuperfoodItem key={item.id} item={item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BenefitBoxSection;
