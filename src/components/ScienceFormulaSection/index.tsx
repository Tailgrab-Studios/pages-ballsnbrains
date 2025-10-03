import React from "react";

// Import ingredient images
import pinkSaltImage from "../../assets/images/mgab3yof-pyu6ica.png";
import magnesiumCitrateImage from "../../assets/images/mgab3yof-pvclyzr.png";
import potassiumCitrateImage from "../../assets/images/mgab3yof-d4qbqn0.png";
import calciumCitrateImage from "../../assets/images/mgab3yof-9spow67.png";
import organicFruitImage from "../../assets/images/mgab3yof-ju7q4pl.png";
import chlorideImage from "../../assets/images/mgab3yof-ojm0les.png";

interface IngredientCardProps {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

const IngredientCard: React.FC<IngredientCardProps> = ({
  title,
  description,
  image,
  imageAlt,
}) => (
  <div className="bg-[#fafafa] border border-gray-300 rounded-lg p-4 sm:p-6 flex flex-col sm:flex-row items-start justify-between gap-4">
    <div className="flex-1">
      <h3 className="text-[#F89500] text-lg sm:text-xl lg:text-2xl font-black leading-tight mb-3">
        {title}
      </h3>
      <p className="text-[#125642] text-sm sm:text-base leading-relaxed">
        {description}
      </p>
    </div>
    <div className="flex-shrink-0 self-center sm:self-start">
      <img
        src={image}
        alt={imageAlt}
        className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 object-cover rounded"
      />
    </div>
  </div>
);

const ScienceFormulaSection: React.FC = () => {
  const ingredients = [
    {
      title: "Açaí Berry",
      description:
        "This antioxidant powerhouse helps fight the oxidative stress that can disrupt appetite-regulating hormones.",
      image: pinkSaltImage,
      imageAlt: "Açaí Berry",
    },
    {
      title: "Guaraná",
      description:
        "A natural Brazilian seed rich in caffeine and theobromine that keeps energy steady, reduces appetite, and accelerates fat burning without the jitters.",
      image: magnesiumCitrateImage,
      imageAlt: "Guaraná",
    },
    {
      title: "Akkermansia muciniphila (Probiotic)",
      description:
        "A next-generation probiotic linked to lean body weight and metabolic health. Akkermansia thrives on resistant starch and fibers, reinforcing the gut lining and boosting GLP-1 production.",
      image: potassiumCitrateImage,
      imageAlt: "Akkermansia muciniphila (Probiotic)",
    },
    {
      title: "Green Banana Flour",
      description:
        "This prebiotic fiber feeds the good bacteria in your gut, which is directly linked to reduced cravings and improved mood.",
      image: calciumCitrateImage,
      imageAlt: "Green Banana Flour",
    },
    {
      title: "Yerba Mate",
      description:
        "Provides a smooth, sustained energy lift without the jittery spike and crash that leads to reaching for sugary snacks.",
      image: organicFruitImage,
      imageAlt: "Yerba Mate",
    },
    {
      title: "Cupuaçu",
      description:
        "Rich in polyphenol antioxidants that help balance your body's response to inflammation, a hidden trigger for cravings.",
      image: chlorideImage,
      imageAlt: "Cupuaçu",
    },
  ];

  return (
    <section className="bg-white py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1100px] mx-auto">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12 max-w-[762px] mx-auto">
          <h2 className="text-[#F89500] text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight mb-4">
            The Science Behind Bom Dia GLP-1's Craving-Control Formula
          </h2>
          <p className="text-[#125642] text-base sm:text-lg max-w-4xl mx-auto leading-relaxed">
            Clean, research-backed Brazilian superfoods delivered at the perfect
            ratio to naturally boost GLP-1 and crush cravings.
          </p>
        </div>

        {/* Ingredients Grid */}
        <div className="space-y-4 sm:space-y-6">
          {/* First Row - 2 cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            <IngredientCard {...ingredients[0]} />
            <IngredientCard {...ingredients[1]} />
          </div>

          {/* Second Row - 2 cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            <IngredientCard {...ingredients[2]} />
            <IngredientCard {...ingredients[3]} />
          </div>

          {/* Third Row - 2 cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            <IngredientCard {...ingredients[4]} />
            <IngredientCard {...ingredients[5]} />
          </div>
        </div>

        {/* CTA Button */}
        <div className="flex justify-center mt-8 sm:mt-12">
          <button className="bg-[#639D3D] hover:bg-[#639d3dd8] hover:cursor-pointer border-2 border-[#639D3D] rounded-full px-6 sm:px-8 py-3 sm:py-4 transition-colors duration-200">
            <span className="text-white text-sm sm:text-base font-bold leading-tight">
              See Ingredients &amp; Nutrition Facts
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ScienceFormulaSection;
