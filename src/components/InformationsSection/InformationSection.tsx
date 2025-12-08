import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { MoveRight } from "lucide-react";

import image01 from "@/assets/images/advertorial/adv-1.webp?fit=inside&format=webp&quality=50&withoutEnlargement&imagetools";
import image02 from "@/assets/images/advertorial/adv-2.webp?fit=inside&format=webp&quality=50&withoutEnlargement&imagetools";
import image03 from "@/assets/images/advertorial/adv-3.webp?fit=inside&format=webp&quality=50&withoutEnlargement&imagetools";
import image04 from "@/assets/images/advertorial/adv-4.webp?fit=inside&format=webp&quality=50&withoutEnlargement&imagetools";
import image05 from "@/assets/images/advertorial/adv-5.webp?fit=inside&format=webp&quality=50&withoutEnlargement&imagetools";
import image06 from "@/assets/images/advertorial/adv-6.webp?fit=inside&format=webp&quality=50&withoutEnlargement&imagetools";
import image07 from "@/assets/images/advertorial/adv-7.webp?fit=inside&w=1080&h=1080&format=webp&quality=50&withoutEnlargement&imagetools";
import image08 from "@/assets/images/advertorial/adv-8.webp?fit=inside&format=webp&quality=50&withoutEnlargement&imagetools";
import image09 from "@/assets/images/advertorial/adv-9.webp?fit=inside&format=webp&quality=50&withoutEnlargement&imagetools";
import image10 from "@/assets/images/advertorial/adv-10.webp?fit=inside&w=1080&h=1080&format=webp&quality=50&withoutEnlargement&imagetools";
import author from "@/assets/images/advertorial/author.webp";
import logo from "@/assets/images/logo-balls-black.svg";

export const InformationSection = () => {
  const sections = [
    {
      id: 1,
      image: image01,
      objectFit: "cover" as const,
      objectPosition: "center" as const,
      title: `1. Your Doctor Betrayed You: 380 ng/dL Is Bottom 10%—NOT "Normal"`,
      descriptionHtml: `
        <p>You knew something was wrong. Exhausted, foggy, gaining weight despite working out. Zero sex drive.</p>
        <p>Your testosterone came back at 380 ng/dL. "That's within normal range," she said. "You're just getting older."</p>
        <p><strong>The problem: Testosterone levels have been DROPPING for 40 years.</strong> So "normal" compares you to a population that's already hormonally broken.</p>
        <p><strong>At 300-400 ng/dL (Doctor Says: "Normal"):</strong> Chronic fatigue, brain fog, stubborn belly fat, low libido, erectile dysfunction. You feel 60 when you're 38.</p>
        <p><strong>At 600-900 ng/dL (Actually Optimal):</strong> All-day energy, sharp mental clarity, builds muscle easily, strong sex drive. You feel 25.</p>
        <p>The difference between 380 and 680 isn't "a little better." <strong>It's a completely different quality of life.</strong></p>
        <p><strong>Within 1-2 weeks: testosterone rises 15-46% naturally. No needles. No dependency.</strong></p>
      `,
    },
    {
      id: 2,
      image: image02,
      objectFit: "cover" as const,
      objectPosition: "center" as const,
      title: "2. TRT Shuts Down Natural Production Forever—This Rescues It",
      descriptionHtml: `
        <p>When you inject synthetic testosterone, your body says: "We're getting this externally" and <strong>shuts down natural production permanently.</strong></p>
        <p>Testes atrophy. Fertility tanks. You're dependent for life. <strong>TRT is a one-way door.</strong></p>
        <p>Balls and Brains <a href="#" style="text-decoration:underline;">works</a> differently: <strong>We rescue your HPG axis, not replace it.</strong></p>
        <p><strong>Tongkat Ali LJ100® (300mg)</strong> amplifies the brain-to-testes signal<br />
        <strong>Ashwagandha KSM-66® (300mg)</strong> removes the cortisol brake (27.9% reduction)<br />
        <strong>Fadogia Agrestis (600mg)</strong> makes testes MORE sensitive to LH</p>
        <p><strong>Your body does the work. We remove the blocks.</strong></p>
        <p><strong>Week 1-2:</strong> Testosterone increased 15-46%, naturally and sustainably</p>
      `,
    },
    {
      id: 3,
      image: image03,
      objectFit: "cover" as const,
      objectPosition: "top" as const,
      title:
        "3. Your Chronic Stress Is Destroying Your Testosterone—Nobody Warned You",
      descriptionHtml: `
        <p>Every stressful day spikes cortisol 20-30%. <strong>Cortisol and testosterone are on a biological seesaw</strong>—when one goes up, the other MUST come down.</p>
        <p>Chronic work stress? Poor sleep? Financial pressure? You're suppressing testosterone constantly.</p>
        <p>🚫 High cortisol → HPG axis blocked → Brain can't signal testes → No testosterone production</p>
        <p><strong>Balls and Brains</strong> delivers comprehensive stress adaptation (10-mushroom complex) + sustained testosterone support—rebalancing the Hormonal Seesaw WITHOUT cortisol spike.</p>
      `,
    },
    {
      id: 4,
      image: image04,
      objectFit: "cover" as const,
      objectPosition: "center" as const,
      title:
        "4. ✅ Stops Testosterone-To-Estrogen Conversion (Why You Have Man Boobs)",
      descriptionHtml: `
        <p>At 380 ng/dL, your remaining testosterone is being converted to <strong>ESTROGEN</strong> by the aromatase enzyme.</p>
        <p><strong>This causes:</strong> Man boobs, belly fat, soft physique, mood swings, further T-suppression.</p>
        <p>You're in a feminization spiral.</p>
        <p><strong>Balls and Brains contains Zinc and Chaga<strong>—aromatase inhibitors that block conversion.</p>
        <p>You don't just raise testosterone. You KEEP it as testosterone.</p>
        <p><strong>⏱️ Week 2-3:</strong> Man boobs flatten, love handles shrink<br />
        <strong>⏱️ Week 3-4:</strong> Muscle definition returns</p>
      `,
    },
    {
      id: 5,
      image: image05,
      objectFit: "cover" as const,
      objectPosition: "center" as const,
      title:
        "5. Your Libido Returns To Age-25 Levels (First Sign T Is Rescued)",
      descriptionHtml: `
        <p><strong>Week 1-2:</strong> Morning erections return. You haven't had consistent morning wood in YEARS:</p>
        <ul>
        <li>✅ Sex drive fully restored</li>
        <li>✅ Performance improved</li>
        <li>✅ Confidence returned</li>
        </ul>
        <p>This isn't just about sex. It's about <strong>DRIVE</strong>—in life, work, gym, everywhere.</p>
      `,
    },
    {
      id: 6,
      image: image06,
      objectFit: "cover" as const,
      objectPosition: "left" as const,
      title:
        "6. Boost Free Testosterone Up To 46%—The Form Your Body Actually Uses",
      descriptionHtml: `
        <p>Your doctor measured "total testosterone." But much of that is bound to SHBG—your body can't use it.</p>
        <p><strong>Free testosterone</strong> is what's available for muscle, fat burning, cognition, and libido.</p>
        <p><strong>Tongkat Ali</strong> does two things:</p>
        <ol>
        <li>Increases total testosterone 15-37%</li>
        <li>Reduces SHBG 20%—MORE free testosterone</li>
        </ol>
        <p><strong>Clinical studies:</strong> up to 46% increase in FREE testosterone in 1-2 weeks.</p>
      `,
    },
    {
      id: 7,
      image: image07,
      objectFit: "cover" as const,
      objectPosition: "center" as const,
      title: "7. Over 50,000 Men Chose This TRT Alternative—87% Never Go Back",
      descriptionHtml: `
        <p>Men told they're "too young for TRT" or "not low enough"—but feel terrible at 380 ng/dL.</p>
        <p><strong>The journey:</strong></p>
        <ul>
        <li>📅Day 1-2: Energy improves, stress manageable</li>
        <li>📅Day 2-3: Morning erections return</li>
        <li>📅Day 3-4: Libido restored, workouts improving</li>
        <li>📅Day 7-14: Labs confirm 15-46% increase</li>
        </ul>
        <p><strong>87% stay subscribed.</strong> Once you experience optimal testosterone, going back feels like defeat.</p>
      `,
    },
    {
      id: 8,
      image: image08,
      objectFit: "cover" as const,
      objectPosition: "center" as const,
      title: "8. Clinical Doses—Not Underdosed Garbage You've Been Buying",
      descriptionHtml: `
        <p><strong>Why Two Bottles Instead of One?</strong></p>
        <ul>
        <li>Because competitors who sell “all-in-one” bottles cut corners. They underdose ingredients to cram everything into one formula—50mg of this, 25mg of that—just enough to list on the label but not enough to work. We use two specialized formulas with clinical doses because we’re not willing to compromise your results for their convenience. One bottle = underdosed garbage. Two bottles = real results.</li>
        </ul>
        <p>Every ingredient in <strong>Balls and Brains</strong> is dosed at clinical levels backed by human studies:</p>

        <p><strong>ULTIMATE BALL FUEL - Testosterone Blend (1 capsule daily):</strong></p>
        <ul>
        <li>✅ <strong>Tongkat Ali</strong> (Eurycoma longifolia) Root Extract — 15-46% T-increase</li>
        <li>✅ <strong>Tribulus Terrestris</strong> Fruit — Enhanced LH production</li>
        <li>✅ <strong>Horny Goat Weed</strong> (Epimedium) — Natural vitality support</li>
        <li>✅ <strong>Mucuna Pruriens</strong> (L-DOPA source) — Dopamine & motivation</li>
        <li>✅ <strong>Korean Ginseng</strong> (Panax) — Adaptogenic testosterone support</li>
        <li>✅ <strong>Muira Puama</strong> — Traditional potency support</li>
        <li>✅ <strong>Ginkgo Biloba</strong> — Circulation & cognitive support</li>
        <li>✅ <strong>Zinc Bisglycinate</strong> (11mg) — T-synthesis & aromatase inhibition</li>
        <li>✅ <strong>Vitamin D3</strong> (2,000 IU) — Steroid hormone precursor</li>
        <li>✅ <strong>Vitamin B3</strong> (Niacin, 12mg) — Energy metabolism</li>
        <li>✅ <strong>DHEA</strong> — Hormone precursor</li>
        <li>✅ <strong>Boron Citrate</strong> — SHBG reduction</li>
        </ul>

        <p><strong>ULTIMATE MIND PUMP - Mushroom Complex (2 capsules daily):</strong></p>
        <ul>
        <li>✅ <strong>Reishi</strong> (Ganoderma lucidum) — HPA axis regulation</li>
        <li>✅ <strong>Lion's Mane</strong> (Hericium erinaceus) — NGF stimulation for cognition</li>
        <li>✅ <strong>Cordyceps Militaris</strong> — ATP boost, cellular energy</li>
        <li>✅ <strong>Chaga</strong> (Inonotus obliquus) — Aromatase inhibition, antioxidant</li>
        <li>✅ <strong>Turkey Tail</strong> (Trametes versicolor) — Immune & gut health</li>
        <li>✅ <strong>Maitake</strong> (Grifola frondosa) — Metabolic support</li>
        <li>✅ <strong>Shiitake</strong> (Lentinula edodes) — Cardiovascular health</li>
        <li>✅ <strong>Plus 3 additional medicinal mushroom species</strong> — Comprehensive support</li>
        </ul>

        <p><strong>TOTAL:</strong> Complete two-bottle system with clinically effective doses. Most "T-boosters": underdosed pixie dust.</p>
      `,
    },
    {
      id: 9,
      image: image09,
      objectFit: "cover" as const,
      objectPosition: "center" as const,
      title: "9. Third-Party Tested To Pharmaceutical Standards",
      descriptionHtml: `
        <ul>
        <li>✅ ISO 17025 accredited lab testing</li>
        <li>✅ Informed-Sport Certified</li>
        <li>✅ FDA-registered, cGMP facilities</li>
        <li>✅ Heavy metals tested</li>
        <li>✅ QR code to Certificate of Analysis</li>
        </ul>
        <p><strong>Pharmaceutical-grade quality without pharmaceutical dependency.</strong></p>
      `,
    },
    {
      id: 10,
      image: image10,
      objectFit: "cover" as const,
      objectPosition: "center" as const,
      title:
        "10. You Have Three Choices — The Third One Saves You From Pharmaceutical Dependency",
      descriptionHtml: `
        <p><strong>If you accept "normal":</strong><br>
        <strong>Next month:</strong> Testosterone slightly lower. <a href="#" style="text-decoration:underline;">Energy worse</a>.<br />
        <strong>Next year:</strong> T down 1-2%. More caffeine needed.<br />
        <strong>5 years:</strong> T down 5-10%. Doctor suggesting TRT.</p>

        <p><strong>If you start TRT now:</strong> Permanent dependency. $300-500/month for life.</p>

        <p><strong>Or make ONE swap:</strong><br />
        <strong>Day 1-2:</strong> Energy without crashes<br />
        <strong>Day 2-3:</strong> Cortisol down, stress improving<br />
        <strong>Day 3-6:</strong> You feel like you did at 25<br />
        <strong>Day 7-14:</strong> Testosterone up 15-46%, body visibly changing</p>

        <p><strong>365 days risk-free.</strong> Take the entire supply. If you don't transform — full refund. The only way you lose is if you do nothing.</p>
      `,
    },
  ];

  const comparisonRows = [
    {
      brand: "Balls and Brains",
      brandImage: logo,
      sodium: "Natural T-Optimization",
      sugar: "RAISES 15-46% in 3 weeks",
      calories: "None",
      cost: "$39",
      flavor: "Sustainable",
      isHighlight: true,
    },
    {
      brand: "TRT (Injections/Gels)",
      sodium: "Hormone Replacement",
      sugar: "Shuts down natural production",
      calories: "Dependency, Infertility, Acne",
      cost: "$300-500",
      flavor: "Pharmaceutical prison",
    },
    {
      brand: "Generic T-Supplements",
      sodium: "Raise T",
      sugar: "Minimal (underdosed)",
      calories: "None but ineffective",
      cost: "$100-150",
      flavor: "Wasting money",
    },
    {
      brand: "Just Live With It",
      sodium: "Doctor's Advice",
      sugar: "Declines 1-2% per year",
      calories: "You suffer forever",
      cost: "$0",
      flavor: "Accepting defeat at 38",
    },
  ];

  return (
    <article className="w-full bg-white py-8 md:py-12 px-4">
      <div className="max-w-[1100px] mx-auto">
        {/* Main Headline */}
        <header className="text-start mb-6 md:mb-8 animate-fade-in">
          <h1 className="[font-family:'Inter',Helvetica] font-bold text-[#C49A43] text-2xl md:text-3xl lg:text-4xl leading-tight mb-4 md:mb-6">
            Your Doctor Says 380 Is "Normal" — But You Feel Like Absolute Shit.
            Here's Why They're Wrong (And How 10,000+ Men Escaped The TRT Trap
            By Optimizing Naturally In 1-2 Weeks)
          </h1>
        </header>

        {/* Author Badge */}
        <div className="flex justify-start mb-4 md:mb-6 animate-fade-in [--animation-delay:200ms]">
          <div className="flex items-center gap-3 text-[#C49A43]">
            <span className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden flex-shrink-0 border border-[#f0c9a6]">
              <img
                src={author}
                alt="Portrait of Marcus Chen"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </span>

            <span className="[font-family:'Inter',Helvetica] font-normal text-[#585858] text-xs md:text-sm leading-tight text-left">
              By <span className="font-bold">Marcus Chen</span>
              <br />
              Last Updated Nov 11, 2025
            </span>
          </div>
        </div>

        <div className="text-start text-[#1A1A1A] text-sm md:text-base leading-relaxed">
          <p className="text-start text-[#1A1A1A] mt-4">
            <span className="font-bold">Summary: </span> Your testosterone at
            380 ng/dL isn't "normal"—it's failing you. Doctors won't help until
            you hit 300. TRT costs $300-500/month and creates lifelong
            dependency. Balls and Brains is the ONLY natural system that
            addresses the root cause: chronic stress suppression of your HPG
            axis. In less <span className="font-bold">than a month:</span> boost
            testosterone 15-46% naturally.{" "}
            <span className="font-bold">
              Stop accepting decline. Rescue your testosterone.
            </span>
          </p>
        </div>

        {/* Summary Section */}
        <section className="mt-8 mb-12 animate-fade-in [--animation-delay:400ms]">
          {/* Mobile View (< 768px) */}
          <div className="md:hidden flex items-center justify-end gap-2 mb-2 text-gray-500 text-sm font-medium animate-pulse [--animation-duration:50ms] [--animation-delay:100ms]">
            <span>Swipe</span>
            <MoveRight className="w-4 h-4" />
          </div>
          <div className="md:hidden flex w-full border border-gray-200 rounded-lg overflow-hidden shadow-lg bg-white">
            {/* Sticky Hero Column (Balls and Brains) */}
            <div className="w-1/2 min-w-[50%] z-20 flex flex-col shadow-[4px_0_12px_-2px_rgba(0,0,0,0.1)]">
              {/* Header */}
              <div className="bg-[#C49A43] text-white p-4 h-24 flex items-center justify-center text-center font-bold text-lg leading-tight">
                <img className="w-full max-w-[162px]" src={logo} alt="" />
              </div>
              {/* Rows */}
              <div className="flex-1 bg-black text-white flex flex-col">
                {[
                  { label: "What It Does", key: "sodium" },
                  { label: "Testosterone Impact", key: "sugar" },
                  { label: "The Catch", key: "calories" },
                  { label: "Cost Per Month", key: "cost" },
                  { label: "Reality", key: "flavor" },
                ].map((attr, i) => (
                  <div
                    key={i}
                    className={`flex-1 p-4 flex flex-col justify-center items-center text-center min-h-[100px] ${
                      i !== 4 ? "border-b border-gray-800" : ""
                    }`}
                  >
                    <span className="text-[10px] uppercase tracking-wider text-gray-400 mb-1 font-bold">
                      {attr.label}
                    </span>
                    <span className="font-bold text-[#C49A43] text-sm">
                      {/* @ts-expect-error - Dynamic key access */}
                      {comparisonRows[0][attr.key]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Scrollable Competitors */}
            <div className="w-1/2 min-w-[50%] overflow-x-auto snap-x snap-mandatory flex custom-scrollbar">
              {comparisonRows.slice(1).map((row) => (
                <div
                  key={row.brand}
                  className="min-w-full snap-start flex flex-col border-r border-gray-100 last:border-r-0"
                >
                  {/* Header */}
                  <div className="bg-gray-100 text-gray-800 p-4 h-24 flex items-center justify-center text-center font-bold text-sm leading-tight border-b border-gray-200">
                    {row.brand}
                  </div>
                  {/* Rows */}
                  <div className="flex-1 bg-white flex flex-col">
                    {[
                      { label: "What It Does", key: "sodium" },
                      { label: "Testosterone Impact", key: "sugar" },
                      { label: "The Catch", key: "calories" },
                      { label: "Cost Per Month", key: "cost" },
                      { label: "Reality", key: "flavor" },
                    ].map((attr, i) => (
                      <div
                        key={i}
                        className={`flex-1 p-4 flex flex-col justify-center items-center text-center min-h-[100px] ${
                          i !== 4 ? "border-b border-gray-100" : ""
                        }`}
                      >
                        <span className="text-[10px] uppercase tracking-wider text-gray-400 mb-1 font-bold">
                          {attr.label}
                        </span>
                        <span className="text-gray-700 text-xs font-medium">
                          {/* @ts-expect-error - Dynamic key access */}
                          {row[attr.key]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Desktop View (>= 768px) */}
          <div className="hidden md:block mt-12">
            <div className="grid grid-cols-6 relative">
              {/* Column Headers (Left Legend) */}
              <div className="col-span-1 flex flex-col">
                <div className="h-24"></div> {/* Spacer for Brand Name row */}
                {[
                  "What It Does",
                  "Testosterone Impact",
                  "The Catch",
                  "Cost Per Month",
                  "Reality",
                ].map((label, i) => (
                  <div
                    key={i}
                    className="h-24 flex items-center px-2 font-bold text-gray-400 text-xs uppercase tracking-wider border-b border-gray-200 last:border-0"
                  >
                    {label}
                  </div>
                ))}
              </div>

              {/* Brand Columns */}
              {comparisonRows.map((row, index) => {
                const isHero = index === 0;
                return (
                  <div
                    key={row.brand}
                    className={`col-span-1 flex flex-col relative ${
                      isHero ? "z-10" : "z-0"
                    }`}
                  >
                    {/* Hero Background Wrapper */}
                    {isHero && (
                      <div className="absolute inset-0 -top-6 -bottom-6 bg-black rounded-xl shadow-2xl pointer-events-none">
                        <div className="absolute top-0 left-0 right-0 h-32 bg-[#C49A43] rounded-t-xl"></div>
                      </div>
                    )}

                    {/* Brand Header */}
                    <div
                      className={`h-24 flex items-center justify-center text-center px-2 font-bold text-sm lg:text-base leading-tight relative ${
                        isHero
                          ? "text-white items-center" // Push text down to align visually with others if needed, or just center it.
                          : "bg-gray-50 text-gray-900 border-b border-gray-200"
                      }`}
                    >
                      {isHero ? (
                        <span className={isHero ? "z-10" : ""}>
                          <img src={row.brandImage} alt={row.brand} />
                        </span>
                      ) : (
                        <span className={isHero ? "z-10" : ""}>
                          <span>{row.brand}</span>
                        </span>
                      )}
                    </div>

                    {/* Values */}
                    {["sodium", "sugar", "calories", "cost", "flavor"].map(
                      (key, i) => (
                        <div
                          key={i}
                          className={`h-24 flex items-center justify-center text-center px-4 text-sm font-bold relative ${
                            isHero
                              ? "text-[#C49A43] border-b border-gray-800 last:border-0"
                              : "text-gray-600 border-b border-gray-100 last:border-0"
                          }`}
                        >
                          {/* @ts-expect-error - Dynamic key access */}
                          {row[key]}
                        </div>
                      )
                    )}

                    {/* Hero Bottom Label */}
                    {isHero && (
                      <div className="absolute -bottom-6 left-0 right-0 h-6 flex items-center justify-center">
                        {/* Optional: Add something here if needed, or just let the black bg show */}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Main Content Sections */}
        <div className="">
          {sections.map((section, index) => {
            const isEven = index % 2 === 0;
            const imageOrderClass = isEven ? "md:order-1" : "md:order-2";
            const contentOrderClass = isEven ? "md:order-2" : "md:order-1";

            return (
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
                    <div className={`w-full order-1 ${imageOrderClass}`}>
                      <img
                        src={section.image}
                        alt={section.title}
                        loading="lazy"
                        /* className={`w-full h-64 md:min-h-80 lg:h-[500px] rounded-xl ${
                          section.objectFit === "contain"
                            ? "object-contain"
                            : "object-cover"
                        }`} */
                        className={`w-full aspect-square max-w-[1080px] max-h-[1080px] md:w-[540px] md:h-[540px] lg:w-[1080px] lg:h-[1080px] rounded-xl`}
                        style={{
                          objectFit: section.objectFit,
                          objectPosition: section.objectPosition,
                          width: "100%",
                          height: "100%",
                          maxWidth: "1080px",
                          maxHeight: "1080px",
                        }}
                      />
                    </div>

                    {/* Content */}
                    <div
                      className={`w-full order-2 space-y-3 md:space-y-4 px-4 md:px-0 ${contentOrderClass}`}
                    >
                      <h2 className="font-bold text-[#C49A43] text-xl md:text-2xl lg:text-3xl leading-tight">
                        {section.title}
                      </h2>

                      <div
                        className="text-[#272727] text-sm md:text-base leading-relaxed space-y-3 md:space-y-4 [&_strong]:font-bold"
                        dangerouslySetInnerHTML={{
                          __html: section.descriptionHtml,
                        }}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </article>
  );
};
