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
import author from "@/assets/images/advertorial/author.png";

export const InformationSection = () => {
  const sections = [
    {
      id: 1,
      image: image01,
      objectFit: "cover" as const,
      objectPosition: "center" as const,
      title:
        "1. It Completely Silences The Constant “Food Noise” In Your Head.",
      descriptionHtml: `
        <p>That little voice that’s always thinking about the next meal? The one that makes you drive past a bakery and mentally wrestle with yourself? That’s “food noise”, and it’s absolutely exhausting. <strong>Bom Dia GLP-1</strong> is formulated with Brazilian superfoods that is clinically proven to double your body’s natural appetite signals, dramatically turning down the volume on that noise so you can finally melt that stubborn belly fat.</p>
      `,
    },
    {
      id: 2,
      image: image02,
      objectFit: "cover" as const,
      objectPosition: "center" as const,
      title: "2. Instantly Stop the Afternoon Sugar Ambush",
      descriptionHtml: `
        <p>That 3PM crash where candy bars or office snacks suddenly feel impossible to resist? That’s not a lack of willpower — it’s your appetite signals completely misfiring. <strong>Bom Dia GLP-1</strong> immediately stabilizes those signals so cravings don’t hijack your day, letting you power through without ever falling into sugar traps.  You'll blast through your afternoon with laser focus, <strong>burning fat instead of craving sugar.</strong></p>
      `,
    },
    {
      id: 3,
      image: image03,
      objectFit: "cover" as const,
      objectPosition: "top" as const,
      title: "3. Break Free From the Nighttime Binge Cycle",
      descriptionHtml: `
        <p>It’s not the kale salads at lunch that ruin progress — it’s the late-night pantry raids when discipline runs out. By naturally doubling GLP-1 levels, Bom Dia GLP-1 makes you feel satisfied earlier, so evenings aren’t spent in “snack blackout mode” with empty chip bags and <strong>gut-wrenching regret over wasted weight loss potential.</strong> Say goodbye to those shameful midnight kitchen visits forever.</p>`,
    },
    {
      id: 4,
      image: image04,
      objectFit: "cover" as const,
      objectPosition: "center" as const,
      title:
        "4. Uncontrolled Cravings Are The #1 Reason Diets Fail — And Why You Keep Gaining Weight Back.",
      descriptionHtml: `
        <p>It’s a brutal fact: you can have the perfect diet and exercise plan, but if you can’t control your cravings, you’re destined to fail and keep gaining weight. The constant battle wears you down until you eventually give in — and the weight comes back with a vengeance. By targeting the root cause of cravings, <strong>Bom Dia GLP-1</strong> isn't just a helper; it's your <strong>GUARANTEE to finally break free</strong> from this vicious cycle, <strong>LOCKING IN consistent fat loss and FORGING a permanently leaner you.</strong></p>
      `,
    },
    {
      id: 5,
      image: image05,
      objectFit: "cover" as const,
      objectPosition: "center" as const,
      title:
        "5. It Naturally Doubles Your Body's Own GLP-1 in One Use Without Dangerous Injections",
      descriptionHtml: `
        <p>Tired of hearing about $1,000/month GLP-1 shots with nasty side horrific effects? <strong>Bom Dia GLP-1</strong> uses Brazilian superfoods to naturally double your own GLP-1 production — so you get the benefits without the nausea, the ‘Ozempic face’, or the outrageous price tag. No needles, no nausea, no bankruptcy.</p>
      `,
    },
    {
      id: 6,
      image: image06,
      objectFit: "cover" as const,
      objectPosition: "left" as const,
      title:
        "6. Over 100,000+ Women Are SHREDDING FAT With This – And You Can Too",
      descriptionHtml: `
        <p>Since launching, <strong>Bom Dia GLP-1</strong> has become the go-to secret weapon for thousands of women who were absolutely tired of the endless cycle of cravings and guilt. From busy moms to high-powered executives, they’ve all made it a non-negotiable part of their daily routine. If that isn’t enough to convince you, take it from the 82% of women that keep coming back for more — because it actually works.</p>
      `,
    },
    {
      id: 7,
      image: image07,
      objectFit: "contain" as const,
      objectPosition: "center" as const,
      title:
        "7. It’s Made With Real Brazilian Superfoods, Not Mystery “Proprietary Blends” Full of Cheap Fillers.",
      descriptionHtml: `
        <p>Ever wonder what’s actually in those “proprietary blends” you see on other products? It can be anything from cheap fillers to artificial junk that could be harming your body. We do things differently. Bom Dia GLP-1 is made with a powerful blend of over 20 real-food prebiotics, vitamins, minerals and probiotics from Brazilian superfoods like Açaí Berry, Cupuaçu, and Guaraná. <strong>NO SECRETS</strong>. Just <strong>PURE, PROVEN, POWERFUL</strong> ingredients for <strong>MAXIMIZING</strong> fat loss.</p>
      `,
    },
    {
      id: 8,
      image: image08,
      objectFit: "cover" as const,
      objectPosition: "center" as const,
      title: "8. It Is Scientifically Formulated and Doctor-Approved.",
      descriptionHtml: `
        <p>This isn’t just a random mix of ingredients thrown together by some marketing team. <strong>Bom Dia GLP-1</strong> was developed by <strong>a formidable team of leading doctors and nutritionists</strong> to <strong>FORCE your body to double its OWN GLP-1 production in one use</strong>. This hormone is crucial for regulating appetite, satiety and burning fat. Instead of injecting a synthetic version with harsh side effects, you’re unleashing your body’s own power to dominate cravings, leading to effortless, fast and sustained fat loss. This is clinically proven science, designed for your victory.</p>
      `,
    },
    {
      id: 9,
      image: image09,
      objectFit: "cover" as const,
      objectPosition: "center" as const,
      title: "9. You Can Stay On Track Year Round.",
      descriptionHtml: `
        <p>It’s easy to be “good” on a Tuesday morning. But what about when the weekend comes, or you’re at a holiday party, or your hormones are raging? Those are the moments that destroy your progress. Because Bom Dia GLP-1 helps keep you feeling balanced and satisfied every single day, you’ll have the strength to navigate those tricky situations without falling off track. Holiday parties, PMS, stress eating — none of it will derail you anymore.</p>
      `,
    },
    {
      id: 10,
      image: image10,
      objectFit: "contain" as const,
      objectPosition: "center" as const,
      title:
        "10. If You Made It This Far, You're Ready to Change Your Life With Bom Dia GLP-1.",
      descriptionHtml: `
        <p>It’s hard to admit that you need help, but the fact that you’re still reading means you’re absolutely ready for a life-changing solution. You’re tired of the struggle with food cravings, and you know you deserve better. You're done with the endless cycle of failure and frustration. We’re so confident that <strong>Bom Dia GLP-1</strong> is the answer you’ve been looking for that we’re giving you up to 30% off on your subscription. After your first sip, you won’t look back. This is your moment — don't let it slip away.</p>
      `,
    },
  ];

  const comparisonRows = [
    {
      brand: "Bom Dia GLP-1",
      sodium: "Natural GLP-1 Boost & Guaranteed Fat Loss",
      sugar: "No!",
      calories: "None",
      cost: "$1.80 per serving",
      flavor: "Delicious & Tropical",
      isHighlight: true,
    },
    {
      brand: "Synthetic GLP-1 Injections",
      sodium: "Lab-Made Hormones",
      sugar: "YES. Synthetic Chemicals.",
      calories: 'Nausea, "Ozempic Face", etc.',
      cost: "$1000+ per month",
      flavor: "N/A",
    },
    {
      brand: "Appetite Suppressant Pills",
      sodium: "Harsh Stimulants",
      sugar: "YES. Junk.",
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
            New Secret Weapon Against Cravings (Finally, The Ultimate Way To
            Stop Sabotaging Your Weight Loss For Good)
          </h1>
        </header>

        {/* Author Badge */}
        <div className="flex justify-start mb-4 md:mb-6 animate-fade-in [--animation-delay:200ms]">
          <div className="flex items-center gap-3 text-[#125642]">
            <span className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden flex-shrink-0 border border-[#f0c9a6]">
              <img
                src={author}
                alt="Portrait of Isabella R."
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </span>

            <span className="[font-family:'Inter',Helvetica] font-normal text-[#125642] text-xs md:text-sm leading-tight text-left">
              By <span className="font-bold">Isabella R.</span>
              <br />
              Last Updated Sep 30, 2025
            </span>
          </div>
        </div>

        <div className="text-start text-[#125642] text-sm md:text-base leading-relaxed">
          <p className="text-start text-[#125642] mt-4">
            <span className="font-bold">Summary: </span> Forget diets that feel
            like punishment and shots that wreck your body. Created with
            Brazilian nutrition science, Bom Dia GLP-1 is the ONLY daily
            craving-control blend that naturally DOUBLES GLP-1 levels in one
            use. Keep reading to see why over 100,000 women now call it their
            “secret weapon” to permanently break free from cravings and burn up
            to 20 pounds.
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
