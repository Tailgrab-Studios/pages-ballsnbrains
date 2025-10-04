import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

// Import ingredient images
import acai from "@/assets/images/ingredients/v2/acai.png";
import banana from "@/assets/images/ingredients/v2/banana.png";
import guarana from "@/assets/images/ingredients/v2/guarana.png";
import cupu from "@/assets/images/ingredients/v2/cupu.png";
import fiber from "@/assets/images/ingredients/v2/fiber.png";
import yerba from "@/assets/images/ingredients/v2/yerba.png";
import { NutritionFacts } from "@/components/NutritionFacts/NutritionFacts";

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
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={isModalOpen}
            className="bg-[#639D3D] hover:bg-[#639d3dd8] hover:cursor-pointer border-2 border-[#639D3D] rounded-full px-6 sm:px-8 py-3 sm:py-4 transition-colors duration-200"
          >
            <span className="text-white text-sm sm:text-base font-bold leading-tight">
              See Ingredients &amp; Nutrition Facts
            </span>
          </button>
        </div>
      </div>
      {modalMarkup}
    </section>
  );
};

export default ScienceFormulaSection;
