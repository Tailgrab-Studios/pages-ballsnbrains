import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

// Import ingredient images
import acai from "@/assets/images/ingredients/v2/acai.png?fit=inside&format=webp&quality=80&withoutEnlargement&imagetools";
import banana from "@/assets/images/ingredients/v2/banana.png?fit=inside&format=webp&quality=80&withoutEnlargement&imagetools";
import guarana from "@/assets/images/ingredients/v2/guarana.png?fit=inside&format=webp&quality=80&withoutEnlargement&imagetools";
import cupu from "@/assets/images/ingredients/v2/cupu.png?fit=inside&format=webp&quality=80&withoutEnlargement&imagetools";
import fiber from "@/assets/images/ingredients/v2/fiber.png?fit=inside&format=webp&quality=80&withoutEnlargement&imagetools";
import yerba from "@/assets/images/ingredients/v2/yerba.png?fit=inside&format=webp&quality=80&withoutEnlargement&imagetools";
import Eriomin from "@/assets/images/ingredients/v2/Eriomin.png?fit=inside&format=webp&quality=80&withoutEnlargement&imagetools";
import Inulin from "@/assets/images/ingredients/v2/Inulin.png?fit=inside&format=webp&quality=80&withoutEnlargement&imagetools";

import { NutritionFacts } from "@/components/NutritionFacts/NutritionFacts";
import { Button } from "../ui/button";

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
  <div className="bg-[#fafafa] border border-gray-300 rounded-lg p-4 sm:p-6 flex flex-row items-start justify-between gap-4">
    <div className="flex-1">
      <h3 className="text-[#125642] text-lg sm:text-xl lg:text-2xl font-black leading-tight mb-3">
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
        className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 object-cover rounded-full"
      />
    </div>
  </div>
);

const focusableSelectors =
  'a[href], area[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), iframe, object, embed, [tabindex]:not([tabindex="-1"]), [contenteditable="true"]';

const ScienceFormulaSection: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const modalContentRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previouslyFocusedElement = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isModalOpen || typeof document === "undefined") {
      return;
    }

    const body = document.body;
    const previousOverflow = body.style.overflow;
    previouslyFocusedElement.current = document.activeElement as HTMLElement;

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsModalOpen(false);
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const focusable =
        modalContentRef.current?.querySelectorAll<HTMLElement>(
          focusableSelectors
        );

      if (!focusable || focusable.length === 0) {
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey) {
        if (document.activeElement === first) {
          event.preventDefault();
          last.focus();
        }
        return;
      }

      if (document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      body.style.overflow = previousOverflow;
      previouslyFocusedElement.current?.focus();
    };
  }, [isModalOpen]);

  const modalMarkup =
    typeof document !== "undefined" && isModalOpen
      ? createPortal(
          <div
            className="fixed inset-0 z-[999] flex items-center justify-center px-4"
            role="presentation"
          >
            <div
              className="absolute inset-0 bg-black/60"
              aria-hidden="true"
              onClick={() => setIsModalOpen(false)}
            />
            <div
              ref={modalContentRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="nutrition-modal-title"
              className="relative z-[1000] w-full max-w-3xl max-h-[90vh] overflow-hidden rounded-3xl bg-white shadow-[0_20px_60px_rgba(0,0,0,0.25)]"
            >
              <header className="flex items-start justify-between gap-4 border-b border-[#d9dddb] px-6 py-4">
                <div>
                  <p
                    id="nutrition-modal-title"
                    className="text-xl font-semibold text-[#0c3d3d]"
                  >
                    Ingredients &amp; Nutrition Facts
                  </p>
                  <p className="text-sm text-[#506060]">
                    Dive deeper into every superfood inside Bom Dia GLP-1.
                  </p>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-full border border-[#0c3d3d]/20 px-3 py-1 text-sm font-semibold uppercase tracking-wide text-[#0c3d3d] transition-colors hover:bg-[#0c3d3d] hover:text-white"
                >
                  Close
                </button>
              </header>
              <div className="scrollbar-thin max-h-[calc(90vh-96px)] overflow-y-auto px-4 pb-6 sm:px-6">
                <NutritionFacts />
              </div>
            </div>
          </div>,
          document.body
        )
      : null;
  const ingredients = [
    {
      title: "Açaí Berry",
      description:
        "This antioxidant powerhouse helps fight the oxidative stress that can disrupt appetite-regulating hormones.",
      image: acai,
      imageAlt: "Açaí Berry",
    },
    {
      title: "Guaraná",
      description:
        "A natural Brazilian seed rich in caffeine and theobromine that keeps energy steady, reduces appetite, and accelerates fat burning without the jitters.",
      image: guarana,
      imageAlt: "Guaraná",
    },
    {
      title: "Akkermansia muciniphila (Probiotic)",
      description:
        "A next-generation probiotic linked to lean body weight and metabolic health. Akkermansia thrives on resistant starch and fibers, reinforcing the gut lining and boosting GLP-1 production.",
      image: fiber,
      imageAlt: "Akkermansia muciniphila (Probiotic)",
    },
    {
      title: "Green Banana Flour",
      description:
        "This prebiotic fiber feeds the good bacteria in your gut, which is directly linked to reduced cravings and improved mood.",
      image: banana,
      imageAlt: "Green Banana Flour",
    },
    {
      title: "Yerba Mate",
      description:
        "Provides a smooth, sustained energy lift without the jittery spike and crash that leads to reaching for sugary snacks.",
      image: yerba,
      imageAlt: "Yerba Mate",
    },
    {
      title: "Cupuaçu",
      description:
        "Rich in polyphenol antioxidants that help balance your body's response to inflammation, a hidden trigger for cravings.",
      image: cupu,
      imageAlt: "Cupuaçu",
    },
    {
      title: "Eriomin",
      description:
        "Eriomin, a patented citrus flavonoid blend, is a powerhouse for silencing cravings and promoting weight loss. It works by significantly supporting your body's natural GLP-1 production, the critical hormone for appetite control. By stabilizing blood sugar and boosting GLP-1, Eriomin powerfully shuts down hunger signals and enhances fat burning.",
      image: Eriomin,
      imageAlt: "Eriomin",
    },
    {
      title: "Inulin ",
      description:
        "Inulin, a potent prebiotic fiber, tackles cravings and aids weight loss by creating a profound sense of fullness and nourishing beneficial gut bacteria. This dual action dramatically reduces food desires and optimizes metabolism, driving sustainable fat loss.",
      image: Inulin,
      imageAlt: "Inulin ",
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

          {/* Fourth Row - 2 cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            <IngredientCard {...ingredients[6]} />
            <IngredientCard {...ingredients[7]} />
          </div>
        </div>

        {/* CTA Button */}
        <div className="flex justify-center mt-8 sm:mt-12">
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={isModalOpen}
            className="bg-transparent hover:cursor-pointer border-none underline rounded-full px-6 sm:px-8 py-3 sm:py-4 transition-colors duration-200 decoration-[#639D3D]"
          >
            <span className="text-[#639D3D] text-sm sm:text-base font-bold leading-tight">
              See Ingredients &amp; Nutrition Facts
            </span>
          </button>
        </div>

        <div className="animate-fade-in [--animation-delay:1200ms] w-full max-w-[400px] mx-auto mt-12">
          <a href="#buy">
            <Button className="w-full hover:cursor-pointer bg-[#21a600] hover:bg-[#1e9500] rounded-[46px] border-2 border-solid border-[#037c2b] px-8 py-6 transition-colors">
              <span className="font-bold text-white text-sm md:text-base text-center tracking-[0] whitespace-nowrap">
                I WANT TO TRY BOM DIA GLP-1 TODAY
              </span>
            </Button>
          </a>
        </div>
      </div>
      {modalMarkup}
    </section>
  );
};

export default ScienceFormulaSection;
