type FAQItem = {
  question: string;
  answer: string;
};

const faqItems: FAQItem[] = [
  {
    question: "What results can I expect?",
    answer:
      "Most men notice sustained energy and mental clarity within the first week. Libido and morning wood typically return within 3-4 weeks. Visible body composition changes (leaner waist, more muscle) appear around week 6-8. Blood work showing testosterone increases should be measured at 8-12 weeks for best accuracy.",
  },
  {
    question: "How does it taste?",
    answer:
      "Like premium Colombian coffee with subtle earthy undertones-NOT mushroom-y or medicinal. We offer three flavors: Original Bold (smooth coffee), Vanilla Smooth (creamy latte-style), and Mocha (rich chocolate notes). 94% of customers say it tastes better than they expected.",
  },
  {
    question:
      "Is this safe? Will it shut down my natural testosterone production?",
    answer:
      "Completely safe. This is NOT testosterone replacement therapy. We are supporting your body's NATURAL production, not replacing it with synthetic hormones. Every ingredient has been used safely for decades (some for centuries). Third-party tested for purity and banned substances. Informed-Sport certified for drug-tested athletes.",
  },
  {
    question: "Can I take this with my current supplements?",
    answer:
      "Yes, but you probably will not need to. Balls and Brains contains clinical doses of most popular testosterone supplements (Tongkat Ali, Ashwagandha, Fadogia, etc.). Most customers phase out their separate pills within 2-4 weeks because this covers everything.",
  },
  {
    question: "What if it doesn't work for me?",
    answer:
      "The Balls and Brains Testosterone Coffee comes with a 365-day money-back guarantee that starts when you receive the product. If you do not see measurable improvements in energy, focus, libido, or testosterone levels, contact our support team at support@ballsnbrains.com for a full refund. You can even drink the entire container.",
  },
  {
    question: "How long does one container last?",
    answer:
      "Each container has 30 servings (30-day supply) when used as directed (one scoop per day).",
  },
  {
    question: "When should I drink it?",
    answer:
      "Best consumed in the morning to replace your regular coffee. The energy and focus benefits last 6-8 hours. Avoid drinking after 2pm if you are sensitive to caffeine.",
  },
  {
    question: "Do I need to cycle off it?",
    answer:
      "No. Unlike prohormones or synthetic testosterone, this supports natural production and can be used continuously. Your body will not become dependent on it.",
  },
  {
    question: "Will this interfere with medications?",
    answer:
      "Generally safe, but if you are on blood thinners, blood pressure medication, or hormone therapy, consult your doctor first. Show them our ingredient list for review.",
  },
];

export const FAQSection = () => {
  const leftColumn = faqItems.slice(0, 5);
  const rightColumn = faqItems.slice(5);

  return (
    <section className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
      <div className="text-[15px] bg-fixed bg-white box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
        <div className="relative text-[15px] box-border caret-transparent leading-[27px] z-0 md:text-base md:leading-[28.8px]">
          <div className="text-[15px] box-border caret-transparent leading-[27px] py-9 md:text-base md:leading-[28.8px] md:py-[60px]">
            <div className="text-[15px] box-border caret-transparent leading-[27px] max-w-[1400px] mx-auto px-[15px] md:text-base md:leading-[28.8px] md:px-[50px]">
              <div className="text-[15px] box-border caret-transparent leading-[27px] text-center mb-5 md:text-base md:leading-[28.8px] md:mb-[30px]">
                <h2 className="text-black text-[22px] font-bold box-border caret-transparent leading-[30px] md:text-[28px] md:leading-8">
                  Frequently Asked Questions
                </h2>
              </div>

              <div className="text-[15px] box-border caret-transparent gap-x-0 flex flex-col leading-[27px] gap-y-0 md:text-base md:gap-x-[30px] md:flex-row md:leading-[28.8px] md:gap-y-[30px]">
                <div className="text-[15px] box-border caret-transparent grow shrink-0 leading-[27px] max-w-full w-full md:text-base md:leading-[28.8px] md:max-w-[50%] md:w-6/12">
                  {leftColumn.map((item) => (
                    <div
                      key={item.question}
                      className="relative text-[15px] bg-neutral-50 border border-neutral-100 box-border caret-transparent leading-[27px] overflow-hidden mb-[15px] rounded-[10px] md:text-base md:leading-[28.8px]"
                    >
                      <details className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                        <summary
                          role="button"
                          className="relative text-neutral-900 text-base font-semibold items-center box-border caret-transparent flex justify-between leading-[22px] p-[15px]"
                        >
                          {item.question}
                          <span className="text-primary text-xl font-bold leading-none">+</span>
                        </summary>
                        <div className="text-neutral-700 text-[15px] box-border caret-transparent leading-6 overflow-auto px-[15px] pb-[15px]">
                          <p className="box-border caret-transparent">
                            {item.answer}
                          </p>
                        </div>
                      </details>
                    </div>
                  ))}
                </div>

                <div className="text-[15px] box-border caret-transparent grow shrink-0 leading-[27px] max-w-full w-full md:text-base md:leading-[28.8px] md:max-w-[50%] md:w-6/12">
                  {rightColumn.map((item) => (
                    <div
                      key={item.question}
                      className="relative text-[15px] bg-neutral-50 border border-neutral-100 box-border caret-transparent leading-[27px] overflow-hidden mb-[15px] rounded-[10px] md:text-base md:leading-[28.8px]"
                    >
                      <details className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                        <summary
                          role="button"
                          className="relative text-neutral-900 text-base font-semibold items-center box-border caret-transparent flex justify-between leading-[22px] p-[15px]"
                        >
                          {item.question}
                          <span className="text-primary text-xl font-bold leading-none">+</span>
                        </summary>
                        <div className="text-neutral-700 text-[15px] box-border caret-transparent leading-6 overflow-auto px-[15px] pb-[15px]">
                          <p className="box-border caret-transparent">
                            {item.answer}
                          </p>
                        </div>
                      </details>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
