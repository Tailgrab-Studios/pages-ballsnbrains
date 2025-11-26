import React, { useState } from "react";
import { Plus } from "lucide-react";

interface FaqItem {
  question: string;
  answer?: string;
}

interface FaqItemProps {
  item: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
}

const FaqItemComponent: React.FC<FaqItemProps> = ({
  item,
  isOpen,
  onToggle,
}) => (
  <div className="border-b border-[#e9eaeb]">
    <button
      onClick={onToggle}
      className="hover:cursor-pointer w-full flex items-center justify-between py-3 sm:py-4 text-left hover:bg-[#272727]/5 transition-colors duration-200"
      aria-expanded={isOpen}
    >
      <span className="text-[#141414] text-base sm:text-lg font-bold leading-6 pr-4">
        {item.question}
      </span>
      <div className="flex-shrink-0">
        <Plus
          className={`w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-200 text-[#DA8A34] ${
            isOpen ? "rotate-45" : "rotate-0"
          }`}
        />
      </div>
    </button>
    {isOpen && item.answer && (
      <div className="pb-4 pr-8">
        <div
          className="text-[#272727] text-sm sm:text-base leading-relaxed"
          dangerouslySetInnerHTML={{ __html: item.answer }}
        />
      </div>
    )}
  </div>
);

const FaqSection: React.FC = () => {
  const [openItems, setOpenItems] = useState<Set<number>>(new Set());

  const faqItems: FaqItem[] = [
    {
      question: 'My doctor says 380 is "normal." Is he wrong?',
      answer:
        "You're in the reference range (300-1,000). But optimal is 600-900 ng/dL. At 380, you're bottom 10% - you'll have symptoms doctors dismiss as \"aging.\" Normal != Optimal.",
    },
    {
      question: "How is this different from regular T-supplements?",
      answer:
        "<ul><li>✅ Addresses cortisol (blocks HPG axis)</li><li>✅ Two specialized formulas (testosterone + stress adaptation)</li><li>✅ Clinical doses (not underdosed)</li><li>✅ Complete system (HPG reactivation + cortisol reduction + aromatase inhibition)</li></ul>",
    },
    {
      question: "Will it shut down natural production like TRT?",
      answer:
        "NO. This supports natural production, not replaces it. Third-party tested, FDA-registered. No synthetic hormones. No shutdown risk.",
    },
    {
      question: "How fast will testosterone increase?",
      answer:
        "<ul><li>Day 3-4: Early signs (morning erections)</li><li>Day 8: Measurable increase (15-46% higher)</li><li>Day 12: Full optimization sustained</li></ul>",
    },
    {
      question: "Should I try this before TRT?",
      answer:
        "YES. Optimize naturally BEFORE pharmaceutical intervention. Most men never need TRT once cortisol block is removed.",
    },
    {
      question: "What's your guarantee?",
      answer:
        "365-day, 100% money-back. Get baseline labs. Try 4 weeks. Retest. If testosterone doesn't increase - full refund. Drink entire container.",
    },
  ];

  const toggleItem = (index: number) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(index)) {
      newOpenItems.delete(index);
    } else {
      newOpenItems.add(index);
    }
    setOpenItems(newOpenItems);
  };

  return (
    <section className="bg-white py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[920px] mx-auto">
        <div className="flex flex-col items-center lg:justify-between gap-8 lg:gap-16">
          {/* Left Content - Title */}
          <div className="">
            <h2 className="text-[#C49A43] text-[20px] sm:text-3xl lg:text-4xl font-bold leading-tight text-center">
              Your Questions Answered
            </h2>
          </div>

          {/* Right Content - FAQ Items */}
          <div className="w-full">
            {faqItems.map((item, index) => (
              <FaqItemComponent
                key={index}
                item={item}
                isOpen={openItems.has(index)}
                onToggle={() => toggleItem(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
