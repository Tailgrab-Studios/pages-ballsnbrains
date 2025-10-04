import React from "react";
import { Card, CardContent } from "@/components/ui/card";

import image01 from "@/assets/images/advertorial/benefit-one.webp";
import image02 from "@/assets/images/advertorial/benefit-two.jpeg?fit=inside&format=webp&quality=50&withoutEnlargement&imagetools";
import image03 from "@/assets/images/advertorial/benefit-three.png?fit=inside&format=webp&quality=50&withoutEnlargement&imagetools";
import image04 from "@/assets/images/advertorial/benefit-four.jpg?fit=inside&format=webp&quality=50&withoutEnlargement&imagetools";
import image05 from "@/assets/images/advertorial/benefit-five.png?fit=inside&format=webp&quality=50&withoutEnlargement&imagetools";
import image06 from "@/assets/images/advertorial/benefit-six.png?fit=inside&format=webp&quality=50&withoutEnlargement&imagetools";
import image07 from "@/assets/images/advertorial/benefit-seven.png?fit=inside&w=1080&h=1080&format=webp&quality=50&withoutEnlargement&imagetools";
import image08 from "@/assets/images/advertorial/benefit-eight.png?fit=inside&format=webp&quality=50&withoutEnlargement&imagetools";
import image09 from "@/assets/images/advertorial/benefit-nine.png?fit=inside&format=webp&quality=50&withoutEnlargement&imagetools";
import image10 from "@/assets/images/advertorial/benefit-ten.png?fit=inside&w=1080&h=1080&format=webp&quality=50&withoutEnlargement&imagetools";

export const InformationSection = () => {
  const sections = [
    {
      id: 1,
      image: image01,
      objectFit: "cover" as const,
      objectPosition: "center" as const,
      title: '1. It Silences The Constant "Food Noise" In Your Head.',
      descriptionHtml: `
        <p>That little voice that’s always thinking about the next meal? The one that makes you drive past a bakery and mentally wrestle with yourself? That’s “food noise”, and it’s exhausting. <strong>Bom Dia GLP-1</strong> is formulated with Brazilian superfoods that help regulate your body’s natural appetite signals, turning down the volume on that noise so you can finally find peace and control.</p>
      `,
    },
    {
      id: 2,
      image: image02,
      objectFit: "cover" as const,
      objectPosition: "center" as const,
      title: "Stop the Afternoon Sugar Ambush",
      descriptionHtml: `
        <p>That 3PM crash where candy bars or office snacks suddenly feel impossible to resist? That’s not a lack of willpower — it’s your appetite signals misfiring. Bom Dia GLP-1 stabilizes those signals so cravings don’t hijack your day, letting you power through without sugar traps.</p>
      `,
    },
    {
      id: 3,
      image: image03,
      objectFit: "cover" as const,
      objectPosition: "top" as const,
      title: "3. Break Free From the Nighttime Binge Cycle",
      descriptionHtml: `
        <p>It’s not the kale salads at lunch that ruin progress — it’s the late-night pantry raids when discipline runs out. By naturally supporting GLP-1, Bom Dia GLP-1 helps you feel satisfied earlier, so evenings aren’t spent in “snack blackout mode” with empty chip bags and regret.</p>`,
    },
    {
      id: 4,
      image: image04,
      objectFit: "cover" as const,
      objectPosition: "center" as const,
      title: "4. Uncontrolled Cravings Are The #1 Reason Diets Fail.",
      descriptionHtml: `
        <p>It’s a fact: you can have the perfect diet and exercise plan, but if you can’t control your cravings, you’re destined to fail and keep gaining weight. The constant battle wears you down until you eventually give in. By targeting the root cause of cravings, <strong>Bom Dia GLP-1</strong> helps you break free from this cycle, allowing you to finally stay consistent with your health goals and see lasting results.</p>
      `,
    },
    {
      id: 5,
      image: image05,
      objectFit: "cover" as const,
      objectPosition: "center" as const,
      title: "5. It Naturally Boosts Your Body's Own GLP-1 Without Injections",
      descriptionHtml: `
        <p>Tired of hearing about $1,000/month GLP-1 shots with nasty side effects? <strong>Bom Dia GLP-1</strong> uses Brazilian superfoods to naturally boost your own GLP-1 production — so you get the benefits without the nausea, the ‘Ozempic face’, or the sky-high price tag.</p>
      `,
    },
    {
      id: 6,
      image: image06,
      objectFit: "cover" as const,
      objectPosition: "left" as const,
      title: "6. Over 12,000+ Women Can't Be Wrong.",
      descriptionHtml: `
        <p>Since launching, <strong>Bom Dia GLP-1</strong> has become the go-to secret weapon for thousands of women who were tired of the endless cycle of cravings and guilt. From busy moms to high-powered executives, they’ve all made it a non-negotiable part of their daily routine. If that isn’t enough to convince you, take it from the 82% of women that keep coming back for more.</p>
      `,
    },
    {
      id: 7,
      image: image07,
      objectFit: "contain" as const,
      objectPosition: "center" as const,
      title:
        '7. It\'s Made With Real Brazilian Superfoods, Not Mystery "Proprietary Blends".',
      descriptionHtml: `
        <p>Ever wonder what’s actually in those “proprietary blends” you see on other products? It can be anything from cheap fillers to artificial junk. We do things differently. Bom Dia GLP-1 is made with a powerful blend of over 20 real-food phytonutrients, vitamins, and minerals from Brazilian superfoods like Açaí Berry, Cupuaçu, and Guaraná. No secrets, just real, effective ingredients.</p>
      `,
    },
    {
      id: 8,
      image: image08,
      objectFit: "cover" as const,
      objectPosition: "center" as const,
      title: "8. It Is Scientifically Formulated and Approved.",
      descriptionHtml: `
        <p>This isn’t just a random mix of ingredients. Bom Dia GLP-1 was developed by a team of doctors and nutritionists to naturally boost your body’s own GLP-1 production. This hormone is crucial for regulating appetite and satiety. Instead of injecting a synthetic version with harsh side effects, you’re supporting your body’s own ability to control hunger and cravings safely and effectively.</p>
      `,
    },
    {
      id: 9,
      image: image09,
      objectFit: "cover" as const,
      objectPosition: "center" as const,
      title: "9. You Can Stay On Track Year Round.",
      descriptionHtml: `
        <p>It’s easy to be “good” on a Tuesday morning. But what about when the weekend comes, or you’re at a holiday party, or your hormones are raging? Those are the moments that truly test you. Because Bom Dia GLP-1 helps keep you feeling balanced and satisfied every single day, you’ll have the strength to navigate those tricky situations without falling off track.</p>
      `,
    },
    {
      id: 10,
      image: image10,
      objectFit: "contain" as const,
      objectPosition: "center" as const,
      title: "10. If You Made It This Far, Bom Dia GLP-1's For You.",
      descriptionHtml: `
        <p>It’s hard to admit that you need help, but the fact that you’re still reading means you’re ready for a real solution. You’re tired of the struggle with food cravings, and you know you deserve better. We’re so confident that <strong>Bom Dia GLP-1</strong> is the answer you’ve been looking for that we’re giving you up to 30% off on your subscription. After your first sip, you won’t look back.</p>
      `,
    },
  ];

  const comparisonRows = [
    {
      brand: "Bom Dia GLP-1",
      sodium: "Natural GLP-1 Boost",
      sugar: "No",
      calories: "None",
      cost: "$1.80",
      flavor: "Delicious & Tropical",
      isHighlight: true,
    },
    {
      brand: "Synthetic GLP-1 Injections",
      sodium: "Lab-Made Hormones",
      sugar: "Yes",
      calories: 'Nausea, "Ozempic Face", etc.',
      cost: "$30+",
      flavor: "N/A",
    },
    {
      brand: "Appetite Suppressant Pills",
      sodium: "Harsh Stimulants",
      sugar: "YES",
      calories: "Jitters, Anxiety & Crashes",
      cost: "$2+",
      flavor: "Unpleasant & Unsustainable",
    },
  ];

  return (
    <article className="w-full bg-white py-8 md:py-12 px-4">
      <div className="max-w-[760px] mx-auto">
        {/* Main Headline */}
        <header className="text-start mb-6 md:mb-8 animate-fade-in">
          <h1 className="[font-family:'Inter',Helvetica] font-bold text-[#639D3D] text-2xl md:text-3xl lg:text-4xl leading-tight mb-4 md:mb-6">
            10 Reasons Why This Brazilian Superfood Blend Is Becoming America's
            New Secret Weapon Against Cravings (Finally, A Way To Stop
            Sabotaging Your Weight Loss For Good)
          </h1>
        </header>

        {/* Author Badge */}
        <div className="flex justify-start mb-4 md:mb-6 animate-fade-in [--animation-delay:200ms]">
          <div className="flex items-center gap-3 text-[#125642]">
            <span className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden flex-shrink-0 border border-[#f0c9a6]">
              <img
                src="https://c.animaapp.com/mga0efwkZzgix1/img/link---mask-group-4-png.png"
                alt="Portrait of Katie B."
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </span>

            <span className="[font-family:'Inter',Helvetica] font-normal text-[#125642] text-xs md:text-sm leading-tight text-left">
              By <span className="font-bold">Katie B.</span>
              <br />
              Last Updated Nov. 16, 2024
            </span>
          </div>
        </div>

        <div className="text-start text-[#125642] text-sm md:text-base leading-relaxed">
          <p className="text-start text-[#125642] mt-4">
            <span className="font-bold">Summary: </span> Forget diets that feel
            like punishment and shots that wreck your body. Created with
            Brazilian nutrition science, Bom Dia GLP-1 is the only daily
            craving-control blend designed to work with your body, not against
            it. Keep reading to see why thousands of women now call it their
            “secret weapon” to break free from cravings — for good.
          </p>
        </div>

        {/* Summary Section */}
        <section className="mt-4 mb-6 md:mb-8 animate-fade-in [--animation-delay:400ms]">
          <div className="overflow-x-auto border border-[#EF9F29] bg-white shadow-sm mb-4">
            <table className="min-w-[520px] w-full border-collapse text-[11px] md:text-sm">
              <thead>
                <tr className="bg-[#EF9F29] text-white uppercase text-[10px] md:text-xs tracking-wide">
                  <th className="py-3 px-3 font-semibold text-center align-middle border border-[#EF9F29]">
                    Brand
                  </th>
                  <th className="py-3 px-3 font-semibold text-center align-middle border border-[#EF9F29]">
                    Key Feature
                  </th>
                  <th className="py-3 px-3 font-semibold text-center align-middle border border-[#EF9F29]">
                    Artificial Ingredients
                  </th>
                  <th className="py-3 px-3 font-semibold text-center align-middle border border-[#EF9F29]">
                    Side Effects
                  </th>
                  <th className="py-3 px-3 font-semibold text-center align-middle border border-[#EF9F29]">
                    Cost Per Serving
                  </th>
                  <th className="py-3 px-3 font-semibold text-center align-middle border border-[#EF9F29]">
                    Taste
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, index) => {
                  const rowClasses = `${
                    row.isHighlight ? "bg-[#EF9F29]/15" : "bg-white"
                  } ${
                    index !== comparisonRows.length - 1
                      ? "border-b border-[#EF9F29]"
                      : ""
                  }`;
                  const valueClasses = row.isHighlight
                    ? "text-[#125642]"
                    : "text-[#125642]";

                  return (
                    <tr
                      key={row.brand}
                      className={`${rowClasses} text-center align-middle`}
                    >
                      <td className="py-3 px-3 font-semibold text-[#125642] text-center align-middle">
                        {row.brand}
                      </td>
                      <td
                        className={`py-3 px-3 font-semibold ${valueClasses} text-center align-middle`}
                      >
                        {row.sodium}
                      </td>
                      <td
                        className={`py-3 px-3 font-semibold ${valueClasses} text-center align-middle`}
                      >
                        {row.sugar}
                      </td>
                      <td
                        className={`py-3 px-3 font-semibold ${valueClasses} text-center align-middle`}
                      >
                        {row.calories}
                      </td>
                      <td
                        className={`py-3 px-3 font-semibold ${valueClasses} text-center align-middle`}
                      >
                        {row.cost}
                      </td>
                      <td
                        className={`py-3 px-3 font-semibold ${valueClasses} text-center align-middle`}
                      >
                        {row.flavor}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Main Content Sections */}
        <div className="">
          {sections.map((section, index) => (
            <Card
              key={section.id}
              className="border-none shadow-none bg-transparent animate-fade-in"
              style={
                {
                  "--animation-delay": `${600 + index * 200}ms`,
                } as React.CSSProperties
              }
            >
              <CardContent className="p-0">
                <div className="flex flex-col md:grid md:grid-cols-2 gap-4 md:gap-8 items-center">
                  {/* Image */}
                  <div className="w-full order-1">
                    <div
                      className="w-full h-64 md:min-h-80 rounded-xl bg-cover bg-center"
                      style={{
                        backgroundImage: `url(${section.image})`,
                        backgroundSize:
                          section.objectFit === "contain" ? "contain" : "cover",
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: section.objectPosition,
                      }}
                    />
                  </div>

                  {/* Content */}
                  <div className="w-full order-2 space-y-3 md:space-y-4 px-4 md:px-0">
                    <h2 className="[font-family:'Inter',Helvetica] font-bold text-[#639D3D] text-xl md:text-2xl lg:text-3xl leading-tight">
                      {section.title}
                    </h2>

                    <div
                      className="[font-family:'Inter',Helvetica] text-[#125642] text-sm md:text-base leading-relaxed space-y-3 md:space-y-4 [&_strong]:font-bold"
                      dangerouslySetInnerHTML={{
                        __html: section.descriptionHtml,
                      }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </article>
  );
};
