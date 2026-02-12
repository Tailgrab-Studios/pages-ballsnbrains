import { ProductSection } from "@/sections/ProductSection";
import { TrustBadges } from "@/sections/TrustBadges";
import { ContentSection } from "@/sections/ContentSection";
import { FAQSection } from "@/sections/FAQSection";
import { ReviewsList } from "@/sections/ReviewsList";
import { StickyAddToCart } from "@/sections/StickyAddToCart";
import { ComparisonTable } from "@/components/InformationsSection/Section/ComparisonTable";

export const Main = () => {
  return (
    <main
      role="main"
      className="text-[15px] box-border caret-transparent leading-[27px] mb-[50px] md:text-base md:leading-[28.8px] md:mb-20"
    >
      <ProductSection />
      {/* <CustomerReviewsSection /> */}
      <TrustBadges />
      <ContentSection />
      {/* Level 1 */}
      <section className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
        <div className="text-[15px] bg-stone-50 box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
          <div className="relative text-[15px] items-center box-border caret-transparent flex flex-col-reverse justify-between leading-[27px] max-w-[1400px] text-left z-0 mx-auto pb-0 px-0 md:text-base md:flex-row md:leading-[28.8px] md:pb-[60px] md:px-[50px]">
            <div className="text-[15px] box-border caret-transparent leading-[27px] w-full px-5 py-[30px] md:text-base md:leading-[28.8px] md:w-3/5 md:px-10 md:py-0">
              <div className="text-[15px] box-border caret-transparent leading-[27px] mb-8 md:text-base md:leading-[28.8px]">
                <h2 className="relative text-neutral-900 text-[22px] font-bold box-border caret-transparent leading-8 md:text-3xl md:leading-10 after:accent-auto after:bg-neutral-300 after:bottom-[-30px] after:box-border after:caret-transparent after:text-neutral-900 after:block after:text-[22px] after:not-italic after:normal-nums after:font-bold after:h-px after:tracking-[0.6px] after:leading-8 after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-left after:indent-[0px] after:normal-case after:visible after:w-[75px] after:mx-auto after:my-[15px] after:border-separate after:left-0 after:font-poppins after:md:text-3xl after:md:leading-10">
                  LEVEL 1: Clean Energy Without{" "}
                  <b className="text-[#C49A43] text-[22px] font-black box-border caret-transparent leading-8 md:text-3xl md:leading-10">
                    Cortisol Spike
                  </b>
                </h2>
              </div>
              <div className="text-neutral-700 text-lg font-medium box-border caret-transparent tracking-[normal] leading-6">
                The Problem: Regular coffee contains 200-300mg of caffeine that
                spikes cortisol by 20-30% within minutes. This cortisol surge
                directly{" "}
                <b className="font-bold box-border caret-transparent">
                  suppresses your HPG axis—the system that tells your body to
                  make testosterone.
                </b>
                <p className="box-border caret-transparent">
                  <br className="box-border caret-transparent" />
                  The Solution: Balls &amp; Brains uses just 100mg of caffeine
                  (1/3 of regular coffee) combined with L-Theanine (100mg) and
                  MCT Oil Powder (2000mg).
                </p>
                <p className="box-border caret-transparent">
                  <br className="box-border caret-transparent" />
                  This creates smooth, sustained energy for 6-8 hours with{" "}
                  <b className="text-[#C49A43] font-bold box-border caret-transparent">
                    zero cortisol spike
                  </b>
                  . You get alertness and mental clarity without triggering the
                  stress response that destroys testosterone.
                </p>
                <p className="box-border caret-transparent">
                  <br className="box-border caret-transparent" />
                  Clinical Backing: A study in the The American Journal of
                  Clinical Nutrition showed this exact combination provides{" "}
                  <b className="text-[#C49A43] font-bold box-border caret-transparent">
                    sustained cognitive performance
                  </b>{" "}
                  without raising cortisol levels.
                </p>
              </div>
              <div className="text-[15px] box-border caret-transparent gap-x-3 flex leading-[27px] max-w-full gap-y-3 w-full mt-[15px] md:text-base md:leading-[28.8px] md:max-w-[60%]">
                <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]"></div>
                <div className="text-base box-border caret-transparent tracking-[normal] leading-6"></div>
              </div>
            </div>
            <video
              playsInline
              loop
              muted
              autoPlay
              preload="metadata"
              poster="https://c.animaapp.com/mlgoj96l5DcjEk/assets/98.jpg"
              className="text-[15px] box-border caret-transparent leading-[27px] w-full rounded-none md:text-base md:leading-[28.8px] md:w-2/5 md:rounded-[5px]"
            >
              <source
                src="https://hugterra.com/cdn/shop/videos/c/vp/15c944684e4a4186b791ea3a45fb9c7e/15c944684e4a4186b791ea3a45fb9c7e.HD-1080p-3.3Mbps-34143351.mp4?v=0"
                type="video/mp4"
                className="text-black text-base caret-transparent tracking-[normal] leading-[normal] text-start font-times_new_roman"
              />
              <img
                src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/98.jpg"
                className="text-black text-base caret-transparent tracking-[normal] leading-[normal] text-start font-times_new_roman"
              />
            </video>
          </div>
        </div>
      </section>
      {/* Level 2 */}
      <section className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
        <div className="text-[15px] bg-fixed bg-white box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
          <div className="relative text-[15px] items-center box-border caret-transparent flex flex-col-reverse justify-between leading-[27px] max-w-[1400px] text-right z-0 mx-auto p-0 md:text-base md:flex-row-reverse md:leading-[28.8px] md:px-[50px] md:py-[60px]">
            <div className="text-[15px] box-border caret-transparent leading-[27px] text-left w-full px-5 py-[30px] md:text-base md:leading-[28.8px] md:w-3/5 md:px-10 md:py-0">
              <div className="text-[15px] box-border caret-transparent leading-[27px] mb-8 md:text-base md:leading-[28.8px]">
                <h2 className="relative text-neutral-900 text-[22px] font-bold box-border caret-transparent leading-8 md:text-3xl md:leading-10 after:accent-auto after:bg-neutral-300 after:bottom-[-30px] after:box-border after:caret-transparent after:text-neutral-900 after:block after:text-[22px] after:not-italic after:normal-nums after:font-bold after:h-px after:tracking-[0.6px] after:leading-8 after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-left after:indent-[0px] after:normal-case after:visible after:w-[75px] after:mx-auto after:my-[15px] after:border-separate after:left-0 after:font-poppins after:md:text-3xl after:md:leading-10">
                  LEVEL 2:{" "}
                  <b className="text-[#C49A43] text-[22px] font-black box-border caret-transparent leading-8 md:text-3xl md:leading-10">
                    Rebalance The Hormonal Seesaw
                  </b>
                </h2>
              </div>
              <div className="text-neutral-700 text-lg font-medium box-border caret-transparent tracking-[normal] leading-6">
                The Problem: Your hormones exist on a biological seesaw. When
                cortisol goes up, testosterone MUST come down. Chronic stress
                and coffee keep cortisol elevated 24/7, crushing testosterone
                into the dirt.
                <p className="box-border caret-transparent">
                  <br className="box-border caret-transparent" />
                  The Solution: Balls &amp; Brains Testosterone Coffee attacks
                  both sides of the seesaw simultaneously:
                </p>
                <p className="box-border caret-transparent">
                  <br className="box-border caret-transparent" />
                  <b className="font-bold box-border caret-transparent">
                    Cortisol Reduction:
                  </b>
                </p>
                <ul className="list-disc pl-6">
                  <li>
                    <b className="font-bold box-border caret-transparent">
                      Ashwagandha KSM-66 (300mg)
                    </b>{" "}
                    - Reduces cortisol by 27.9% in 60 days (clinically proven)
                  </li>
                  <li>
                    <b className="font-bold box-border caret-transparent">
                      Reishi Mushroom (500mg)
                    </b>{" "}
                    - Calms HPA axis, improves sleep quality, lowers chronic
                    stress
                  </li>
                </ul>
                <p className="box-border caret-transparent">
                  <br className="box-border caret-transparent" />
                  <b className="font-bold box-border caret-transparent">
                    Testosterone Amplification:
                  </b>
                </p>
                <ul className="list-disc pl-6">
                  <li>
                    <b className="font-bold box-border caret-transparent">
                      Tongkat Ali LJ100 (300mg)
                    </b>{" "}
                    - Increases total testosterone 15-37% and FREE testosterone
                    up to 46% in 8 weeks
                  </li>
                  <li>
                    <b className="font-bold box-border caret-transparent">
                      Fadogia Agrestis (600mg)
                    </b>{" "}
                    - Enhances luteinizing hormone production, makes testes more
                    sensitive to testosterone signals
                  </li>
                  <li>
                    <b className="font-bold box-border caret-transparent">
                      Zinc (15mg) + Vitamin D3 (2000 IU) + Shilajit (250mg)
                    </b>{" "}
                    - Essential cofactors for testosterone synthesis
                  </li>
                </ul>
              </div>
              <div className="text-[15px] box-border caret-transparent gap-x-3 flex leading-[27px] max-w-full gap-y-3 w-full mt-[15px] md:text-base md:leading-[28.8px] md:max-w-[60%]">
                <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                  <img
                    src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/26.svg"
                    className="text-[15px] box-border caret-transparent leading-[27px] align-text-bottom md:text-base md:leading-[28.8px]"
                  />
                </div>
                <div className="text-base box-border caret-transparent tracking-[normal] leading-6">
                  <i className="italic box-border caret-transparent">
                    The Result: Cortisol DOWN, Testosterone UP - the seesaw
                    rebalances for the first time in years.
                  </i>
                </div>
              </div>
            </div>
            <video
              playsInline
              loop
              muted
              autoPlay
              preload="metadata"
              poster="https://c.animaapp.com/mlgoj96l5DcjEk/assets/66.jpg"
              className="text-[15px] box-border caret-transparent leading-[27px] w-full rounded-none md:text-base md:leading-[28.8px] md:w-2/5 md:rounded-[5px]"
            >
              <source
                src="https://hugterra.com/cdn/shop/videos/c/vp/a52fa7ec5e524db480f6680658906d73/a52fa7ec5e524db480f6680658906d73.HD-1080p-3.3Mbps-34143788.mp4?v=0"
                type="video/mp4"
                className="text-black text-base caret-transparent tracking-[normal] leading-[normal] text-start font-times_new_roman"
              />
              <img
                src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/66.jpg"
                className="text-black text-base caret-transparent tracking-[normal] leading-[normal] text-start font-times_new_roman"
              />
            </video>
          </div>
        </div>
      </section>
      {/* Level 3 */}
      <section className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
        <div className="text-[15px] bg-neutral-800 box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
          <div className="relative text-[15px] items-center box-border caret-transparent flex flex-col-reverse justify-between leading-[27px] max-w-[1400px] text-left z-0 mx-auto p-0 md:text-base md:flex-row md:leading-[28.8px] md:px-[50px] md:py-[60px]">
            <div className="text-[15px] box-border caret-transparent leading-[27px] w-full px-5 py-[30px] md:text-base md:leading-[28.8px] md:w-3/5 md:px-10 md:py-0">
              <div className="text-[15px] box-border caret-transparent leading-[27px] mb-8 md:text-base md:leading-[28.8px]">
                <h2 className="relative text-white text-[22px] font-bold box-border caret-transparent leading-8 md:text-3xl md:leading-10 after:accent-auto after:bg-neutral-300 after:bottom-[-30px] after:box-border after:caret-transparent after:text-white after:block after:text-[22px] after:not-italic after:normal-nums after:font-bold after:h-px after:tracking-[0.6px] after:leading-8 after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-left after:indent-[0px] after:normal-case after:visible after:w-[75px] after:mx-auto after:my-[15px] after:border-separate after:left-0 after:font-poppins after:md:text-3xl after:md:leading-10">
                  LEVEL 3:{" "}
                  <b className="text-[#C49A43] text-[22px] font-black box-border caret-transparent leading-8 md:text-3xl md:leading-10">
                    Block Testosterone-to-Estrogen Conversion
                  </b>
                </h2>
              </div>
              <div className="text-white text-lg font-medium box-border caret-transparent tracking-[normal] leading-6">
                The Problem: When testosterone is low, an enzyme called{" "}
                <b className="font-bold box-border caret-transparent">
                  aromatase
                </b>{" "}
                activates and converts your remaining testosterone into
                estrogen. This causes man boobs, belly fat, mood swings, and
                further testosterone suppression.
                <p className="box-border caret-transparent">
                  <br className="box-border caret-transparent" />
                  The Solution: Balls &amp; Brains Testosterone Coffee includes
                  natural aromatase inhibitors:
                </p>
                <ul className="list-disc pl-6">
                  <li>
                    <b className="font-bold box-border caret-transparent">
                      DIM (from cruciferous vegetables)
                    </b>{" "}
                    - Directly blocks aromatase enzyme
                  </li>
                  <li>
                    <b className="font-bold box-border caret-transparent">
                      Chaga Mushroom (500mg)
                    </b>{" "}
                    - Powerful antioxidant with additional aromatase inhibition
                  </li>
                  <li>
                    <b className="font-bold box-border caret-transparent">
                      Cordyceps Militaris (1000mg)
                    </b>{" "}
                    - Supports testosterone while preventing conversion
                  </li>
                </ul>
              </div>
              <div className="text-[15px] box-border caret-transparent gap-x-3 flex leading-[27px] max-w-full gap-y-3 w-full mt-[15px] md:text-base md:leading-[28.8px] md:max-w-[60%]">
                <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                  <img
                    src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/27.svg"
                    className="text-[15px] box-border caret-transparent leading-[27px] align-text-bottom md:text-base md:leading-[28.8px]"
                  />
                </div>
                <div className="text-white text-base box-border caret-transparent tracking-[normal] leading-6">
                  <i className="italic box-border caret-transparent">
                    The Result: You KEEP the testosterone your body produces
                    instead of watching it convert into the female hormone.
                  </i>
                </div>
              </div>
            </div>
            <video
              playsInline
              loop
              muted
              autoPlay
              preload="metadata"
              poster="https://c.animaapp.com/mlgoj96l5DcjEk/assets/102.jpg"
              className="text-[15px] box-border caret-transparent leading-[27px] w-full rounded-none md:text-base md:leading-[28.8px] md:w-2/5 md:rounded-[5px]"
            >
              <source
                src="https://hugterra.com/cdn/shop/videos/c/vp/47d2b63c906249ccbe131a803480dc84/47d2b63c906249ccbe131a803480dc84.HD-1080p-3.3Mbps-33982229.mp4?v=0"
                type="video/mp4"
                className="text-black text-base caret-transparent tracking-[normal] leading-[normal] text-start font-times_new_roman"
              />
              <img
                src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/102.jpg"
                className="text-black text-base caret-transparent tracking-[normal] leading-[normal] text-start font-times_new_roman"
              />
            </video>
          </div>
        </div>
      </section>
      {/* Bonus */}
      <section className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
        <div className="text-[15px] bg-fixed bg-white box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
          <div className="relative text-[15px] items-center box-border caret-transparent flex flex-col-reverse justify-between leading-[27px] max-w-[1400px] text-right z-0 mx-auto p-0 md:text-base md:flex-row-reverse md:leading-[28.8px] md:px-[50px] md:py-[60px]">
            <div className="text-[15px] box-border caret-transparent leading-[27px] text-left w-full px-5 py-[30px] md:text-base md:leading-[28.8px] md:w-3/5 md:px-10 md:py-0">
              <div className="text-[15px] box-border caret-transparent leading-[27px] mb-8 md:text-base md:leading-[28.8px]">
                <h2 className="relative text-neutral-900 text-[22px] font-bold box-border caret-transparent leading-8 md:text-3xl md:leading-10 after:accent-auto after:bg-neutral-300 after:bottom-[-30px] after:box-border after:caret-transparent after:text-neutral-900 after:block after:text-[22px] after:not-italic after:normal-nums after:font-bold after:h-px after:tracking-[0.6px] after:leading-8 after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-left after:indent-[0px] after:normal-case after:visible after:w-[75px] after:mx-auto after:my-[15px] after:border-separate after:left-0 after:font-poppins after:md:text-3xl after:md:leading-10">
                  BONUS:{" "}
                  <b className="text-[#C49A43] text-[22px] font-black box-border caret-transparent leading-8 md:text-3xl md:leading-10">
                    Cognitive Enhancement Stack
                  </b>
                </h2>
              </div>
              <div className="text-neutral-700 text-lg font-medium box-border caret-transparent tracking-[normal] leading-6">
                While optimizing your hormones, Balls &amp; Brains also enhances
                brain performance:
                <p className="box-border caret-transparent">
                  <br className="box-border caret-transparent" />
                </p>
                <ul className="list-disc pl-6">
                  <li>
                    <b className="font-bold box-border caret-transparent">
                      Lion&#39;s Mane (1000mg)
                    </b>{" "}
                    - Stimulates Nerve Growth Factor (NGF), improves memory and
                    focus
                  </li>
                  <li>
                    <b className="font-bold box-border caret-transparent">
                      Cordyceps (1000mg)
                    </b>{" "}
                    - Increases cellular ATP production, boosts mental and
                    physical energy
                  </li>
                  <li>
                    <b className="font-bold box-border caret-transparent">
                      L-Theanine (100mg)
                    </b>{" "}
                    - Creates calm, focused alertness
                  </li>
                </ul>
              </div>
              <div className="text-[15px] box-border caret-transparent gap-x-3 flex leading-[27px] max-w-full gap-y-3 w-full mt-[15px] md:text-base md:leading-[28.8px] md:max-w-[60%]">
                <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                  <img
                    src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/28.svg"
                    className="text-[15px] box-border caret-transparent leading-[27px] align-text-bottom md:text-base md:leading-[28.8px]"
                  />
                </div>
                <div className="text-base box-border caret-transparent tracking-[normal] leading-6">
                  <i className="italic box-border caret-transparent">
                    The Result: Razor-sharp mental clarity, sustained focus, and
                    cognitive performance that lasts all day.
                    <i className="box-border caret-transparent"></i>
                  </i>
                </div>
              </div>
            </div>
            <video
              playsInline
              loop
              muted
              autoPlay
              preload="metadata"
              poster="https://c.animaapp.com/mlgoj96l5DcjEk/assets/103.jpg"
              className="text-[15px] box-border caret-transparent leading-[27px] w-full rounded-none md:text-base md:leading-[28.8px] md:w-2/5 md:rounded-[5px]"
            >
              <source
                src="https://hugterra.com/cdn/shop/videos/c/vp/de20e2d5632c4436aeb809de9b0496d4/de20e2d5632c4436aeb809de9b0496d4.HD-1080p-3.3Mbps-33744450.mp4?v=0"
                type="video/mp4"
                className="text-black text-base caret-transparent tracking-[normal] leading-[normal] text-start font-times_new_roman"
              />
              <img
                src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/103.jpg"
                className="text-black text-base caret-transparent tracking-[normal] leading-[normal] text-start font-times_new_roman"
              />
            </video>
          </div>
        </div>
      </section>
      {/* Founder Video */}
      <section className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
        <div className="text-[15px] bg-stone-50 box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
          <div className="relative text-[15px] items-center box-border caret-transparent flex flex-col-reverse justify-between leading-[27px] max-w-[1400px] text-left z-0 mx-auto p-0 md:text-base md:flex-row md:leading-[28.8px] md:px-[50px] md:py-[60px]">
            <div className="text-[15px] box-border caret-transparent leading-[27px] text-left w-full px-5 py-[30px] md:text-base md:leading-[28.8px] md:w-3/5 md:px-10 md:py-0">
              <div className="text-[15px] box-border caret-transparent leading-[27px] mb-8 md:text-base md:leading-[28.8px]">
                <h2 className="relative text-neutral-900 text-[22px] font-bold box-border caret-transparent leading-8 md:text-3xl md:leading-10 after:accent-auto after:bg-neutral-300 after:bottom-[-30px] after:box-border after:caret-transparent after:text-neutral-900 after:block after:text-[22px] after:not-italic after:normal-nums after:font-bold after:h-px after:tracking-[0.6px] after:leading-8 after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-left after:indent-[0px] after:normal-case after:visible after:w-[75px] after:mx-auto after:my-[15px] after:border-separate after:left-0 after:font-poppins after:md:text-3xl after:md:leading-10">
                  <b className="text-[#C49A43] text-[22px] font-black box-border caret-transparent leading-8 md:text-3xl md:leading-10">
                    Tired of Reading?
                  </b>
                  Here's a Message From Our Founder
                </h2>
              </div>
              <div className="text-neutral-700 text-lg font-medium box-border caret-transparent tracking-[normal] leading-6">
                <p>
                  I&#39;m Dr. Michael Bennett, MD, specialist in Sports Medicine
                  &amp; Men&#39;s Hormonal Health at Mass General Hospital
                </p>
                <p className="mt-4">
                  and I&#39;m the founder of{" "}
                  <b className="text-[#C49A43] font-bold box-border caret-transparent">
                    Balls &amp; Brains.
                  </b>
                </p>
                <p className="box-border caret-transparent">
                  <br className="box-border caret-transparent" />
                  Three years ago, I was staring at my testosterone results: 360
                  ng/dL. Other doctors said it was &quot;normal for my
                  age.&quot; But I felt like absolute shit.
                </p>
                <p className="box-border caret-transparent">
                  <br className="box-border caret-transparent" />I spent 18
                  months researching the connection between cortisol, coffee,
                  and testosterone. What I discovered changed everything.
                </p>
                <p className="box-border caret-transparent">
                  <br className="box-border caret-transparent" />
                  In this video, I&#39;ll explain:
                </p>
                <ul className="list-disc pl-6">
                  <li>
                    Why your morning coffee is destroying your testosterone
                  </li>
                  <li>
                    The &quot;Hormonal Seesaw&quot; mechanism doctors never
                    mention
                  </li>
                  <li>
                    How I increased my testosterone 91% in 8 weeks without TRT
                  </li>
                </ul>
                <p className="box-border caret-transparent">
                  <br className="box-border caret-transparent" />
                  Watch to find out more.
                </p>
              </div>
              <div className="text-[15px] box-border caret-transparent gap-x-3 flex leading-[27px] max-w-full gap-y-3 w-full mt-[15px] md:text-base md:leading-[28.8px] md:max-w-[60%]">
                <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]"></div>
                <div className="text-base box-border caret-transparent tracking-[normal] leading-6"></div>
              </div>
            </div>
            <div className="relative text-[15px] shadow-[rgba(18,18,18,0)_0px_4px_5px_0px] box-border caret-transparent block leading-[27px] max-h-full min-h-[250px] w-full overflow-hidden rounded-[5px] md:text-base md:leading-[28.8px] md:min-h-[auto] md:w-2/5">
              <button
                type="button"
                aria-label="Load video: "
                className="text-black text-[13.3333px] bg-transparent caret-transparent block h-full tracking-[normal] leading-[normal] text-center w-full overflow-hidden p-0 font-arial"
              >
                <img
                  src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/114.jpg"
                  alt="Load video: "
                  sizes="(min-width: 1400px) 1300px, (min-width: 750px)
    calc(100vw - 10rem), 100vw
"
                  className="aspect-[auto_3840_/_4800] box-border caret-transparent h-full max-w-full object-cover w-full left-0 top-0"
                />
                <span className="absolute text-neutral-900 items-center bg-white box-border caret-transparent flex h-[62px] justify-center translate-x-[-50.0%] translate-y-[-50.0%] w-[62px] z-[1] border border-neutral-900/10 rounded-[50%] border-solid left-2/4 top-2/4">
                  <img
                    src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/icon-48.svg"
                    alt="Icon"
                    className="box-border caret-transparent h-5 w-5 ml-0.5"
                  />
                </span>
              </button>
              <div className="text-[15px] box-border caret-transparent leading-[27px] z-[-1] md:text-base md:leading-[28.8px]"></div>
            </div>
          </div>
        </div>
      </section>
      <section className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
        <div className="text-[15px] bg-fixed bg-white box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
          <div className="relative text-[15px] box-border caret-transparent leading-[27px] z-0 md:text-base md:leading-[28.8px] after:accent-auto after:shadow-[rgba(18,18,18,0)_0px_4px_5px_0px] after:box-border after:caret-transparent after:text-neutral-900/80 after:block after:text-[15px] after:not-italic after:normal-nums after:font-normal after:tracking-[0.6px] after:leading-[27px] after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-start after:indent-[0px] after:normal-case after:visible after:z-[-1] after:border-separate after:inset-0 after:font-poppins after:md:text-base after:md:leading-[28.8px]">
            <div className="text-[15px] box-border caret-transparent leading-[27px] py-[22px] md:text-base md:leading-[28.8px] md:py-9">
              <div className="text-[15px] box-border caret-transparent leading-[27px] max-w-[1400px] mx-auto px-[15px] md:text-base md:leading-[28.8px] md:px-[50px]">
                <div className="text-[15px] box-border caret-transparent leading-[27px] text-left md:text-base md:leading-[28.8px] md:text-center">
                  <h2 className="text-black text-[28px] font-semibold box-border caret-transparent tracking-[normal] leading-[33px] text-left mb-5 md:text-[45px] md:leading-[52px] md:text-center md:mb-[30px]">
                    <b className="text-[#C49A43] text-[28px] font-black box-border caret-transparent leading-[33px] text-left md:text-[45px] md:leading-[52px] md:text-center">
                      Beneficial Against Multiple Health Issues
                    </b>
                  </h2>
                </div>
                <div className="text-[15px] box-border caret-transparent leading-[27px] max-w-[812px] mx-auto md:text-base md:leading-[28.8px]">
                  <div className="text-neutral-700 text-base box-border caret-transparent tracking-[normal] leading-6 text-left w-full mb-5 md:text-center md:w-auto md:mb-[55px]">
                    <div className="box-border caret-transparent text-left md:text-center">
                      With the help of functional medicine doctors and hormone
                      specialists, we developed Balls &amp; Brains to target the
                      most common issues men face from declining testosterone:
                    </div>
                  </div>
                  <div className="text-[15px] box-border caret-transparent leading-[27px] w-full md:text-base md:leading-[28.8px] md:w-auto">
                    <div className="text-[15px] box-border caret-transparent gap-x-0 flex-col leading-[27px] gap-y-0 md:text-base md:gap-x-[normal] md:flex-row md:leading-[28.8px] md:gap-y-[normal]">
                      <div className="text-[15px] box-border caret-transparent gap-x-1 flex flex-wrap leading-[27px] list-none gap-y-1 md:text-base md:gap-x-5 md:leading-[28.8px] md:gap-y-2">
                        <div className="text-[15px] self-auto shadow-none box-border caret-transparent grow shrink-0 leading-[27px] max-w-full w-full border-neutral-900/80 overflow-hidden mt-0 pb-0 px-0 rounded-[10px] border-0 border-none md:text-base md:self-start md:shadow-[rgba(49,52,56,0.15)_0px_2px_10px_0px] md:leading-[28.8px] md:max-w-[calc(33.33%_-_13.3333px)] md:w-[calc(33.33%_-_13.3333px)] md:border md:border-neutral-300 md:overflow-visible md:mt-[45px] md:pb-[30px] md:px-[15px] md:border-solid">
                          <details className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                            <summary
                              role="button"
                              className="relative text-[15px] items-center border-l-neutral-900/80 border-r-neutral-900/80 border-t-neutral-900/80 box-border caret-transparent gap-x-2.5 flex flex-row justify-between leading-[15px] gap-y-2.5 py-[5px] border-b-white border-b md:text-base md:border-b-neutral-900/80 md:gap-x-[normal] md:flex-col md:leading-4 md:gap-y-[normal] md:py-[15px] md:border-b-0"
                            >
                              <div className="text-[15px] items-center box-border caret-transparent flex leading-[15px] md:text-base md:[align-items:normal] md:block md:leading-4">
                                <img
                                  src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/43.svg"
                                  alt=""
                                  className="static text-[15px] aspect-[auto_512_/_512] box-border caret-transparent block h-10 leading-[15px] min-h-[auto] min-w-[auto] w-10 mx-0 top-auto md:relative md:text-base md:inline md:h-[100px] md:leading-4 md:min-h-0 md:min-w-0 md:top-[-45px] md:w-[100px] md:mx-auto"
                                />
                                <h3 className="text-slate-800 text-base font-semibold box-border caret-transparent block leading-[22px] max-w-fit min-h-4 min-w-[auto] w-auto mr-auto my-0 px-[15px] md:text-xl md:inline-block md:leading-6 md:mt-[-25px] md:max-w-full md:min-h-[52px] md:min-w-0 md:w-full md:mr-0 md:mb-5 md:px-0">
                                  Low Testosterone
                                </h3>
                              </div>
                              <div className="text-[15px] [align-items:normal] box-border caret-transparent gap-x-[normal] block justify-normal leading-[15px] gap-y-[normal] w-auto md:text-base md:items-center md:gap-x-2.5 md:flex md:justify-center md:leading-4 md:gap-y-2.5 md:w-full">
                                <span className="text-[15px] font-normal box-border caret-transparent hidden leading-[15px] min-h-0 min-w-0 text-start no-underline mr-0 md:text-base md:font-bold md:block md:leading-4 md:min-h-[auto] md:min-w-[auto] md:text-center md:underline md:mr-2.5">
                                  see more
                                </span>
                                <img
                                  src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/icon-49.svg"
                                  alt="Icon"
                                  className="text-[15px] box-border caret-transparent inline h-[7.602px] leading-[15px] w-[10.043px] ml-auto md:text-base md:block md:leading-4 md:ml-0"
                                />
                                <img
                                  src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/icon-50.svg"
                                  alt="Icon"
                                  className="text-[15px] box-border caret-transparent hidden h-[7.602px] leading-[15px] w-[10.042px] ml-auto md:text-base md:leading-4 md:ml-0"
                                />
                              </div>
                            </summary>
                            <div
                              role="region"
                              className="text-neutral-700 text-base box-border caret-transparent leading-[22px] text-start overflow-auto mt-0 mb-[15px] px-1.5 md:leading-6 md:text-left md:mt-[30px] after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-neutral-700 after:block after:text-base after:not-italic after:normal-nums after:font-normal after:tracking-[0.6px] after:leading-[22px] after:list-outside after:list-none after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-poppins after:md:leading-6 after:md:text-center"
                            >
                              <p className="box-border caret-transparent leading-[22px] text-start md:leading-6 md:text-left">
                                Balls &amp; Brains uses clinical doses of
                                Tongkat Ali LJ100 and Fadogia Agrestis to
                                reactivate your HPG axis and amplify
                                testosterone production by 15-46%. Ashwagandha
                                KSM-66 removes the cortisol &quot;brake&quot;
                                that&#39;s been suppressing your natural
                                production.
                              </p>
                            </div>
                          </details>
                        </div>
                        <div className="text-[15px] self-auto shadow-none box-border caret-transparent grow shrink-0 leading-[27px] max-w-full w-full border-neutral-900/80 overflow-hidden mt-0 pb-0 px-0 rounded-[10px] border-0 border-none md:text-base md:self-start md:shadow-[rgba(49,52,56,0.15)_0px_2px_10px_0px] md:leading-[28.8px] md:max-w-[calc(33.33%_-_13.3333px)] md:w-[calc(33.33%_-_13.3333px)] md:border md:border-neutral-300 md:overflow-visible md:mt-[45px] md:pb-[30px] md:px-[15px] md:border-solid">
                          <details className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                            <summary
                              role="button"
                              className="relative text-[15px] items-center border-l-neutral-900/80 border-r-neutral-900/80 border-t-neutral-900/80 box-border caret-transparent gap-x-2.5 flex flex-row justify-between leading-[15px] gap-y-2.5 py-[5px] border-b-white border-b md:text-base md:border-b-neutral-900/80 md:gap-x-[normal] md:flex-col md:leading-4 md:gap-y-[normal] md:py-[15px] md:border-b-0"
                            >
                              <div className="text-[15px] items-center box-border caret-transparent flex leading-[15px] md:text-base md:[align-items:normal] md:block md:leading-4">
                                <img
                                  src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/46.svg"
                                  alt=""
                                  className="static text-[15px] aspect-[auto_512_/_512] box-border caret-transparent block h-10 leading-[15px] min-h-[auto] min-w-[auto] w-10 mx-0 top-auto md:relative md:text-base md:inline md:h-[100px] md:leading-4 md:min-h-0 md:min-w-0 md:top-[-45px] md:w-[100px] md:mx-auto"
                                />
                                <h3 className="text-slate-800 text-base font-semibold box-border caret-transparent block leading-[22px] max-w-fit min-h-4 min-w-[auto] w-auto mr-auto my-0 px-[15px] md:text-xl md:inline-block md:leading-6 md:mt-[-25px] md:max-w-full md:min-h-[52px] md:min-w-0 md:w-full md:mr-0 md:mb-5 md:px-0">
                                  Low Energy &amp; Afternoon Crashes
                                </h3>
                              </div>
                              <div className="text-[15px] [align-items:normal] box-border caret-transparent gap-x-[normal] block justify-normal leading-[15px] gap-y-[normal] w-auto md:text-base md:items-center md:gap-x-2.5 md:flex md:justify-center md:leading-4 md:gap-y-2.5 md:w-full">
                                <span className="text-[15px] font-normal box-border caret-transparent hidden leading-[15px] min-h-0 min-w-0 text-start no-underline mr-0 md:text-base md:font-bold md:block md:leading-4 md:min-h-[auto] md:min-w-[auto] md:text-center md:underline md:mr-2.5">
                                  see more
                                </span>
                                <img
                                  src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/icon-49.svg"
                                  alt="Icon"
                                  className="text-[15px] box-border caret-transparent inline h-[7.602px] leading-[15px] w-[10.043px] ml-auto md:text-base md:block md:leading-4 md:ml-0"
                                />
                                <img
                                  src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/icon-50.svg"
                                  alt="Icon"
                                  className="text-[15px] box-border caret-transparent hidden h-[7.602px] leading-[15px] w-[10.042px] ml-auto md:text-base md:leading-4 md:ml-0"
                                />
                              </div>
                            </summary>
                            <div
                              role="region"
                              className="text-neutral-700 text-base box-border caret-transparent leading-[22px] text-start overflow-auto mt-0 mb-[15px] px-1.5 md:leading-6 md:text-left md:mt-[30px] after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-neutral-700 after:block after:text-base after:not-italic after:normal-nums after:font-normal after:tracking-[0.6px] after:leading-[22px] after:list-outside after:list-none after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-poppins after:md:leading-6 after:md:text-center"
                            >
                              <p className="box-border caret-transparent leading-[22px] text-start md:leading-6 md:text-left">
                                By replacing high-cortisol coffee with clean
                                energy from MCT Oil, L-Theanine, and 100mg
                                caffeine, you get sustained 6-8 hour energy
                                without the spike-and-crash cycle. Cordyceps
                                enhances cellular ATP production for real
                                mitochondrial energy.
                              </p>
                            </div>
                          </details>
                        </div>
                        <div className="text-[15px] self-auto shadow-none box-border caret-transparent grow shrink-0 leading-[27px] max-w-full w-full border-neutral-900/80 overflow-hidden mt-0 pb-0 px-0 rounded-[10px] border-0 border-none md:text-base md:self-start md:shadow-[rgba(49,52,56,0.15)_0px_2px_10px_0px] md:leading-[28.8px] md:max-w-[calc(33.33%_-_13.3333px)] md:w-[calc(33.33%_-_13.3333px)] md:border md:border-neutral-300 md:overflow-visible md:mt-[45px] md:pb-[30px] md:px-[15px] md:border-solid">
                          <details className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                            <summary
                              role="button"
                              className="relative text-[15px] items-center border-l-neutral-900/80 border-r-neutral-900/80 border-t-neutral-900/80 box-border caret-transparent gap-x-2.5 flex flex-row justify-between leading-[15px] gap-y-2.5 py-[5px] border-b-white border-b md:text-base md:border-b-neutral-900/80 md:gap-x-[normal] md:flex-col md:leading-4 md:gap-y-[normal] md:py-[15px] md:border-b-0"
                            >
                              <div className="text-[15px] items-center box-border caret-transparent flex leading-[15px] md:text-base md:[align-items:normal] md:block md:leading-4">
                                <img
                                  src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/47.svg"
                                  alt=""
                                  className="static text-[15px] aspect-[auto_512_/_512] box-border caret-transparent block h-10 leading-[15px] min-h-[auto] min-w-[auto] w-10 mx-0 top-auto md:relative md:text-base md:inline md:h-[100px] md:leading-4 md:min-h-0 md:min-w-0 md:top-[-45px] md:w-[100px] md:mx-auto"
                                />
                                <h3 className="text-slate-800 text-base font-semibold box-border caret-transparent block leading-[22px] max-w-fit min-h-4 min-w-[auto] w-auto mr-auto my-0 px-[15px] md:text-xl md:inline-block md:leading-6 md:mt-[-25px] md:max-w-full md:min-h-[52px] md:min-w-0 md:w-full md:mr-0 md:mb-5 md:px-0">
                                  Brain Fog &amp; Poor Focus
                                </h3>
                              </div>
                              <div className="text-[15px] [align-items:normal] box-border caret-transparent gap-x-[normal] block justify-normal leading-[15px] gap-y-[normal] w-auto md:text-base md:items-center md:gap-x-2.5 md:flex md:justify-center md:leading-4 md:gap-y-2.5 md:w-full">
                                <span className="text-[15px] font-normal box-border caret-transparent hidden leading-[15px] min-h-0 min-w-0 text-start no-underline mr-0 md:text-base md:font-bold md:block md:leading-4 md:min-h-[auto] md:min-w-[auto] md:text-center md:underline md:mr-2.5">
                                  see more
                                </span>
                                <img
                                  src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/icon-49.svg"
                                  alt="Icon"
                                  className="text-[15px] box-border caret-transparent inline h-[7.602px] leading-[15px] w-[10.043px] ml-auto md:text-base md:block md:leading-4 md:ml-0"
                                />
                                <img
                                  src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/icon-50.svg"
                                  alt="Icon"
                                  className="text-[15px] box-border caret-transparent hidden h-[7.602px] leading-[15px] w-[10.042px] ml-auto md:text-base md:leading-4 md:ml-0"
                                />
                              </div>
                            </summary>
                            <div
                              role="region"
                              className="text-neutral-700 text-base box-border caret-transparent leading-[22px] text-start overflow-auto mt-0 mb-[15px] px-1.5 md:leading-6 md:text-left md:mt-[30px] after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-neutral-700 after:block after:text-base after:not-italic after:normal-nums after:font-normal after:tracking-[0.6px] after:leading-[22px] after:list-outside after:list-none after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-poppins after:md:leading-6 after:md:text-center"
                            >
                              <p className="box-border caret-transparent leading-[22px] text-start md:leading-6 md:text-left">
                                Lion&#39;s Mane stimulates Nerve Growth Factor
                                to improve memory and cognitive function.
                                L-Theanine creates calm, focused alertness. The
                                combination eliminates brain fog and sharpens
                                mental performance all day.
                              </p>
                            </div>
                          </details>
                        </div>
                        <div className="text-[15px] self-auto shadow-none box-border caret-transparent grow shrink-0 leading-[27px] max-w-full w-full border-neutral-900/80 overflow-hidden mt-0 pb-0 px-0 rounded-[10px] border-0 border-none md:text-base md:self-start md:shadow-[rgba(49,52,56,0.15)_0px_2px_10px_0px] md:leading-[28.8px] md:max-w-[calc(33.33%_-_13.3333px)] md:w-[calc(33.33%_-_13.3333px)] md:border md:border-neutral-300 md:overflow-visible md:mt-[45px] md:pb-[30px] md:px-[15px] md:border-solid">
                          <details className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                            <summary
                              role="button"
                              className="relative text-[15px] items-center border-l-neutral-900/80 border-r-neutral-900/80 border-t-neutral-900/80 box-border caret-transparent gap-x-2.5 flex flex-row justify-between leading-[15px] gap-y-2.5 py-[5px] border-b-white border-b md:text-base md:border-b-neutral-900/80 md:gap-x-[normal] md:flex-col md:leading-4 md:gap-y-[normal] md:py-[15px] md:border-b-0"
                            >
                              <div className="text-[15px] items-center box-border caret-transparent flex leading-[15px] md:text-base md:[align-items:normal] md:block md:leading-4">
                                <img
                                  src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/45.svg"
                                  alt=""
                                  className="static text-[15px] aspect-[auto_512_/_512] box-border caret-transparent block h-10 leading-[15px] min-h-[auto] min-w-[auto] w-10 mx-0 top-auto md:relative md:text-base md:inline md:h-[100px] md:leading-4 md:min-h-0 md:min-w-0 md:top-[-45px] md:w-[100px] md:mx-auto"
                                />
                                <h3 className="text-slate-800 text-base font-semibold box-border caret-transparent block leading-[22px] max-w-fit min-h-4 min-w-[auto] w-auto mr-auto my-0 px-[15px] md:text-xl md:inline-block md:leading-6 md:mt-[-25px] md:max-w-full md:min-h-[52px] md:min-w-0 md:w-full md:mr-0 md:mb-5 md:px-0">
                                  Low Libido &amp; Sexual Performance
                                </h3>
                              </div>
                              <div className="text-[15px] [align-items:normal] box-border caret-transparent gap-x-[normal] block justify-normal leading-[15px] gap-y-[normal] w-auto md:text-base md:items-center md:gap-x-2.5 md:flex md:justify-center md:leading-4 md:gap-y-2.5 md:w-full">
                                <span className="text-[15px] font-normal box-border caret-transparent hidden leading-[15px] min-h-0 min-w-0 text-start no-underline mr-0 md:text-base md:font-bold md:block md:leading-4 md:min-h-[auto] md:min-w-[auto] md:text-center md:underline md:mr-2.5">
                                  see more
                                </span>
                                <img
                                  src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/icon-49.svg"
                                  alt="Icon"
                                  className="text-[15px] box-border caret-transparent inline h-[7.602px] leading-[15px] w-[10.043px] ml-auto md:text-base md:block md:leading-4 md:ml-0"
                                />
                                <img
                                  src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/icon-50.svg"
                                  alt="Icon"
                                  className="text-[15px] box-border caret-transparent hidden h-[7.602px] leading-[15px] w-[10.042px] ml-auto md:text-base md:leading-4 md:ml-0"
                                />
                              </div>
                            </summary>
                            <div
                              role="region"
                              className="text-neutral-700 text-base box-border caret-transparent leading-[22px] text-start overflow-auto mt-0 mb-[15px] px-1.5 md:leading-6 md:text-left md:mt-[30px] after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-neutral-700 after:block after:text-base after:not-italic after:normal-nums after:font-normal after:tracking-[0.6px] after:leading-[22px] after:list-outside after:list-none after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-poppins after:md:leading-6 after:md:text-center"
                            >
                              <p className="box-border caret-transparent leading-[22px] text-start md:leading-6 md:text-left">
                                When testosterone rises and estrogen normalizes,
                                sex drive returns naturally. 89% of users report
                                improved libido within 4-6 weeks. Morning wood
                                returns as a visible sign of hormonal
                                optimization.
                              </p>
                            </div>
                          </details>
                        </div>
                        <div className="text-[15px] self-auto shadow-none box-border caret-transparent grow shrink-0 leading-[27px] max-w-full w-full border-neutral-900/80 overflow-hidden mt-0 pb-0 px-0 rounded-[10px] border-0 border-none md:text-base md:self-start md:shadow-[rgba(49,52,56,0.15)_0px_2px_10px_0px] md:leading-[28.8px] md:max-w-[calc(33.33%_-_13.3333px)] md:w-[calc(33.33%_-_13.3333px)] md:border md:border-neutral-300 md:overflow-visible md:mt-[45px] md:pb-[30px] md:px-[15px] md:border-solid">
                          <details className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                            <summary
                              role="button"
                              className="relative text-[15px] items-center border-l-neutral-900/80 border-r-neutral-900/80 border-t-neutral-900/80 box-border caret-transparent gap-x-2.5 flex flex-row justify-between leading-[15px] gap-y-2.5 py-[5px] border-b-white border-b md:text-base md:border-b-neutral-900/80 md:gap-x-[normal] md:flex-col md:leading-4 md:gap-y-[normal] md:py-[15px] md:border-b-0"
                            >
                              <div className="text-[15px] items-center box-border caret-transparent flex leading-[15px] md:text-base md:[align-items:normal] md:block md:leading-4">
                                <img
                                  src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/42.svg"
                                  alt=""
                                  className="static text-[15px] aspect-[auto_512_/_512] box-border caret-transparent block h-10 leading-[15px] min-h-[auto] min-w-[auto] w-10 mx-0 top-auto md:relative md:text-base md:inline md:h-[100px] md:leading-4 md:min-h-0 md:min-w-0 md:top-[-45px] md:w-[100px] md:mx-auto"
                                />
                                <h3 className="text-slate-800 text-base font-semibold box-border caret-transparent block leading-[22px] max-w-fit min-h-4 min-w-[auto] w-auto mr-auto my-0 px-[15px] md:text-xl md:inline-block md:leading-6 md:mt-[-25px] md:max-w-full md:min-h-[52px] md:min-w-0 md:w-full md:mr-0 md:mb-5 md:px-0">
                                  Dad Bod &amp; Stubborn Belly Fat
                                </h3>
                              </div>
                              <div className="text-[15px] [align-items:normal] box-border caret-transparent gap-x-[normal] block justify-normal leading-[15px] gap-y-[normal] w-auto md:text-base md:items-center md:gap-x-2.5 md:flex md:justify-center md:leading-4 md:gap-y-2.5 md:w-full">
                                <span className="text-[15px] font-normal box-border caret-transparent hidden leading-[15px] min-h-0 min-w-0 text-start no-underline mr-0 md:text-base md:font-bold md:block md:leading-4 md:min-h-[auto] md:min-w-[auto] md:text-center md:underline md:mr-2.5">
                                  see more
                                </span>
                                <img
                                  src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/icon-49.svg"
                                  alt="Icon"
                                  className="text-[15px] box-border caret-transparent inline h-[7.602px] leading-[15px] w-[10.043px] ml-auto md:text-base md:block md:leading-4 md:ml-0"
                                />
                                <img
                                  src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/icon-50.svg"
                                  alt="Icon"
                                  className="text-[15px] box-border caret-transparent hidden h-[7.602px] leading-[15px] w-[10.042px] ml-auto md:text-base md:leading-4 md:ml-0"
                                />
                              </div>
                            </summary>
                            <div
                              role="region"
                              className="text-neutral-700 text-base box-border caret-transparent leading-[22px] text-start overflow-auto mt-0 mb-[15px] px-1.5 md:leading-6 md:text-left md:mt-[30px] after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-neutral-700 after:block after:text-base after:not-italic after:normal-nums after:font-normal after:tracking-[0.6px] after:leading-[22px] after:list-outside after:list-none after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-poppins after:md:leading-6 after:md:text-center"
                            >
                              <p className="box-border caret-transparent leading-[22px] text-start md:leading-6 md:text-left">
                                High cortisol causes belly fat storage and
                                testosterone-to-estrogen conversion creates
                                &quot;soft&quot; body composition. By lowering
                                cortisol and raising testosterone, your body
                                naturally burns fat and builds lean muscle more
                                easily.
                              </p>
                            </div>
                          </details>
                        </div>
                        <div className="text-[15px] self-auto shadow-none box-border caret-transparent grow shrink-0 leading-[27px] max-w-full w-full border-neutral-900/80 overflow-hidden mt-0 pb-0 px-0 rounded-[10px] border-0 border-none md:text-base md:self-start md:shadow-[rgba(49,52,56,0.15)_0px_2px_10px_0px] md:leading-[28.8px] md:max-w-[calc(33.33%_-_13.3333px)] md:w-[calc(33.33%_-_13.3333px)] md:border md:border-neutral-300 md:overflow-visible md:mt-[45px] md:pb-[30px] md:px-[15px] md:border-solid">
                          <details className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                            <summary
                              role="button"
                              className="relative text-[15px] items-center border-l-neutral-900/80 border-r-neutral-900/80 border-t-neutral-900/80 box-border caret-transparent gap-x-2.5 flex flex-row justify-between leading-[15px] gap-y-2.5 py-[5px] border-b-white border-b md:text-base md:border-b-neutral-900/80 md:gap-x-[normal] md:flex-col md:leading-4 md:gap-y-[normal] md:py-[15px] md:border-b-0"
                            >
                              <div className="text-[15px] items-center box-border caret-transparent flex leading-[15px] md:text-base md:[align-items:normal] md:block md:leading-4">
                                <img
                                  src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/44.svg"
                                  alt=""
                                  className="static text-[15px] aspect-[auto_512_/_512] box-border caret-transparent block h-10 leading-[15px] min-h-[auto] min-w-[auto] w-10 mx-0 top-auto md:relative md:text-base md:inline md:h-[100px] md:leading-4 md:min-h-0 md:min-w-0 md:top-[-45px] md:w-[100px] md:mx-auto"
                                />
                                <h3 className="text-slate-800 text-base font-semibold box-border caret-transparent block leading-[22px] max-w-fit min-h-4 min-w-[auto] w-auto mr-auto my-0 px-[15px] md:text-xl md:inline-block md:leading-6 md:mt-[-25px] md:max-w-full md:min-h-[52px] md:min-w-0 md:w-full md:mr-0 md:mb-5 md:px-0">
                                  Man Boobs (Gynecomastia)
                                </h3>
                              </div>
                              <div className="text-[15px] [align-items:normal] box-border caret-transparent gap-x-[normal] block justify-normal leading-[15px] gap-y-[normal] w-auto md:text-base md:items-center md:gap-x-2.5 md:flex md:justify-center md:leading-4 md:gap-y-2.5 md:w-full">
                                <span className="text-[15px] font-normal box-border caret-transparent hidden leading-[15px] min-h-0 min-w-0 text-start no-underline mr-0 md:text-base md:font-bold md:block md:leading-4 md:min-h-[auto] md:min-w-[auto] md:text-center md:underline md:mr-2.5">
                                  see more
                                </span>
                                <img
                                  src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/icon-49.svg"
                                  alt="Icon"
                                  className="text-[15px] box-border caret-transparent inline h-[7.602px] leading-[15px] w-[10.043px] ml-auto md:text-base md:block md:leading-4 md:ml-0"
                                />
                                <img
                                  src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/icon-50.svg"
                                  alt="Icon"
                                  className="text-[15px] box-border caret-transparent hidden h-[7.602px] leading-[15px] w-[10.042px] ml-auto md:text-base md:leading-4 md:ml-0"
                                />
                              </div>
                            </summary>
                            <div
                              role="region"
                              className="text-neutral-700 text-base box-border caret-transparent leading-[22px] text-start overflow-auto mt-0 mb-[15px] px-1.5 md:leading-6 md:text-left md:mt-[30px] after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-neutral-700 after:block after:text-base after:not-italic after:normal-nums after:font-normal after:tracking-[0.6px] after:leading-[22px] after:list-outside after:list-none after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-poppins after:md:leading-6 after:md:text-center"
                            >
                              <p className="box-border caret-transparent leading-[22px] text-start md:leading-6 md:text-left">
                                Excess estrogen from testosterone conversion
                                causes breast tissue growth in men. DIM and
                                Chaga block the aromatase enzyme responsible,
                                while raising testosterone reverses the
                                feminizing effects.
                              </p>
                            </div>
                          </details>
                        </div>
                        <div className="text-[15px] self-auto shadow-none box-border caret-transparent grow shrink-0 leading-[27px] max-w-full w-full border-neutral-900/80 overflow-hidden mt-0 pb-0 px-0 rounded-[10px] border-0 border-none md:text-base md:self-start md:shadow-[rgba(49,52,56,0.15)_0px_2px_10px_0px] md:leading-[28.8px] md:max-w-[calc(33.33%_-_13.3333px)] md:w-[calc(33.33%_-_13.3333px)] md:border md:border-neutral-300 md:overflow-visible md:mt-[45px] md:pb-[30px] md:px-[15px] md:border-solid">
                          <details className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                            <summary
                              role="button"
                              className="relative text-[15px] items-center border-l-neutral-900/80 border-r-neutral-900/80 border-t-neutral-900/80 box-border caret-transparent gap-x-2.5 flex flex-row justify-between leading-[15px] gap-y-2.5 py-[5px] border-b-white border-b md:text-base md:border-b-neutral-900/80 md:gap-x-[normal] md:flex-col md:leading-4 md:gap-y-[normal] md:py-[15px] md:border-b-0"
                            >
                              <div className="text-[15px] items-center box-border caret-transparent flex leading-[15px] md:text-base md:[align-items:normal] md:block md:leading-4">
                                <img
                                  src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/44.svg"
                                  alt=""
                                  className="static text-[15px] aspect-[auto_512_/_512] box-border caret-transparent block h-10 leading-[15px] min-h-[auto] min-w-[auto] w-10 mx-0 top-auto md:relative md:text-base md:inline md:h-[100px] md:leading-4 md:min-h-0 md:min-w-0 md:top-[-45px] md:w-[100px] md:mx-auto"
                                />
                                <h3 className="text-slate-800 text-base font-semibold box-border caret-transparent block leading-[22px] max-w-fit min-h-4 min-w-[auto] w-auto mr-auto my-0 px-[15px] md:text-xl md:inline-block md:leading-6 md:mt-[-25px] md:max-w-full md:min-h-[52px] md:min-w-0 md:w-full md:mr-0 md:mb-5 md:px-0">
                                  Stress &amp; Irritability
                                </h3>
                              </div>
                              <div className="text-[15px] [align-items:normal] box-border caret-transparent gap-x-[normal] block justify-normal leading-[15px] gap-y-[normal] w-auto md:text-base md:items-center md:gap-x-2.5 md:flex md:justify-center md:leading-4 md:gap-y-2.5 md:w-full">
                                <span className="text-[15px] font-normal box-border caret-transparent hidden leading-[15px] min-h-0 min-w-0 text-start no-underline mr-0 md:text-base md:font-bold md:block md:leading-4 md:min-h-[auto] md:min-w-[auto] md:text-center md:underline md:mr-2.5">
                                  see more
                                </span>
                                <img
                                  src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/icon-49.svg"
                                  alt="Icon"
                                  className="text-[15px] box-border caret-transparent inline h-[7.602px] leading-[15px] w-[10.043px] ml-auto md:text-base md:block md:leading-4 md:ml-0"
                                />
                                <img
                                  src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/icon-50.svg"
                                  alt="Icon"
                                  className="text-[15px] box-border caret-transparent hidden h-[7.602px] leading-[15px] w-[10.042px] ml-auto md:text-base md:leading-4 md:ml-0"
                                />
                              </div>
                            </summary>
                            <div
                              role="region"
                              className="text-neutral-700 text-base box-border caret-transparent leading-[22px] text-start overflow-auto mt-0 mb-[15px] px-1.5 md:leading-6 md:text-left md:mt-[30px] after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-neutral-700 after:block after:text-base after:not-italic after:normal-nums after:font-normal after:tracking-[0.6px] after:leading-[22px] after:list-outside after:list-none after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-poppins after:md:leading-6 after:md:text-center"
                            >
                              <p className="box-border caret-transparent leading-[22px] text-start md:leading-6 md:text-left">
                                Ashwagandha and Reishi calm your stress response
                                and lower cortisol by up to 27.9%. You&#39;ll
                                feel calmer, more in control, and emotionally
                                stable, even during high-pressure situations.
                              </p>
                            </div>
                          </details>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
        <div className="text-[15px] bg-stone-50 box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
          <div className="relative text-[15px] items-center box-border caret-transparent flex flex-col-reverse justify-between leading-[27px] max-w-[1400px] text-left z-0 mx-auto p-0 md:text-base md:flex-row md:leading-[28.8px] md:px-[50px] md:py-[60px]">
            <div className="text-[15px] box-border caret-transparent leading-[27px] w-full px-5 py-[30px] md:text-base md:leading-[28.8px] md:w-3/5 md:px-10 md:py-0">
              <div className="text-[15px] box-border caret-transparent leading-[27px] mb-8 md:text-base md:leading-[28.8px]">
                <h2 className="relative text-neutral-900 text-[22px] font-bold box-border caret-transparent leading-8 md:text-3xl md:leading-10 after:accent-auto after:bg-neutral-300 after:bottom-[-30px] after:box-border after:caret-transparent after:text-neutral-900 after:block after:text-[22px] after:not-italic after:normal-nums after:font-bold after:h-px after:tracking-[0.6px] after:leading-8 after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-left after:indent-[0px] after:normal-case after:visible after:w-[75px] after:mx-auto after:my-[15px] after:border-separate after:left-0 after:font-poppins after:md:text-3xl after:md:leading-10">
                  <b className="text-[#C49A43] text-[22px] font-black box-border caret-transparent leading-8 md:text-3xl md:leading-10">
                    25 Times Cheaper Than Separate Supplements
                  </b>
                </h2>
              </div>
              <div className="text-neutral-700 text-lg font-medium box-border caret-transparent tracking-[normal] leading-6">
                Balls &amp; Brains combines testosterone optimization, cognitive
                enhancement, stress reduction, and clean energy in one product.
                Conventionally...
                <ul className="list-disc pl-6 my-[18px]">
                  <li>
                    <b className="font-bold box-border caret-transparent">
                      Tongkat Ali supplement
                    </b>{" "}
                    (clinical dose): $40-60/month
                  </li>
                  <li>
                    <b className="font-bold box-border caret-transparent">
                      Ashwagandha KSM-66
                    </b>
                    : $30-40/month
                  </li>
                  <li>
                    <b className="font-bold box-border caret-transparent">
                      Fadogia Agrestis
                    </b>
                    : $35-45/month
                  </li>
                  <li>
                    <b className="font-bold box-border caret-transparent">
                      Mushroom complex
                    </b>{" "}
                    (Lion&#39;s Mane, Cordyceps, Reishi, Chaga): $40-50/month
                  </li>
                  <li>
                    <b className="font-bold box-border caret-transparent">
                      Pre-workout or energy supplement
                    </b>
                    : $40-50/month
                  </li>
                  <li>
                    <b className="font-bold box-border caret-transparent">
                      Premium coffee
                    </b>
                    : $15-20/month
                  </li>
                </ul>
                <p className="box-border caret-transparent">
                  <b className="font-bold box-border caret-transparent">
                    Total separate cost: $200-265/month
                  </b>
                </p>
                <p className="box-border caret-transparent">
                  <br className="box-border caret-transparent" />
                  At the supplement-recommended standard of clinical doses,
                  buying these separately would cost about{" "}
                  <b className="font-bold box-border caret-transparent">
                    $2,400-3,180 per year
                  </b>
                  , which is{" "}
                  <b className="text-[#C49A43] font-bold box-border caret-transparent">
                    up to 25 times more expensive than Balls &amp; Brains
                    subscription price
                  </b>{" "}
                  ($39/month).
                </p>
                <p className="box-border caret-transparent">
                  <br className="box-border caret-transparent" />
                  Plus you&#39;d be choking down 10+ pills every morning instead
                  of enjoying one delicious cup of coffee.
                </p>
                <p className="box-border caret-transparent">
                  <br className="box-border caret-transparent" />
                  Our sale ends soon, so click &quot;add to cart&quot; to get
                  your Balls &amp; Brains Testosterone Coffee before inventory
                  runs out.
                </p>
              </div>
              <div className="text-[15px] box-border caret-transparent gap-x-3 flex leading-[27px] max-w-full gap-y-3 w-full mt-[15px] md:text-base md:leading-[28.8px] md:max-w-[60%]">
                <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]"></div>
                <div className="text-base box-border caret-transparent tracking-[normal] leading-6"></div>
              </div>
            </div>
            <video
              playsInline
              loop
              muted
              autoPlay
              preload="metadata"
              poster="https://c.animaapp.com/mlgoj96l5DcjEk/assets/109.jpg"
              className="text-[15px] box-border caret-transparent leading-[27px] w-full rounded-none md:text-base md:leading-[28.8px] md:w-2/5 md:rounded-[5px]"
            >
              <source
                src="https://hugterra.com/cdn/shop/videos/c/vp/64bb975629d44661a2ac294836cdd79c/64bb975629d44661a2ac294836cdd79c.HD-1080p-3.3Mbps-33745015.mp4?v=0"
                type="video/mp4"
                className="text-black text-base caret-transparent tracking-[normal] leading-[normal] text-start font-times_new_roman"
              />
              <img
                src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/109.jpg"
                className="text-black text-base caret-transparent tracking-[normal] leading-[normal] text-start font-times_new_roman"
              />
            </video>
          </div>
        </div>
      </section>
      <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
        <div className="text-[15px] box-border caret-transparent leading-[27px] py-9 md:text-base md:leading-[28.8px] md:py-[60px]">
          <div className="text-[15px] box-border caret-transparent leading-[27px] max-w-[1400px] mx-auto px-[15px] md:text-base md:leading-[28.8px] md:px-[50px]">
            <div className="text-[15px] items-center box-border caret-transparent gap-x-[50px] block leading-[27px] list-none gap-y-1 md:text-base md:flex md:leading-[28.8px] md:gap-y-2">
              <div className="text-[15px] box-border caret-transparent grow shrink-0 leading-[27px] max-w-full min-h-0 min-w-0 w-full md:text-base md:leading-[28.8px] md:max-w-[calc(50%_-_25px)] md:min-h-[auto] md:min-w-[auto] md:w-[calc(50%_-_25px)]">
                <div className="text-[15px] items-center box-border caret-transparent gap-x-[50px] flex flex-col justify-center leading-[27px] gap-y-[30px] md:text-base md:flex-row md:justify-between md:leading-[28.8px] md:gap-y-[normal]">
                  <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                    <h2 className="text-neutral-900 text-[34px] font-bold box-border caret-transparent leading-[44px] text-center mb-5 md:leading-8">
                      Real{" "}
                      <b className="text-[#C49A43] font-black box-border caret-transparent leading-[44px] md:leading-8">
                        Results
                      </b>
                      , Real People
                    </h2>
                    <div className="text-neutral-700 text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                      <p className="text-base box-border caret-transparent leading-6 text-center w-full mx-auto md:text-[15px] md:w-auto">
                        We conducted a pilot study where{" "}
                        <b className="text-[#C49A43] text-base font-bold box-border caret-transparent md:text-[15px]">
                          287 men aged 35-60 with confirmed low testosterone
                        </b>{" "}
                        (under 450 ng/dL) used Balls &amp; Brains for 8-12
                        weeks. Here are the results:
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-[15px] box-border caret-transparent grow shrink-0 leading-[27px] max-w-full min-h-0 min-w-0 w-full md:text-base md:leading-[28.8px] md:max-w-[calc(50%_-_25px)] md:min-h-[auto] md:min-w-[auto] md:w-[calc(50%_-_25px)]">
                <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                  <div className="text-[15px] box-border caret-transparent leading-[27px] pt-[25px] md:text-base md:leading-[28.8px] md:pt-0">
                    <div className="text-[15px] items-center box-border caret-transparent flex leading-[27px] border-neutral-200 py-3.5 border-b md:text-base md:leading-[28.8px]">
                      <div className="text-[15px] bg-[conic-gradient(rgb(196,154,67)_20deg,rgb(196,154,67)_89%,rgb(235,239,242)_0deg)] box-border caret-transparent leading-[27px] mr-2.5 rounded-[50%] md:text-base md:leading-[28.8px] md:mr-5">
                        <div className="text-[#C49A43] text-lg font-bold items-center bg-white box-border caret-transparent flex h-[55px] justify-center leading-[22px] w-[55px] m-[5px] rounded-[50%] md:text-xl md:h-[70px] md:leading-9 md:w-[70px] md:m-[7px]">
                          <div className="text-lg box-border caret-transparent leading-[22px] md:text-xl md:leading-9">
                            89
                          </div>
                          %
                        </div>
                      </div>
                      <div className="text-neutral-700 text-sm box-border caret-transparent tracking-[normal] leading-5 md:text-[15px] md:leading-7">
                        of users reported noticeable energy improvement within
                        the first week (no 2pm crash).
                      </div>
                    </div>
                    <div className="text-[15px] items-center box-border caret-transparent flex leading-[27px] border-neutral-200 py-3.5 border-b md:text-base md:leading-[28.8px]">
                      <div className="text-[15px] bg-[conic-gradient(rgb(196,154,67)_20deg,rgb(196,154,67)_87%,rgb(235,239,242)_0deg)] box-border caret-transparent leading-[27px] mr-2.5 rounded-[50%] md:text-base md:leading-[28.8px] md:mr-5">
                        <div className="text-[#C49A43] text-lg font-bold items-center bg-white box-border caret-transparent flex h-[55px] justify-center leading-[22px] w-[55px] m-[5px] rounded-[50%] md:text-xl md:h-[70px] md:leading-9 md:w-[70px] md:m-[7px]">
                          <div className="text-lg box-border caret-transparent leading-[22px] md:text-xl md:leading-9">
                            87
                          </div>
                          %
                        </div>
                      </div>
                      <div className="text-neutral-700 text-sm box-border caret-transparent tracking-[normal] leading-5 md:text-[15px] md:leading-7">
                        of users experienced improved mental clarity and focus
                        within 14 days.
                      </div>
                    </div>
                    <div className="text-[15px] items-center box-border caret-transparent flex leading-[27px] border-neutral-200 py-3.5 border-b md:text-base md:leading-[28.8px]">
                      <div className="text-[15px] bg-[conic-gradient(rgb(196,154,67)_20deg,rgb(196,154,67)_84%,rgb(235,239,242)_0deg)] box-border caret-transparent leading-[27px] mr-2.5 rounded-[50%] md:text-base md:leading-[28.8px] md:mr-5">
                        <div className="text-[#C49A43] text-lg font-bold items-center bg-white box-border caret-transparent flex h-[55px] justify-center leading-[22px] w-[55px] m-[5px] rounded-[50%] md:text-xl md:h-[70px] md:leading-9 md:w-[70px] md:m-[7px]">
                          <div className="text-lg box-border caret-transparent leading-[22px] md:text-xl md:leading-9">
                            84
                          </div>
                          %
                        </div>
                      </div>
                      <div className="text-neutral-700 text-sm box-border caret-transparent tracking-[normal] leading-5 md:text-[15px] md:leading-7">
                        of users reported return of morning wood and improved
                        libido within 4 weeks.
                      </div>
                    </div>
                    <div className="text-[15px] items-center box-border caret-transparent flex leading-[27px] border-neutral-200 py-3.5 border-b md:text-base md:leading-[28.8px]">
                      <div className="text-[15px] bg-[conic-gradient(rgb(196,154,67)_20deg,rgb(196,154,67)_91%,rgb(235,239,242)_0deg)] box-border caret-transparent leading-[27px] mr-2.5 rounded-[50%] md:text-base md:leading-[28.8px] md:mr-5">
                        <div className="text-[#C49A43] text-lg font-bold items-center bg-white box-border caret-transparent flex h-[55px] justify-center leading-[22px] w-[55px] m-[5px] rounded-[50%] md:text-xl md:h-[70px] md:leading-9 md:w-[70px] md:m-[7px]">
                          <div className="text-lg box-border caret-transparent leading-[22px] md:text-xl md:leading-9">
                            91
                          </div>
                          %
                        </div>
                      </div>
                      <div className="text-neutral-700 text-sm box-border caret-transparent tracking-[normal] leading-5 md:text-[15px] md:leading-7">
                        of users who retested blood work showed measurable
                        testosterone increases after 8 weeks (average increase:
                        32%).
                      </div>
                    </div>
                    <div className="text-[15px] items-center box-border caret-transparent flex leading-[27px] py-3.5 md:text-base md:leading-[28.8px]">
                      <div className="text-[15px] bg-[conic-gradient(rgb(196,154,67)_20deg,rgb(196,154,67)_88%,rgb(235,239,242)_0deg)] box-border caret-transparent leading-[27px] mr-2.5 rounded-[50%] md:text-base md:leading-[28.8px] md:mr-5">
                        <div className="text-[#C49A43] text-lg font-bold items-center bg-white box-border caret-transparent flex h-[55px] justify-center leading-[22px] w-[55px] m-[5px] rounded-[50%] md:text-xl md:h-[70px] md:leading-9 md:w-[70px] md:m-[7px]">
                          <div className="text-lg box-border caret-transparent leading-[22px] md:text-xl md:leading-9">
                            88
                          </div>
                          %
                        </div>
                      </div>
                      <div className="text-neutral-700 text-sm box-border caret-transparent tracking-[normal] leading-5 md:text-[15px] md:leading-7">
                        of users reported visible body composition changes
                        (leaner waist, more muscle definition) within 8-10
                        weeks.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <section className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
        <div className="text-[15px] bg-[#141414] box-border caret-transparent leading-[27px] py-[30px] md:text-base md:leading-[28.8px]">
          <div className="py-8 text-[15px] box-border caret-transparent leading-[27px] max-w-[1400px] mx-auto px-[15px] md:text-base md:leading-[28.8px] md:px-[50px]">
            <ComparisonTable />
          </div>
        </div>
      </section>
      <FAQSection />
      <ReviewsList />
      <StickyAddToCart />
    </main>
  );
};
