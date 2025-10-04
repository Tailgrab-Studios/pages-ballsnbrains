import React from "react";
import { Star } from "lucide-react";
import NutritionFacts from "../NutritionFacts/NutritionFacts";

const ComparisonTableSection: React.FC = () => {
  const renderStars = (count: number) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      const isFilled = i < count;
      stars.push(
        <Star
          key={i}
          aria-hidden="true"
          className="w-4 h-4"
          stroke={isFilled ? "#F89500" : "#cccccc"}
          fill={isFilled ? "#F89500" : "none"}
          strokeWidth={isFilled ? 1.2 : 1.6}
        />
      );
    }
    return stars;
  };

  return (
    <section className="bg-gray-300/10 py-12 px-4 flex items-center justify-between">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between w-full max-w-[1100px] mx-auto gap-8 lg:gap-0">
        {/* Left Content */}
        <div className="flex flex-col f items-center lg:items-start w-full lg:w-auto">
          {/* Badge */}
          <div className="flex flex-col sm:flex-row items-center bg-[#F89500]/5 border-2 border-[#F89500] rounded-2xl px-3 py-2 mb-4">
            <div
              className="flex items-center gap-1 mr-2"
              aria-label="5 out of 5 stars"
              role="img"
            >
              {renderStars(5)}
            </div>
            <span className="text-[#F89500] font-semibold text-sm font-poppins">
              Over 3 Million Servings Sold
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-[#125642] font-bold text-3xl lg:text-[41px] leading-[1.3] font-inter text-center lg:text-start">
            Real Ingredients.
            <br />
            A Fair Price.
            <br />
            Better Results.
          </h2>
        </div>

        {/* Comparison Table */}
        <div className="bg-white border border-[#F89500] rounded-xl p-6 w-full mx-auto overflow-x-auto max-w-[672px]">
          <NutritionFacts />
        </div>
      </div>
    </section>
  );
};

export default ComparisonTableSection;
