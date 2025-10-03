import { useState, useRef, useEffect } from "react";

export function NutritionFacts() {
  const [expanded, setExpanded] = useState(false);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [needsToggle, setNeedsToggle] = useState(false);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    // Check if content overflows a sensible collapsed height
    const collapsedPx = 200; // ~ 6-8 lines on mobile
    setNeedsToggle(el.scrollHeight > collapsedPx + 20);
  }, []);

  return (
    <section className="w-full flex justify-center">
      <div className="nutrition-facts w-full border-2 border-black p-3 box-border bg-white text-[#333]">
        <h2 className="text-[32px] leading-tight mt-0 mb-1 border-b-[5px] border-black pb-1 font-bold">
          Supplement Facts
        </h2>

        <div className="serving-info text-[14px] mb-4 border-b border-neutral-300 pb-2">
          Serving Size: 1 Scoop (4.4g) • Servings Per Container: 30
        </div>

        <table className="nutrition-table w-full border-collapse mb-5">
          <thead>
            <tr className="header-row border-b-[4px] border-black">
              <th className="text-left font-bold text-[16px] py-1">
                Amount Per Serving
              </th>
              <th className="text-left font-bold text-[16px] py-1">
                % Daily Value
              </th>
            </tr>
          </thead>
          <tbody>
            <tr className="thick-line-top border-t-[4px] border-black">
              <td colSpan={2} className="border-b-0 py-0"></td>
            </tr>
            <tr className="border-b border-neutral-300">
              <td className="py-1">Calories</td>
              <td className="py-1 text-right font-bold">5</td>
            </tr>
            <tr className="double-line border-b-2 border-black">
              <td className="py-1">Total Carbohydrate</td>
              <td className="py-1 text-right font-bold">1g &lt;1%*</td>
            </tr>
            <tr className="border-b border-neutral-300">
              <td className="py-1 pl-5">Dietary Fiber</td>
              <td className="py-1 text-right font-bold">&lt;1g 3%*</td>
            </tr>
          </tbody>
        </table>

        <div className="ingredient-list text-[14px] leading-[1.4]">
          <strong className="block text-[15.5px] mb-1 border-b border-black pb-[3px]">
            Proprietary Superfood, Antioxidant and Mushroom Blend 3000mg †
          </strong>

          {/* Collapsible content wrapper */}
          <div
            ref={contentRef}
            className={
              "relative transition-[max-height] duration-300 ease-in-out " +
              (expanded ? "max-h-[2000px]" : "max-h-[200px] overflow-hidden")
            }
          >
            Alfalfa (<em>Medicago sativa L.</em>) (Leaf) Powder, Carrot (
            <em>Daucus carota</em>) (Root) Powder, Asparagus (
            <em>Asparagus officinalis</em>) (Stem) Powder, Beet (
            <em>Beta vulgaris</em>) (Root) Powder, Blackberry (
            <em>Rubus fruticosus</em>) (Fruit) Powder, Blueberry (
            <em>Vaccinium uliginosum</em>) (Fruit) Powder, Broccoli (
            <em>Brassica oleracea var. italic</em>) (Whole Plant) Powder,
            Brussel Sprout (<em>Brassica oleracea</em>) (Whole Plant) Powder,
            Camu Camu (<em>Myrciaria dubia</em>) (Fruit) Powder, Cauliflower (
            <em>Brassica oleracea var. botrytis</em>) (Whole Plant), Celery (
            <em>Apium graveolens</em>) (Seed) Powder, Cranberry (
            <em>Vaccinium macrocarpon</em>) (Fruit) Powder, Cucumber (
            <em>Cucumis sativus</em>) (Fruit) Powder, Green Bell Pepper (
            <em>Capsicum annuum</em>) (Fruit) Powder, Kale (
            <em>Brassica oleracea</em>) (Sprout) Powder, Maitake (
            <em>Grifola frondosa</em>) (Fruiting Body) Powder, Parsley (
            <em>Petroselinum crispum</em>) (Leaf) Powder, Pineapple (
            <em>Ananas comosus</em>) (Fruit) Powder, Pomegranate (
            <em>Punica granatum L.</em>) (Seed) Powder, Raspberry (
            <em>Rubus idaeus</em>) (Fruit) Powder, Reishi Mushroom (
            <em>Ganoderma lucidum</em>) (Fruiting Body) Powder, Shiitake (
            <em>Lentinus edodes</em>) (Fruiting Body) Powder, Spinach (
            <em>Spinacia oleracea</em>) (Leaf) Powder, Spirulina (
            <em>Arthrospira platensis</em>) (Whole Plant) Powder, Strawberry (
            <em>Fragaria ananassa</em>) (Fruit) Powder, Tart Cherry (
            <em>Cerasus vulgaris</em>) (Fruit) Extract (20:1), Tomato (
            <em>Lycopersicon esculentum</em>) (Fruit) Powder, Wheat Grass (
            <em>Triticum aestivum L.</em>) (Aerial Parts) Powder.
            <br />
            <br />
            <strong className="block text-[15.5px] mb-1 border-b border-black pb-[3px]">
              Proprietary Nutrient Dense Natural Herbs and Extracts Blend 1000mg
              †
            </strong>
            Organic Acacia (<em>Acacia senegal</em>) Gum, Turmeric (
            <em>Curcuma longa</em>) (Root) Extract (10:1), Eleuthero (
            <em>Eleutherococcus senticosus</em>) (Root) Powder, Green Tea (
            <em>Camellia sinensis</em>) (Leaf) Powder, Cinnamon (
            <em>Cinnamomum cassia</em>) (Bark) Powder, Ginger (
            <em>Zingiber officinale</em>) (Root) Powder, Mangosteen (
            <em>Garcinia mangostana L.</em>) (Fruit) Extract (4:1), Stevia (
            <em>Stevia rebaudiana</em>) (Extract) (Rebaudioside A), Ashwagandha
            (<em>Withania somnifera</em>) (Root) Powder.
            <br />
            <br />
            <strong className="block text-[15.5px] mb-1">
              Apple (<em>Malus domestica</em>) (Fruit) Fiber Powder 350mg †
            </strong>
            <br />
            <strong className="block text-[15.5px] mb-1">
              Probiotic Premix 3-Strain Blend 22.5mg †
            </strong>
            <em>Lactobacillus reuteri</em>, <em>Bacillus coagulans</em>,{" "}
            <em>Lactobacillus acidophilus</em>
          </div>

          {/* Gradient fade when collapsed */}
          {needsToggle && !expanded && (
            <div className="pointer-events-none relative -mt-10 h-10 bg-gradient-to-b from-transparent to-white" />
          )}

          {/* Toggle button */}
          {needsToggle && (
            <div className="my-2">
              <button
                type="button"
                className="mx-auto block rounded-full border border-black px-4 py-1 text-sm font-medium hover:bg-black hover:text-white transition-colors"
                aria-expanded={expanded}
                aria-controls="nutrition-ingredients"
                onClick={() => setExpanded((v) => !v)}
              >
                {expanded ? "Hide ingredients" : "See all ingredients"}
              </button>
            </div>
          )}
        </div>

        <div className="footnotes text-[12.5px] leading-relaxed border-t border-black pt-2">
          *Percent Daily Values are based on a 2,000 calorie diet. †Daily Value
          not established.
        </div>
      </div>
    </section>
  );
}

export default NutritionFacts;
