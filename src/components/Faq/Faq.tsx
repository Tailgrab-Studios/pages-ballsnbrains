import React, { useState } from "react";
import CtaButton from "./CtaButton";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const faqData: FaqItem[] = [
  {
    id: "faq-1",
    question: "Does this replace my multi-vitamins?",
    answer:
      "Bom Dia GLP-1 is uniquely crafted to provide specific prebiotic fibers and natural compounds that activate your body's GLP-1 production. While it offers some vitamins and minerals from the Brazilian superfoods, its primary focus is on natural satiety support rather than comprehensive vitamin replacement. Its rich concentration of resistant starch, polyphenols and prebiotic fibers makes it an excellent addition to your morning routine. However, as everyone's needs and health goals are different, it's always best to consult with a healthcare professional.",
  },
  {
    id: "faq-2",
    question: "Has Bom Dia GLP-1 been clinically tested?",
    answer:
      "Yes! The key ingredients in Bom Dia GLP-1 have been studied in clinical research. We're proud to base our formula on real science that proves the benefits of these Brazilian superfoods.",
  },
  {
    id: "faq-3",
    question: "Can I take this during pregnancy?",
    answer:
      "The natural superfoods in Bom Dia GLP-1 are generally considered safe, but we recommend that you consult with your healthcare provider before adding any supplements to your diet during pregnancy. Your doctor can help provide personalized advice to keep you and your baby safe.",
  },
  {
    id: "faq-4",
    question: "What is the best time of day to take Bom Dia GLP-1?",
    answer:
      "We recommend taking Bom Dia GLP-1 first thing in the morning on an empty stomach for optimal GLP-1 activation. Mix 1 scoop with water and drink it before breakfast. This timing allows the prebiotic fibers to reach your gut bacteria and begin the fermentation process that triggers GLP-1 production throughout the day.",
  },
  {
    id: "faq-5",
    question: "Can this be used post menopause?",
    answer:
      "After menopause, women often experience increased appetite and weight gain due to hormonal changes. Bom Dia GLP-1's unique blend of Brazilian superfoods provides natural appetite control support that can be especially beneficial during this life stage. The GLP-1 activation helps restore natural satiety signals that may have been disrupted by hormonal changes. So... short answer... yes! This is for you.",
  },
  {
    id: "faq-6",
    question:
      "How is Bom Dia GLP-1 made and where are your superfoods sourced from?",
    answer:
      "Our Brazilian superfoods are sourced directly from premium suppliers in Brazil, known for their superior growing practices without harmful pesticides or GMO, ensuring the cleanest and most natural product possible. Once sourced, the ingredients undergo careful processing to retain maximum nutrients and prebiotic activity. The blending and production of our supplements take place in state-of-the-art, FDA-approved facilities in FL, adhering to the highest safety and quality standards.",
  },
  {
    id: "faq-7",
    question: "How many servings per container?",
    answer:
      "Each container provides 30 servings of Bom Dia GLP-1. Take 1 scoop daily mixed with water for a full month's supply of natural appetite control.",
  },
  {
    id: "faq-8",
    question:
      "What's the difference between Bom Dia GLP-1 and other appetite control supplements on the market?",
    answer:
      "Bom Dia GLP-1 was formulated to fill a gap that synthetic appetite suppressants and generic fiber supplements could not address. We focus 100% on activating your body's natural GLP-1 production using authentic Brazilian superfoods. This morning ritual includes exactly what your gut good bacteria need to produce natural satiety hormones without any synthetic stimulants, fillers, or artificial ingredients.",
  },
  {
    id: "faq-9",
    question: "Is there any dairy, gluten, or soy?",
    answer:
      "No. Bom Dia GLP-1 does NOT contain any major allergens. 100% natural, gluten free, non GMO and no soy. Bear in mind: This IS vegan friendly, made entirely from plant-based Brazilian superfoods.",
  },
  {
    id: "faq-10",
    question: "Will Bom Dia GLP-1 upset my stomach?",
    answer:
      "Bom Dia GLP-1 was designed to improve your gut health and digestion. Most people can enjoy it with no issues. The prebiotic fibers actually feed your beneficial gut bacteria, which improves digestive health over time.",
  },
  {
    id: "faq-11",
    question: "If I have a medical condition, can I take Bom Dia GLP-1?",
    answer:
      "Even though all our ingredients are 100% Natural, Organic, Soy & Gluten-Free, you still want to consult with your doctor prior to taking Bom Dia GLP-1 if you have a medical condition.",
  },
  {
    id: "faq-12",
    question:
      "What if I don't like how I feel or don't feel like it's working?",
    answer:
      "While this is rare, we have a 365-day 100% money-back guarantee for this exact reason. Our goal is to help you achieve natural appetite control and make your weight loss journey a lot easier, not to sell you something and leave you hanging. Try Bom Dia GLP-1 risk-free and if you don't feel the appetite control benefits for any reason, just let us know and we'll handle it from there. To be eligible for a refund, your order must be within 60 days from the purchase date and your product must be shipped back. Only your most recent order qualifies for a refund (not all orders over time).",
  },
];

interface FaqItemProps {
  item: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
}

const FaqItemComponent: React.FC<FaqItemProps> = ({
  item,
  isOpen,
  onToggle,
}) => {
  return (
    <div className="relative w-full">
      {/* Sombra amarela inclinada - aparece apenas quando aberto */}
      <div
        className={`absolute inset-0 bg-[#EF9F29] rounded-[8px] transition-all duration-300 ${
          isOpen
            ? "opacity-100 transform translate-x-[-4px] translate-y-[4px] md:translate-x-[-12px] md:translate-y-[12px] scale-[1.02]"
            : "opacity-0 transform rotate-0 translate-x-0 translate-y-0 scale-100"
        }`}
        style={{
          zIndex: 0,
          filter: "blur(1px)",
        }}
      />

      {/* Conteúdo principal */}
      <div className="relative z-10 w-full bg-white border-[3px] px-[10px] sm:px-[25px] rounded-[8px] mb-[25px] border-[#639d3d] transition-all duration-300">
        <button
          className="flex items-center justify-between w-full text-left text-black text-[17px] sm:text-[22px] py-[10px] sm:py-[20px] tracking-[0.3px] font-[800] cursor-pointer rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#639d3d] focus:ring-offset-2 hover:bg-gray-50 transition-colors"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={`faq-answer-${item.id}`}
          id={`faq-button-${item.id}`}
        >
          <span className="w-full">{item.question}</span>
          <span
            className={`w-[15px] sm:h-[15px] sm:min-w-[20px] sm:min-h-[20px] transition-all duration-300 ${
              isOpen ? "rotate-45" : "rotate-0"
            }`}
            aria-hidden="true"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="icon icon-plus"
              fill="none"
              viewBox="0 0 10 10"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M1 4.51a.5.5 0 000 1h3.5l.01 3.5a.5.5 0 001-.01V5.5l3.5-.01a.5.5 0 00-.01-1H5.5L5.49.99a.5.5 0 00-1 .01v3.5l-3.5.01H1z"
                fill="currentColor"
              />
            </svg>
          </span>
        </button>
        <div
          className={`overflow-hidden transition-all duration-300 w-full bg-white ${
            isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
          id={`faq-answer-${item.id}`}
          role="region"
          aria-labelledby={`faq-button-${item.id}`}
        >
          <div className="w-full text-[17px] sm:text-[19px] mb-[15px] leading-[25px] sm:leading-[27px] tracking-normal text-black font-normal">
            <p
              dangerouslySetInnerHTML={{
                __html: item.answer.replace(
                  /Bom Dia GLP-1/g,
                  "<strong>Bom Dia GLP-1</strong>"
                ),
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const Faq: React.FC = () => {
  const [openItem, setOpenItem] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    // Se o item clicado já está aberto, fecha ele
    // Caso contrário, abre o novo item (fechando automaticamente o anterior)
    setOpenItem(openItem === id ? null : id);
  };

  return (
    <div className="bg-white" id="FAQ" data-cy="faq-section">
      <div className="wrapper">
        <div className="flex flex-col items-center pb-[30px] gap-5">
          <div className="text-center">
            <p className="text-[#639d3d] text-3xl sm:text-4xl lg:text-6xl font-extrabold">
              Frequently Asked Questions
            </p>
          </div>
          <div className="inline-block vertical-middle max-w-[830px] w-full text-left m-0 mt-[10px] p-4">
            {faqData.map((item) => (
              <FaqItemComponent
                key={item.id}
                item={item}
                isOpen={openItem === item.id}
                onToggle={() => toggleItem(item.id)}
              />
            ))}
          </div>

          <CtaButton className="" />
        </div>
      </div>
    </div>
  );
};

export default Faq;
