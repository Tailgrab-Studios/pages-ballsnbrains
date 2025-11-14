import React from "react";
import { Card, CardContent } from "@/components/ui/card";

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
import author from "@/assets/images/advertorial/author.png";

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
        <p><strong>The problem: Testosterone levels have been DROPPING for 40 years.</strong>So "normal" compares you to a population that's already hormonally broken.</p>
        <p><strong>At 300-400 ng/dL (Doctor Says: "Normal"): </strong>Chronic fatigue, brain fog, stubborn belly fat, low libido, erectile dysfunction. You feel 60 when you're 38.</p>
        <p><strong>At 600-900 ng/dL (Actually Optimal):</strong>All-day energy, sharp mental clarity, builds muscle easily, strong sex drive. You feel 25.</p>
        <p>The difference between 380 and 680 isn't "a little better. <strong>It's a completely different quality of life.</strong></p>
        <p><strong>Within 8-12 weeks: testosterone rises 15-46% naturally. No needles. No dependency.</strong></p>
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
        <p>Balls and Brains works differently: <strong>We rescue your HPG axis, not replace it.</strong></p>
        <p><strong>Tongkat Ali LJ100® (300mg)</strong> amplifies the brain-to-testes signal</p>
        <p><strong>Ashwagandha KSM-66® (300mg)</strong> removes the cortisol brake (27.9% reduction)</p>
        <p><strong>Fadogia Agrestis (600mg)</strong> makes testes MORE sensitive to LH</p>
        <p><strong>Your body does the work. We remove the blocks.</strong></p>
        <p><strong>Week 8:</strong> Testosterone increased 15-46%, naturally and sustainably</p>
      `,
    },
    {
      id: 3,
      image: image03,
      objectFit: "cover" as const,
      objectPosition: "top" as const,
      title:
        "3. Your Coffee Habit Is Destroying Your Testosterone—Nobody Warned You",
      descriptionHtml: `
        <p>Every cup spikes cortisol 20-30%. <strong>Cortisol and testosterone are on a biological seesaw</strong> —when one goes up, the other MUST come down.</p>
        <p>3-4 cups daily? <strong>You're suppressing testosterone 90% every morning.</strong></p>
        <p><strong>The HPG Axis Connection:</strong> High cortisol → HPG axis blocked → Brain can't signal testes → No testosterone production</p>
        <p>Balls and Brains delivers clean energy (100mg caffeine + L-Theanine + MCT Oil)—<strong>6-8 hours focus WITHOUT cortisol spike.</strong></p>
        `,
    },
    {
      id: 4,
      image: image04,
      objectFit: "cover" as const,
      objectPosition: "center" as const,
      title:
        "4. It Stops Testosterone-To-Estrogen Conversion (Why You Have Man Boobs)",
      descriptionHtml: `
        <p>At 380 ng/dL, your remaining testosterone is being converted to <strong>ESTROGEN</strong> by the aromatase enzyme.</p>
        <p>This causes: Man boobs, belly fat, soft physique, mood swings, further T-suppression.</p>
        <p><strong>You're in a feminization spiral.</strong></p>
        <p>Balls and Brains contains <strong>DIM and Chaga—aromatase inhibitors</strong> that block conversion.</p>
        <p><strong>You don't just raise testosterone. You KEEP it as testosterone.</strong></p>
        <p><strong>Week 6-8:</strong> Man boobs flatten, love handles shrink</p>
        <p><strong>Week 8-12:</strong> Muscle definition returns</p>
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
        <p><strong>Week 3-4:</strong> Morning erections return. You haven't had consistent morning wood in YEARS.</p>
        <p><strong>Week 6-8:</strong></p>
        <ul>
        <li>- Sex drive fully restored</li>
        <li>- Performance improved</li>
        <li>- Confidence returned</li>
        </ul>
        <p><strong>This isn't just about sex. It's about DRIVE—in life, work, gym, everywhere.</strong></p>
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
        <p>Your doctor measured "total testosterone." But much of that is bound to SHBG—<strong>your body can't use it.</strong></p>
        <p><strong>Free testosterone</strong> is what's available for muscle, fat burning, cognition, and libido.</p>
        <p>Tongkat Ali LJ100® does two things:</p>
        <ul>
        <li>1. <strong>Increases total testosterone 15-37%</strong></li>
        <li>2. <strong>Reduces SHBG 20%</strong>—MORE free testosterone</li>
        </ul>
        <p><strong>Clinical studies: up to 46% increase in FREE testosterone in 12 weeks.</strong></p>
      `,
    },
    {
      id: 7,
      image: image07,
      objectFit: "cover" as const,
      objectPosition: "center" as const,
      title: "7. Over 10,000 Men Chose This TRT Alternative—87% Never Go Back",
      descriptionHtml: `
        <p>Men told they're "too young for TRT" or "not low enough"—but feel terrible at 380 ng/dL.</p>
        <p><strong>The journey:</strong></p>
        <ul>
        <li>Week 1-2: Energy improves, stress manageable</li>
        <li>Week 3-4: Morning erections return</li>
        <li>Week 6-8: Libido restored, workouts improving</li>
        <li>Week 8-12: Labs confirm 15-46% increase</li>
        </ul>
        <p><strong>87% stay subscribed.</strong> Once you experience optimal testosterone,<strong>going back feels like defeat.</strong></p>
      `,
    },
    {
      id: 8,
      image: image08,
      objectFit: "cover" as const,
      objectPosition: "center" as const,
      title: "8. Clinical Doses—Not Underdosed Garbage You've Been Buying",
      descriptionHtml: `
        <p>Most supplements are severely underdosed. <strong>We use EXACT clinical doses:</strong></p>
        <p><strong>The journey:</strong></p>
        <ul>
        <li><strong>Tongkat Ali LJ100® (300mg)</strong> — 15-46% T-increase</li>
        <li><strong>Fadogia Agrestis (600mg)</strong> — Enhanced testicular sensitivity</li>
        <li><strong>Ashwagandha KSM-66® (300mg)</strong> — 27.9% cortisol reduction</li>
        <li><strong>Lion's Mane (1,000mg)</strong> — NGF stimulation for cognition</li>
        <li><strong>Cordyceps (1,000mg)</strong> — ATP boost, VO2 max increase</li>
        <li><strong>Reishi (500mg)</strong> — HPA axis regulation</li>
        <li><strong>Chaga (500mg)</strong> — Aromatase inhibition</li>
        <li><strong>MCT Oil (2,000mg) + L-Theanine (100mg)</strong> — Sustained energy</li>
        <li><strong>Zinc (15mg) + D3 (2,000 IU) + Shilajit (250mg)</strong> — T-synthesis cofactors</li>
        </ul>
        <p><strong>TOTAL: 7,590mg active ingredients. Most "T-boosters": 500-1,000mg.</strong></p>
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
        <p><strong>If you accept "normal":</strong></p>
        <ul>
        <li>Next month: Testosterone slightly lower. Energy worse.</li>
        <li>Next year: T down 1-2%. More caffeine needed.</li>
        <li>5 years: T down 5-10%. Doctor suggesting TRT.</li>
        </ul>

        <p><strong>If you start TRT now:</strong> Permanent dependency. $300-500/month for life.</p>
        <ul>
        <li>Week 4: Cortisol down, stress improving</li>
        <li>Week 8: Testosterone up 15-46%, body visibly changing</li>
        <li>Week 12: You feel like you did at 25</li>
        </ul>
        <p>60 days risk-free. Drink the entire container. If you don't transform — full refund. The only way you lose is if you do nothing.</p>
      `,
    },
  ];

  const comparisonRows = [
    {
      brand: "Balls and Brains",
      sodium: "Natural T-Optimization",
      sugar: "RAISES 15-46% in 8 weeks",
      calories: "None",
      cost: "$49.99",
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
      brand: "Regular Coffee",
      sodium: "Energy Boost",
      sugar: "SUPPRESSES 30% per cu",
      calories: "Cortisol Spike, Anxiety",
      cost: "$40-100",
      flavor: "Destroying T daily",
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
            By Optimizing Naturally In 8 Weeks)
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
            addresses the root cause: cortisol suppression of your HPG axis. In
            8 weeks: boost testosterone 15-46% naturally.” to permanently break
            free from cravings and burn up to 20 pounds.{" "}
            <span className="font-bold">
              Stop accepting decline. Rescue your testosterone.
            </span>
          </p>
        </div>

        {/* Summary Section */}
        <section className="mt-4 mb-6 md:mb-8 animate-fade-in [--animation-delay:400ms]">
          <div className="overflow-x-auto shadow-lg rounded-lg mb-4">
            <table className="min-w-[520px] w-full border-collapse text-[11px] md:text-sm">
              <thead>
                <tr className="bg-black text-white uppercase text-[10px] md:text-xs tracking-wider font-bold">
                  <th className="py-4 px-4 text-center align-middle">
                    Product
                  </th>
                  <th className="py-4 px-4 text-center align-middle">
                    What It Does
                  </th>
                  <th className="py-4 px-4 text-center align-middle">
                    Testosterone Impact
                  </th>
                  <th className="py-4 px-4 text-center align-middle">
                    The Catch
                  </th>
                  <th className="py-4 px-4 text-center align-middle">
                    Cost Per Month
                  </th>
                  <th className="py-4 px-4 text-center align-middle">
                    Reality
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, index) => {
                  const rowClasses = `${
                    row.isHighlight
                      ? "bg-[#C49A43]/10 hover:bg-[#C49A43]/15 border-l-4 border-l-[#C49A43]"
                      : "bg-white hover:bg-gray-50"
                  } ${
                    index !== comparisonRows.length - 1
                      ? "border-b border-gray-200"
                      : ""
                  } transition-colors duration-200`;
                  const brandClasses = row.isHighlight
                    ? "font-bold text-[#C49A43]"
                    : "font-semibold text-gray-800";
                  const valueClasses = row.isHighlight
                    ? "text-[#C49A43] font-semibold"
                    : "text-gray-700 font-normal";

                  return (
                    <tr
                      key={row.brand}
                      className={`${rowClasses} text-center align-middle`}
                    >
                      <td
                        className={`py-4 px-4 text-center align-middle ${brandClasses}`}
                      >
                        {row.brand}
                      </td>
                      <td
                        className={`py-4 px-4 ${valueClasses} text-center align-middle`}
                      >
                        {row.sodium}
                      </td>
                      <td
                        className={`py-4 px-4 ${valueClasses} text-center align-middle`}
                      >
                        {row.sugar}
                      </td>
                      <td
                        className={`py-4 px-4 ${valueClasses} text-center align-middle`}
                      >
                        {row.calories}
                      </td>
                      <td
                        className={`py-4 px-4 ${valueClasses} text-center align-middle`}
                      >
                        {row.cost}
                      </td>
                      <td
                        className={`py-4 px-4 ${valueClasses} text-center align-middle`}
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
                        className={`w-full h-64 md:min-h-80 lg:h-[500px] rounded-xl`}
                        style={{
                          objectFit: section.objectFit,
                          objectPosition: section.objectPosition,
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
