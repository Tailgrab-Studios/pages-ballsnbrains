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
      className="hover:cursor-pointer w-full flex items-center justify-between py-3 sm:py-4 text-left hover:bg-gray-50 transition-colors duration-200"
      aria-expanded={isOpen}
    >
      <span className="text-[#125642] text-base sm:text-lg font-medium leading-6 pr-4">
        {item.question}
      </span>
      <div className="flex-shrink-0">
        <Plus
          className={`w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-200 text-[#125642] ${
            isOpen ? "rotate-45" : "rotate-0"
          }`}
        />
      </div>
    </button>
    {isOpen && item.answer && (
      <div className="pb-4 pr-8">
        <div
          className="text-[#125642] text-sm sm:text-base leading-relaxed"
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
      question: "What makes Bom Dia GLP-1 Different?",
      answer:
        "<ol><li>1. It naturally boosts your body's own GLP-1 production</li><li>2. It's designed for Daily Craving Control</li><li>3. It has a delicious tropical taste (no medicine-like flavor)</li><li>4. It's made with real Brazilian superfoods</li><li>5. It costs a fraction of expensive GLP-1 injections</li></ol>",
    },
    {
      question: "Do I Need Bom Dia GLP-1?",
      answer:
        "Studies show that <strong>75% of women struggle with uncontrolled food cravings</strong>. Many of the symptoms of craving-driven weight gain we overlook as byproducts of our busy lifestyles - constant food thoughts, afternoon energy crashes, feeling out of control around food. If you're experiencing any of these symptoms, it's highly likely you're dealing with dysregulated appetite hormones - even if you think you have \"no willpower\".<br><br>Adding Bom Dia GLP-1 to your daily routine helps you naturally regulate your appetite, keeping your cravings controlled and helping you feel your best.",
    },
    {
      question: "When do I take Bom Dia GLP-1?",
      answer:
        "<strong>Every day!</strong> Start your morning with Bom Dia GLP-1 to set yourself up for a full day of craving control.",
    },
    {
      question: "How long will it take to feel a difference?",
      answer:
        'Within the first few days, many women report a noticeable decrease in <em>"food noise"</em> - that constant mental chatter about food. For the full appetite-regulating and craving-control benefits, we recommend consistent daily use. Your body needs time to naturally boost GLP-1 production and reset your appetite hormones.',
    },
    {
      question: "What are cravings and why are they so hard to control?",
      answer:
        "Cravings are intense desires for specific foods, often driven by hormonal fluctuations, nutritional gaps, stress, blood sugar crashes, or gut imbalance. They are powerful biological signals, which is why <strong>\"willpower\" alone often isn't enough</strong> to overcome them. Bom Dia GLP-1 is designed to address these underlying biological triggers by naturally boosting your body's own GLP-1 production - the same hormone that expensive injections target, but safely and naturally.",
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
    <section className="bg-[#FFBF19]/5 py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1100px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 lg:gap-16">
          {/* Left Content - Title */}
          <div className="lg:max-w-md xl:max-w-lg">
            <h2 className="text-[#EF9F29] text-[20px] sm:text-3xl lg:text-4xl font-bold leading-tight">
              Still Not Sure? Here Are The Top 6 Questions We Get About Bom Dia
              GLP-1
            </h2>
          </div>

          {/* Right Content - FAQ Items */}
          <div className="flex-1 lg:max-w-2xl">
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
