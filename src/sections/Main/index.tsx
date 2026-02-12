import { ProductSection } from "@/sections/ProductSection";
import { CustomerReviewsSection } from "@/sections/CustomerReviewsSection";
import { TrustBadges } from "@/sections/TrustBadges";
import { ContentSection } from "@/sections/ContentSection";
import { FAQSection } from "@/sections/FAQSection";
import { ReviewsList } from "@/sections/ReviewsList";
import { StickyAddToCart } from "@/sections/StickyAddToCart";

export const Main = () => {
  return (
    <main
      role="main"
      className="text-[15px] box-border caret-transparent leading-[27px] mb-[50px] md:text-base md:leading-[28.8px] md:mb-20"
    >
      <ProductSection />
      <CustomerReviewsSection />
      <TrustBadges />
      <ContentSection />
      <section className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
        <div className="text-[15px] bg-slate-100 box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
          <div className="relative text-[15px] items-center box-border caret-transparent flex flex-col-reverse justify-between leading-[27px] max-w-[1400px] text-left z-0 mx-auto pb-0 px-0 md:text-base md:flex-row md:leading-[28.8px] md:pb-[60px] md:px-[50px]">
            <div className="text-[15px] box-border caret-transparent leading-[27px] w-full px-5 py-[30px] md:text-base md:leading-[28.8px] md:w-3/5 md:px-10 md:py-0">
              <div className="text-[15px] box-border caret-transparent leading-[27px] mb-8 md:text-base md:leading-[28.8px]">
                <h2 className="relative text-neutral-900 text-[22px] font-bold box-border caret-transparent leading-8 md:text-3xl md:leading-10 after:accent-auto after:bg-neutral-300 after:bottom-[-30px] after:box-border after:caret-transparent after:text-neutral-900 after:block after:text-[22px] after:not-italic after:normal-nums after:font-bold after:h-px after:tracking-[0.6px] after:leading-8 after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-left after:indent-[0px] after:normal-case after:visible after:w-[75px] after:mx-auto after:my-[15px] after:border-separate after:left-0 after:font-poppins after:md:text-3xl after:md:leading-10">
                  Restore Your Neck’s Natural Curve to{" "}
                  <b className="text-blue-500 text-[22px] font-black box-border caret-transparent leading-8 md:text-3xl md:leading-10">
                    Ease Neck Pain
                  </b>
                </h2>
              </div>
              <div className="text-neutral-700 text-lg font-medium box-border caret-transparent tracking-[normal] leading-6">
                Modern activities{" "}
                <u className="box-border caret-transparent underline">
                  push the head further forward than what’s normal
                </u>
                , this causes our muscles to tighten and compensate,{" "}
                <span className="text-red-400 box-border caret-transparent">
                  <strong className="font-bold box-border caret-transparent">
                    leaving our necks stuck in this position
                  </strong>
                </span>
                all the time.
                <p className="box-border caret-transparent">
                  <br className="box-border caret-transparent" />
                  But what{" "}
                  <u className="box-border caret-transparent underline">
                    makes things worse
                  </u>
                  is that when muscles are stressed and contracted, they{" "}
                  <span className="text-red-400 box-border caret-transparent">
                    <strong className="font-bold box-border caret-transparent">
                      choke off their own blood supply.
                    </strong>
                  </span>
                  So even though your body is desperately trying to pump more
                  blood in your neck area to strengthen the muscles, it simply
                  can’t.
                </p>
                <p className="box-border caret-transparent">
                  <br className="box-border caret-transparent" />
                </p>
                To restore the neck&#39;s natural curve, we equipped the
                Hugterra Massager with{" "}
                <u className="box-border caret-transparent underline">
                  electrical muscle stimulation, or EMS as we usually call it
                </u>
                . This technology{" "}
                <b className="text-sky-700 font-bold box-border caret-transparent">
                  contracts your muscles through gentle electrical currents
                </b>
                - basically mimicking exercise.
                <p className="box-border caret-transparent">
                  <br className="box-border caret-transparent" />
                  When you lay down on it, it stretches your neck at the perfect
                  26° angle, which is{" "}
                  <b className="text-sky-700 font-bold box-border caret-transparent">
                    the most effective one when it comes to decompressing your
                    spine.
                  </b>
                  At the same time, the small electrical impulses force your
                  muscles to{" "}
                  <u className="box-border caret-transparent underline">
                    contract, and act like pumps, naturally pushing blood
                    through your neck
                  </u>
                  &amp; improving blood flow.
                </p>
                <p className="box-border caret-transparent">
                  <br className="box-border caret-transparent" />
                  This allows your{" "}
                  <u className="box-border caret-transparent underline">
                    muscles to relax, and return to their natural position,
                  </u>
                  relieving all of the pressure from your cervical spine, and{" "}
                  <b className="text-sky-700 font-bold box-border caret-transparent">
                    eliminating the root cause of neck pain.
                  </b>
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
      <section className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
        <div className="text-[15px] bg-fixed bg-white box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
          <div className="relative text-[15px] items-center box-border caret-transparent flex flex-col-reverse justify-between leading-[27px] max-w-[1400px] text-right z-0 mx-auto p-0 md:text-base md:flex-row-reverse md:leading-[28.8px] md:px-[50px] md:py-[60px]">
            <div className="text-[15px] box-border caret-transparent leading-[27px] text-left w-full px-5 py-[30px] md:text-base md:leading-[28.8px] md:w-3/5 md:px-10 md:py-0">
              <div className="text-[15px] box-border caret-transparent leading-[27px] mb-8 md:text-base md:leading-[28.8px]">
                <h2 className="relative text-neutral-900 text-[22px] font-bold box-border caret-transparent leading-8 md:text-3xl md:leading-10 after:accent-auto after:bg-neutral-300 after:bottom-[-30px] after:box-border after:caret-transparent after:text-neutral-900 after:block after:text-[22px] after:not-italic after:normal-nums after:font-bold after:h-px after:tracking-[0.6px] after:leading-8 after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-left after:indent-[0px] after:normal-case after:visible after:w-[75px] after:mx-auto after:my-[15px] after:border-separate after:left-0 after:font-poppins after:md:text-3xl after:md:leading-10">
                  Other Clinically{" "}
                  <b className="text-blue-500 text-[22px] font-black box-border caret-transparent leading-8 md:text-3xl md:leading-10">
                    Proven Benefits of EMS
                  </b>
                </h2>
              </div>
              <div className="text-neutral-700 text-lg font-medium box-border caret-transparent tracking-[normal] leading-6">
                EMS provides pain relief through{" "}
                <u className="box-border caret-transparent underline">
                  stimulating the release of endorphins, our body’s natural pain
                  killers.
                </u>
                <p className="box-border caret-transparent">
                  <br className="box-border caret-transparent" />
                  It&#39;s also proven to strengthen muscles by contracting them
                  - which makes them stronger,{" "}
                  <b className="text-sky-700 font-bold box-border caret-transparent">
                    making it easier to start moving around again, and improving
                    neck’s mobility.
                  </b>
                </p>
                <p className="box-border caret-transparent">
                  <br className="box-border caret-transparent" />
                  EMS also stimulates the nerves through gentle currents,
                  helping them regenerate &amp; repair to combat neck &amp;
                  shoulder pain.
                </p>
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
                    87% of users were able to{" "}
                    <u className="box-border caret-transparent underline">
                      alleviate TMJ &amp; tension headaches
                    </u>
                    after 7 days of consistent use (15-20 min/day)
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
      <section className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
        <div className="text-[15px] bg-neutral-800 box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
          <div className="relative text-[15px] items-center box-border caret-transparent flex flex-col-reverse justify-between leading-[27px] max-w-[1400px] text-left z-0 mx-auto p-0 md:text-base md:flex-row md:leading-[28.8px] md:px-[50px] md:py-[60px]">
            <div className="text-[15px] box-border caret-transparent leading-[27px] w-full px-5 py-[30px] md:text-base md:leading-[28.8px] md:w-3/5 md:px-10 md:py-0">
              <div className="text-[15px] box-border caret-transparent leading-[27px] mb-8 md:text-base md:leading-[28.8px]">
                <h2 className="relative text-white text-[22px] font-bold box-border caret-transparent leading-8 md:text-3xl md:leading-10 after:accent-auto after:bg-neutral-300 after:bottom-[-30px] after:box-border after:caret-transparent after:text-white after:block after:text-[22px] after:not-italic after:normal-nums after:font-bold after:h-px after:tracking-[0.6px] after:leading-8 after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-left after:indent-[0px] after:normal-case after:visible after:w-[75px] after:mx-auto after:my-[15px] after:border-separate after:left-0 after:font-poppins after:md:text-3xl after:md:leading-10">
                  Speed Up{" "}
                  <b className="text-red-400 text-[22px] font-black box-border caret-transparent leading-8 md:text-3xl md:leading-10">
                    Healing With Heat
                  </b>
                  Therapy
                </h2>
              </div>
              <div className="text-white text-lg font-medium box-border caret-transparent tracking-[normal] leading-6">
                Using adjustable, soothing warmth, Hugterra{" "}
                <u className="box-border caret-transparent underline">
                  naturally increases blood circulation
                </u>
                by dilating &amp; widening the blood vessels in the neck area,{" "}
                <b className="font-bold box-border caret-transparent">
                  allowing more room for fluid to pass through.
                </b>
                <p className="box-border caret-transparent">
                  <br className="box-border caret-transparent" />
                </p>
                Enhanced blood flow helps deliver more oxygen &amp; healthy
                nutrients to your neck muscles, and head, which{" "}
                <b className="font-bold box-border caret-transparent">
                  speeds up your body’s healing abilities &amp; gets rid of
                  inflammation.
                </b>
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
                    Heat therapy is a clinically proven, effective method to
                    alleviate muscle cramps &amp; recover from injuries.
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
      <section className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
        <div className="text-[15px] bg-fixed bg-white box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
          <div className="relative text-[15px] items-center box-border caret-transparent flex flex-col-reverse justify-between leading-[27px] max-w-[1400px] text-right z-0 mx-auto p-0 md:text-base md:flex-row-reverse md:leading-[28.8px] md:px-[50px] md:py-[60px]">
            <div className="text-[15px] box-border caret-transparent leading-[27px] text-left w-full px-5 py-[30px] md:text-base md:leading-[28.8px] md:w-3/5 md:px-10 md:py-0">
              <div className="text-[15px] box-border caret-transparent leading-[27px] mb-8 md:text-base md:leading-[28.8px]">
                <h2 className="relative text-neutral-900 text-[22px] font-bold box-border caret-transparent leading-8 md:text-3xl md:leading-10 after:accent-auto after:bg-neutral-300 after:bottom-[-30px] after:box-border after:caret-transparent after:text-neutral-900 after:block after:text-[22px] after:not-italic after:normal-nums after:font-bold after:h-px after:tracking-[0.6px] after:leading-8 after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-left after:indent-[0px] after:normal-case after:visible after:w-[75px] after:mx-auto after:my-[15px] after:border-separate after:left-0 after:font-poppins after:md:text-3xl after:md:leading-10">
                  Reduce Inflammation With{" "}
                  <b className="text-blue-500 text-[22px] font-black box-border caret-transparent leading-8 md:text-3xl md:leading-10">
                    Massage Therapy
                  </b>
                </h2>
              </div>
              <div className="text-neutral-700 text-lg font-medium box-border caret-transparent tracking-[normal] leading-6">
                As a panicked reaction to combat the damage caused by excessive
                tension in the neck,{" "}
                <u className="box-border caret-transparent underline">
                  our immune system excessively produces inflammatory
                  substances.
                </u>
                <p className="box-border caret-transparent">
                  <br className="box-border caret-transparent" />
                </p>
                The Hugterra Massager uses massage pads, which were proven in
                recent studies to{" "}
                <b className="text-sky-700 font-bold box-border caret-transparent">
                  reduce the release of pro-inflammatory substances{" "}
                </b>
                and promote anti-inflammatory cytokines, thus creating an
                environment that is more conducive to{" "}
                <b className="text-sky-700 font-bold box-border caret-transparent">
                  nerve &amp; tissue healing.
                </b>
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
                    Promotes cellular repair &amp; regeneration, aiding in the
                    recovery of damaged tissues &amp; nerves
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
      <section className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
        <div className="text-[15px] bg-indigo-50 box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
          <div className="relative text-[15px] items-center box-border caret-transparent flex flex-col-reverse justify-between leading-[27px] max-w-[1400px] text-left z-0 mx-auto p-0 md:text-base md:flex-row md:leading-[28.8px] md:px-[50px] md:py-[60px]">
            <div className="text-[15px] box-border caret-transparent leading-[27px] w-full px-5 py-[30px] md:text-base md:leading-[28.8px] md:w-3/5 md:px-10 md:py-0">
              <div className="text-[15px] box-border caret-transparent leading-[27px] mb-8 md:text-base md:leading-[28.8px]">
                <h2 className="relative text-neutral-900 text-[22px] font-bold box-border caret-transparent leading-8 md:text-3xl md:leading-10 after:accent-auto after:bg-neutral-300 after:bottom-[-30px] after:box-border after:caret-transparent after:text-neutral-900 after:block after:text-[22px] after:not-italic after:normal-nums after:font-bold after:h-px after:tracking-[0.6px] after:leading-8 after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-left after:indent-[0px] after:normal-case after:visible after:w-[75px] after:mx-auto after:my-[15px] after:border-separate after:left-0 after:font-poppins after:md:text-3xl after:md:leading-10">
                  <b className="text-blue-500 text-[22px] font-black box-border caret-transparent leading-8 md:text-3xl md:leading-10">
                    Relieve Tension Headaches,
                  </b>
                  Neck, Shoulder and Upper Back Pain
                </h2>
              </div>
              <div className="text-neutral-700 text-lg font-medium box-border caret-transparent tracking-[normal] leading-6">
                By laying down on the Hugterra Massager, you’re benefiting from
                the{" "}
                <b className="text-sky-700 font-bold box-border caret-transparent">
                  4 most effective techniques known to medicine
                </b>
                for muscle relaxation, and tissue healing, this:
                <ul className="box-border caret-transparent my-[18px] pl-0">
                  <li className="relative items-center box-border caret-transparent inline-block list-none mb-4 pl-[30px] before:accent-auto before:bg-[url('https://hugterra.com/cdn/shop/files/check_d0130596-a6e2-438f-9cdc-1ff4e0a24f2b.png')] before:bg-no-repeat before:bg-cover before:box-border before:caret-transparent before:text-neutral-700 before:flex before:shrink-0 before:text-lg before:not-italic before:normal-nums before:font-medium before:h-[18px] before:tracking-[normal] before:leading-6 before:list-outside before:list-none before:pointer-events-auto before:absolute before:text-left before:indent-[0px] before:normal-case before:visible before:w-[18px] before:border-separate before:left-0 before:top-[3px] before:font-poppins before:md:h-[22px] before:md:w-[22px]">
                    <u className="box-border caret-transparent underline">
                      Significantly reduces neck pain
                    </u>
                    by stimulating the release of endorphins.
                  </li>
                </ul>
                <ul className="box-border caret-transparent my-[18px] pl-0">
                  <li className="relative items-center box-border caret-transparent inline-block list-none mb-4 pl-[30px] before:accent-auto before:bg-[url('https://hugterra.com/cdn/shop/files/check_d0130596-a6e2-438f-9cdc-1ff4e0a24f2b.png')] before:bg-no-repeat before:bg-cover before:box-border before:caret-transparent before:text-neutral-700 before:flex before:shrink-0 before:text-lg before:not-italic before:normal-nums before:font-medium before:h-[18px] before:tracking-[normal] before:leading-6 before:list-outside before:list-none before:pointer-events-auto before:absolute before:text-left before:indent-[0px] before:normal-case before:visible before:w-[18px] before:border-separate before:left-0 before:top-[3px] before:font-poppins before:md:h-[22px] before:md:w-[22px]">
                    <u className="box-border caret-transparent underline">
                      Increases the recovery rate
                    </u>
                    by enhancing the delivery of oxygen and healthy nutrients
                    via improved blood flow to the affected area.
                  </li>
                </ul>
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
              poster="https://c.animaapp.com/mlgoj96l5DcjEk/assets/70.jpg"
              className="text-[15px] box-border caret-transparent leading-[27px] w-full rounded-none md:text-base md:leading-[28.8px] md:w-2/5 md:rounded-[5px]"
            >
              <source
                src="https://hugterra.com/cdn/shop/videos/c/vp/5e9ec00e3cc745cbb15f2a8a9b1eac70/5e9ec00e3cc745cbb15f2a8a9b1eac70.HD-1080p-2.5Mbps-33982662.mp4?v=0"
                type="video/mp4"
                className="text-black text-base caret-transparent tracking-[normal] leading-[normal] text-start font-times_new_roman"
              />
              <img
                src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/70.jpg"
                className="text-black text-base caret-transparent tracking-[normal] leading-[normal] text-start font-times_new_roman"
              />
            </video>
          </div>
        </div>
      </section>
      <section className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
        <div className="text-[15px] bg-indigo-50 box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
          <div className="relative text-[15px] items-center box-border caret-transparent flex flex-col-reverse justify-between leading-[27px] max-w-[1400px] text-left z-0 mx-auto p-0 md:text-base md:flex-row md:leading-[28.8px] md:px-[50px] md:py-[60px]">
            <div className="text-[15px] box-border caret-transparent leading-[27px] text-left w-full px-5 py-[30px] md:text-base md:leading-[28.8px] md:w-3/5 md:px-10 md:py-0">
              <div className="text-[15px] box-border caret-transparent leading-[27px] mb-8 md:text-base md:leading-[28.8px]">
                <h2 className="relative text-neutral-900 text-[22px] font-bold box-border caret-transparent leading-8 md:text-3xl md:leading-10 after:accent-auto after:bg-neutral-300 after:bottom-[-30px] after:box-border after:caret-transparent after:text-neutral-900 after:block after:text-[22px] after:not-italic after:normal-nums after:font-bold after:h-px after:tracking-[0.6px] after:leading-8 after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-left after:indent-[0px] after:normal-case after:visible after:w-[75px] after:mx-auto after:my-[15px] after:border-separate after:left-0 after:font-poppins after:md:text-3xl after:md:leading-10">
                  <b className="text-blue-500 text-[22px] font-black box-border caret-transparent leading-8 md:text-3xl md:leading-10">
                    Tired of Reading?
                  </b>
                  Here&#39;s a Message From Our Founder, Dr. Alexander Brown
                </h2>
              </div>
              <div className="text-neutral-700 text-lg font-medium box-border caret-transparent tracking-[normal] leading-6">
                My name’s Alexander, and I’m one of the co-founders at{" "}
                <b className="text-sky-700 font-bold box-border caret-transparent">
                  Hugterra.{" "}
                </b>
                <p className="box-border caret-transparent">
                  <br className="box-border caret-transparent" />
                </p>
                When new customers come across the site, the same questions
                routinely get asked.
                <p className="box-border caret-transparent">
                  <br className="box-border caret-transparent" />
                </p>
                So, I decided to answer them in this video, and explain a little
                bit more about our product.{" "}
                <u className="box-border caret-transparent underline">
                  Watch to find out more!
                </u>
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
                    <b className="text-blue-500 text-[28px] font-black box-border caret-transparent leading-[33px] text-left md:text-[45px] md:leading-[52px] md:text-center">
                      Beneficial
                    </b>
                    Against Multiple Health Issues
                  </h2>
                </div>
                <div className="text-[15px] box-border caret-transparent leading-[27px] max-w-[812px] mx-auto md:text-base md:leading-[28.8px]">
                  <div className="text-neutral-700 text-base box-border caret-transparent tracking-[normal] leading-6 text-left w-full mb-5 md:text-center md:w-auto md:mb-[55px]">
                    <div className="box-border caret-transparent text-left md:text-center">
                      With the help of{" "}
                      <u className="box-border caret-transparent text-left underline md:text-center">
                        top chiropractors &amp; a team of medical professionals
                      </u>
                      , it took us 2 years and $178,000 in laboratory tests to
                      develop the Hugterra Massager, and it&#39;s proven to help
                      against the most common health issues, such as:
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
                                  Neck Pain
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
                              className="text-neutral-700 text-base box-border caret-transparent leading-[22px] text-start overflow-auto mt-0 mb-[15px] px-1.5 md:leading-6 md:text-center md:mt-[30px] after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-neutral-700 after:block after:text-base after:not-italic after:normal-nums after:font-normal after:tracking-[0.6px] after:leading-[22px] after:list-outside after:list-none after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-poppins after:md:leading-6 after:md:text-center"
                            >
                              <p className="box-border caret-transparent leading-[22px] text-start md:leading-6 md:text-center">
                                The Hugterra Massager uses a unique combination
                                of technologies to gently stretch and decompress
                                the cervical spine, releasing painful, trapped
                                nerves and almost instantly alleviating the
                                pain.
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
                                  Neck Stiffness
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
                              className="text-neutral-700 text-base box-border caret-transparent leading-[22px] text-start overflow-auto mt-0 mb-[15px] px-1.5 md:leading-6 md:text-center md:mt-[30px] after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-neutral-700 after:block after:text-base after:not-italic after:normal-nums after:font-normal after:tracking-[0.6px] after:leading-[22px] after:list-outside after:list-none after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-poppins after:md:leading-6 after:md:text-center"
                            >
                              <p className="box-border caret-transparent leading-[22px] text-start md:leading-6 md:text-center">
                                Using EMS and heating therapy, Hugterra
                                naturally improves blood circulation and relaxes
                                tight muscles. This relieves discomfort and the
                                nagging feeling of tension in the neck.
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
                                  Neck Hump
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
                              className="text-neutral-700 text-base box-border caret-transparent leading-[22px] text-start overflow-auto mt-0 mb-[15px] px-1.5 md:leading-6 md:text-center md:mt-[30px] after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-neutral-700 after:block after:text-base after:not-italic after:normal-nums after:font-normal after:tracking-[0.6px] after:leading-[22px] after:list-outside after:list-none after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-poppins after:md:leading-6 after:md:text-center"
                            >
                              <p className="box-border caret-transparent leading-[22px] text-start md:leading-6 md:text-center">
                                Hugterra stretches the neck at the optimal
                                26-degree angle, which has been proven to be the
                                most effective for lengthening the tight muscles
                                that pull the neck forward. This restores the
                                natural curvature of the neck in as little as 14
                                days, removing that unsightly neck hump and
                                reversing forward head posture.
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
                                  Tension Headaches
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
                              className="text-neutral-700 text-base box-border caret-transparent leading-[22px] text-start overflow-auto mt-0 mb-[15px] px-1.5 md:leading-6 md:text-center md:mt-[30px] after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-neutral-700 after:block after:text-base after:not-italic after:normal-nums after:font-normal after:tracking-[0.6px] after:leading-[22px] after:list-outside after:list-none after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-poppins after:md:leading-6 after:md:text-center"
                            >
                              <p className="box-border caret-transparent leading-[22px] text-start md:leading-6 md:text-center">
                                Using EMS, heating, stretching and massage,
                                Hugterra dilates the blood vessels, improving
                                blood flow to the neck and head, thereby easing
                                tension headaches.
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
                                  Arm &amp; Upper Back Pain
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
                              className="text-neutral-700 text-base box-border caret-transparent leading-[22px] text-start overflow-auto mt-0 mb-[15px] px-1.5 md:leading-6 md:text-center md:mt-[30px] after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-neutral-700 after:block after:text-base after:not-italic after:normal-nums after:font-normal after:tracking-[0.6px] after:leading-[22px] after:list-outside after:list-none after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-poppins after:md:leading-6 after:md:text-center"
                            >
                              <p className="box-border caret-transparent leading-[22px] text-start md:leading-6 md:text-center">
                                When the nerves in your neck get pinched, the
                                pain starts radiating through your upper back,
                                shoulder, and even arm. Hugterra releases these
                                trapped nerves using stretching and EMS,
                                allowing them to breathe and repair. This almost
                                instantly relieves the pain in those areas.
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
                                  Stress Relief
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
                              className="text-neutral-700 text-base box-border caret-transparent leading-[22px] text-start overflow-auto mt-0 mb-[15px] px-1.5 md:leading-6 md:text-center md:mt-[30px] after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-neutral-700 after:block after:text-base after:not-italic after:normal-nums after:font-normal after:tracking-[0.6px] after:leading-[22px] after:list-outside after:list-none after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-poppins after:md:leading-6 after:md:text-center"
                            >
                              <p className="box-border caret-transparent leading-[22px] text-start md:leading-6 md:text-center">
                                Stretching with the Hugterra Massager has been
                                proven to increase serotonin levels—the hormone
                                that helps stabilize mood, reduce stress, and
                                generally make us feel good, this helps when
                                going through stressful situations, or unwinding
                                after a long day.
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
        <div className="text-[15px] bg-indigo-50 box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
          <div className="relative text-[15px] items-center box-border caret-transparent flex flex-col-reverse justify-between leading-[27px] max-w-[1400px] text-left z-0 mx-auto p-0 md:text-base md:flex-row md:leading-[28.8px] md:px-[50px] md:py-[60px]">
            <div className="text-[15px] box-border caret-transparent leading-[27px] w-full px-5 py-[30px] md:text-base md:leading-[28.8px] md:w-3/5 md:px-10 md:py-0">
              <div className="text-[15px] box-border caret-transparent leading-[27px] mb-8 md:text-base md:leading-[28.8px]">
                <h2 className="relative text-neutral-900 text-[22px] font-bold box-border caret-transparent leading-8 md:text-3xl md:leading-10 after:accent-auto after:bg-neutral-300 after:bottom-[-30px] after:box-border after:caret-transparent after:text-neutral-900 after:block after:text-[22px] after:not-italic after:normal-nums after:font-bold after:h-px after:tracking-[0.6px] after:leading-8 after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-left after:indent-[0px] after:normal-case after:visible after:w-[75px] after:mx-auto after:my-[15px] after:border-separate after:left-0 after:font-poppins after:md:text-3xl after:md:leading-10">
                  <b className="text-blue-500 text-[22px] font-black box-border caret-transparent leading-8 md:text-3xl md:leading-10">
                    25 Times Cheaper
                  </b>
                  Than a Therapy Session
                </h2>
              </div>
              <div className="text-neutral-700 text-lg font-medium box-border caret-transparent tracking-[normal] leading-6">
                Hugterra combines therapeutic{" "}
                <b className="text-sky-700 font-bold box-border caret-transparent">
                  EMS
                </b>
                ,{" "}
                <b className="text-sky-700 font-bold box-border caret-transparent">
                  massage
                </b>
                therapy, restorative{" "}
                <b className="text-sky-700 font-bold box-border caret-transparent">
                  heat therapy
                </b>
                , and{" "}
                <b className="text-sky-700 font-bold box-border caret-transparent">
                  stretching
                </b>
                cleverly packaged inside a device you can use in the comfort of
                your home. Conventionally…
                <ul className="box-border caret-transparent my-[18px] pl-0">
                  <li className="relative items-center box-border caret-transparent inline-block list-none mb-4 pl-[30px] before:accent-auto before:bg-[url('https://hugterra.com/cdn/shop/files/check_d0130596-a6e2-438f-9cdc-1ff4e0a24f2b.png')] before:bg-no-repeat before:bg-cover before:box-border before:caret-transparent before:text-neutral-700 before:flex before:shrink-0 before:text-lg before:not-italic before:normal-nums before:font-medium before:h-[18px] before:tracking-[normal] before:leading-6 before:list-outside before:list-none before:pointer-events-auto before:absolute before:text-left before:indent-[0px] before:normal-case before:visible before:w-[18px] before:border-separate before:left-0 before:top-[3px] before:font-poppins before:md:h-[22px] before:md:w-[22px]">
                    EMS costs about{" "}
                    <u className="box-border caret-transparent underline">
                      $75-$150
                    </u>
                    per session.
                  </li>
                </ul>
                <ul className="box-border caret-transparent my-[18px] pl-0">
                  <li className="relative items-center box-border caret-transparent inline-block list-none mb-4 pl-[30px] before:accent-auto before:bg-[url('https://hugterra.com/cdn/shop/files/check_d0130596-a6e2-438f-9cdc-1ff4e0a24f2b.png')] before:bg-no-repeat before:bg-cover before:box-border before:caret-transparent before:text-neutral-700 before:flex before:shrink-0 before:text-lg before:not-italic before:normal-nums before:font-medium before:h-[18px] before:tracking-[normal] before:leading-6 before:list-outside before:list-none before:pointer-events-auto before:absolute before:text-left before:indent-[0px] before:normal-case before:visible before:w-[18px] before:border-separate before:left-0 before:top-[3px] before:font-poppins before:md:h-[22px] before:md:w-[22px]">
                    Massage Therapy costs around{" "}
                    <u className="box-border caret-transparent underline">
                      $50 to $120
                    </u>
                    per session.
                  </li>
                </ul>
                <ul className="box-border caret-transparent my-[18px] pl-0">
                  <li className="relative items-center box-border caret-transparent inline-block list-none mb-4 pl-[30px] before:accent-auto before:bg-[url('https://hugterra.com/cdn/shop/files/check_d0130596-a6e2-438f-9cdc-1ff4e0a24f2b.png')] before:bg-no-repeat before:bg-cover before:box-border before:caret-transparent before:text-neutral-700 before:flex before:shrink-0 before:text-lg before:not-italic before:normal-nums before:font-medium before:h-[18px] before:tracking-[normal] before:leading-6 before:list-outside before:list-none before:pointer-events-auto before:absolute before:text-left before:indent-[0px] before:normal-case before:visible before:w-[18px] before:border-separate before:left-0 before:top-[3px] before:font-poppins before:md:h-[22px] before:md:w-[22px]">
                    Heat Therapy can range from{" "}
                    <u className="box-border caret-transparent underline">
                      $75 to $120
                    </u>
                    per session.
                  </li>
                </ul>
                <ul className="box-border caret-transparent my-[18px] pl-0">
                  <li className="relative items-center box-border caret-transparent inline-block list-none mb-4 pl-[30px] before:accent-auto before:bg-[url('https://hugterra.com/cdn/shop/files/check_d0130596-a6e2-438f-9cdc-1ff4e0a24f2b.png')] before:bg-no-repeat before:bg-cover before:box-border before:caret-transparent before:text-neutral-700 before:flex before:shrink-0 before:text-lg before:not-italic before:normal-nums before:font-medium before:h-[18px] before:tracking-[normal] before:leading-6 before:list-outside before:list-none before:pointer-events-auto before:absolute before:text-left before:indent-[0px] before:normal-case before:visible before:w-[18px] before:border-separate before:left-0 before:top-[3px] before:font-poppins before:md:h-[22px] before:md:w-[22px]">
                    Stretching Therapy therapy typically ranges from{" "}
                    <u className="box-border caret-transparent underline">
                      $75 to $125
                    </u>
                    per session.
                  </li>
                </ul>
                <p className="box-border caret-transparent">
                  <br className="box-border caret-transparent" />
                  At the PT-recommended standard of 5-7 sessions, a{" "}
                  <u className="box-border caret-transparent underline">
                    full regular therapy regimen would cost about $3,000
                  </u>
                  , which is{" "}
                  <b className="text-sky-700 font-bold box-border caret-transparent">
                    25 times more expensive than the price of our Hugterra
                    Massager today
                  </b>
                  (while it’s on sale).
                </p>
                <p className="box-border caret-transparent">
                  <br className="box-border caret-transparent" />
                  Our sale ends soon, so click on “add to cart” to get your
                  Hugterra Massager before it sells out.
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
                      <b className="text-blue-500 font-black box-border caret-transparent leading-[44px] md:leading-8">
                        Results
                      </b>
                      , Real People
                    </h2>
                    <div className="text-neutral-700 text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                      <p className="text-base box-border caret-transparent leading-6 text-center w-full mx-auto md:text-[15px] md:w-auto">
                        We conducted{" "}
                        <u className="text-base box-border caret-transparent underline md:text-[15px]">
                          a consumer test
                        </u>
                        where we sent the Hugterra Massager to over{" "}
                        <b className="text-blue-500 text-base font-bold box-border caret-transparent md:text-[15px]">
                          37 chiropractic clinics across the US.
                        </b>
                        A total of 487 patients with neck issues tested it. Here
                        are the results.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-[15px] box-border caret-transparent grow shrink-0 leading-[27px] max-w-full min-h-0 min-w-0 w-full md:text-base md:leading-[28.8px] md:max-w-[calc(50%_-_25px)] md:min-h-[auto] md:min-w-[auto] md:w-[calc(50%_-_25px)]">
                <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                  <div className="text-[15px] box-border caret-transparent leading-[27px] pt-[25px] md:text-base md:leading-[28.8px] md:pt-0">
                    <div className="text-[15px] items-center box-border caret-transparent flex leading-[27px] border-neutral-200 py-3.5 border-b md:text-base md:leading-[28.8px]">
                      <div className="text-[15px] bg-[conic-gradient(rgb(61,134,203)_20deg,rgb(61,134,203)_91%,rgb(235,239,242)_0deg)] box-border caret-transparent leading-[27px] mr-2.5 rounded-[50%] md:text-base md:leading-[28.8px] md:mr-5">
                        <div className="text-blue-500 text-lg font-bold items-center bg-white box-border caret-transparent flex h-[55px] justify-center leading-[22px] w-[55px] m-[5px] rounded-[50%] md:text-xl md:h-[70px] md:leading-9 md:w-[70px] md:m-[7px]">
                          <div className="text-lg box-border caret-transparent leading-[22px] md:text-xl md:leading-9">
                            91
                          </div>
                          %
                        </div>
                      </div>
                      <div className="text-neutral-700 text-sm box-border caret-transparent tracking-[normal] leading-5 md:text-[15px] md:leading-7">
                        of users reported reduced neck pain from the 1st
                        session.
                      </div>
                    </div>
                    <div className="text-[15px] items-center box-border caret-transparent flex leading-[27px] border-neutral-200 py-3.5 border-b md:text-base md:leading-[28.8px]">
                      <div className="text-[15px] bg-[conic-gradient(rgb(61,134,203)_20deg,rgb(61,134,203)_90%,rgb(235,239,242)_0deg)] box-border caret-transparent leading-[27px] mr-2.5 rounded-[50%] md:text-base md:leading-[28.8px] md:mr-5">
                        <div className="text-blue-500 text-lg font-bold items-center bg-white box-border caret-transparent flex h-[55px] justify-center leading-[22px] w-[55px] m-[5px] rounded-[50%] md:text-xl md:h-[70px] md:leading-9 md:w-[70px] md:m-[7px]">
                          <div className="text-lg box-border caret-transparent leading-[22px] md:text-xl md:leading-9">
                            90
                          </div>
                          %
                        </div>
                      </div>
                      <div className="text-neutral-700 text-sm box-border caret-transparent tracking-[normal] leading-5 md:text-[15px] md:leading-7">
                        of users completely eliminated their neck pain after 14
                        days of consistent use (15-20 min/day).
                      </div>
                    </div>
                    <div className="text-[15px] items-center box-border caret-transparent flex leading-[27px] border-neutral-200 py-3.5 border-b md:text-base md:leading-[28.8px]">
                      <div className="text-[15px] bg-[conic-gradient(rgb(61,134,203)_20deg,rgb(61,134,203)_88%,rgb(235,239,242)_0deg)] box-border caret-transparent leading-[27px] mr-2.5 rounded-[50%] md:text-base md:leading-[28.8px] md:mr-5">
                        <div className="text-blue-500 text-lg font-bold items-center bg-white box-border caret-transparent flex h-[55px] justify-center leading-[22px] w-[55px] m-[5px] rounded-[50%] md:text-xl md:h-[70px] md:leading-9 md:w-[70px] md:m-[7px]">
                          <div className="text-lg box-border caret-transparent leading-[22px] md:text-xl md:leading-9">
                            88
                          </div>
                          %
                        </div>
                      </div>
                      <div className="text-neutral-700 text-sm box-border caret-transparent tracking-[normal] leading-5 md:text-[15px] md:leading-7">
                        of users eliminated their neck hump, and reversed
                        forward head posture after 10 days of consistent use
                        (15-20 min/day).
                      </div>
                    </div>
                    <div className="text-[15px] items-center box-border caret-transparent flex leading-[27px] py-3.5 md:text-base md:leading-[28.8px]">
                      <div className="text-[15px] bg-[conic-gradient(rgb(61,134,203)_20deg,rgb(61,134,203)_87%,rgb(235,239,242)_0deg)] box-border caret-transparent leading-[27px] mr-2.5 rounded-[50%] md:text-base md:leading-[28.8px] md:mr-5">
                        <div className="text-blue-500 text-lg font-bold items-center bg-white box-border caret-transparent flex h-[55px] justify-center leading-[22px] w-[55px] m-[5px] rounded-[50%] md:text-xl md:h-[70px] md:leading-9 md:w-[70px] md:m-[7px]">
                          <div className="text-lg box-border caret-transparent leading-[22px] md:text-xl md:leading-9">
                            87
                          </div>
                          %
                        </div>
                      </div>
                      <div className="text-neutral-700 text-sm box-border caret-transparent tracking-[normal] leading-5 md:text-[15px] md:leading-7">
                        of users were able to alleviate TMJ &amp; tension
                        headaches after 7 days of consistent use (15-20
                        min/day).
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
        <div className="text-[15px] bg-indigo-50 box-border caret-transparent leading-[27px] py-[30px] md:text-base md:leading-[28.8px]">
          <div className="text-[15px] box-border caret-transparent leading-[27px] max-w-[1400px] mx-auto px-[15px] md:text-base md:leading-[28.8px] md:px-[50px]">
            <div className="text-[15px] items-center box-border caret-transparent gap-x-[50px] flex flex-col justify-center leading-[27px] gap-y-[30px] md:text-base md:flex-row md:justify-between md:leading-[28.8px] md:gap-y-[normal]">
              <div className="text-[15px] box-border caret-transparent leading-[27px] w-full md:text-base md:leading-[28.8px] md:w-[calc(50%_-_30px)]">
                <h2 className="text-neutral-900 text-[34px] font-bold box-border caret-transparent leading-[44px] text-center mb-[15px] md:leading-8 md:mb-5">
                  <b className="text-blue-500 font-black box-border caret-transparent leading-[44px] md:leading-8">
                    What
                  </b>
                  Makes{" "}
                  <span className="relative box-border caret-transparent leading-[46px] after:accent-auto after:bg-[url('https://hugterra.com/cdn/shop/files/curved_line_3.svg?v=1715592303')] after:bg-center after:bg-no-repeat after:bg-size-[100%_100%] after:box-border after:caret-transparent after:text-neutral-900 after:block after:text-[34px] after:not-italic after:normal-nums after:font-bold after:h-3 after:tracking-[0.6px] after:leading-[46px] after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-center after:indent-[0px] after:normal-case after:visible after:w-full after:border-separate after:left-0 after:-bottom-2.5 after:font-poppins">
                    Hugterra
                  </span>
                  <br className="box-border caret-transparent leading-[44px] md:leading-8" />
                  Better?
                </h2>
                <div className="text-neutral-700 text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]"></div>
              </div>
              <div className="text-[15px] box-border caret-transparent leading-[27px] max-w-[500px] w-full mx-auto md:text-base md:leading-[28.8px] md:w-[calc(50%_-_30px)]">
                <div className="text-[15px] box-border caret-transparent leading-[27px] pb-[30px] md:text-base md:leading-[28.8px]">
                  <div className="text-[15px] items-start box-border caret-transparent flex leading-[27px] max-w-[880px] w-full mx-auto border-collapse md:text-base md:leading-[28.8px]">
                    <div className="text-[15px] box-border caret-transparent leading-[27px] w-6/12 pt-[49px] md:text-base md:leading-[28.8px] md:w-[54.5%] md:pt-[59px]">
                      <div className="text-[15px] bg-white box-border caret-transparent leading-[27px] rounded-l-[10px] md:text-base md:leading-[28.8px] md:rounded-l-[30px]">
                        <div className="text-neutral-900 text-sm font-semibold items-center box-border caret-transparent flex h-[45px] justify-center leading-4 text-center border-blue-500 p-2.5 border-b md:text-[17px] md:h-[55px] md:leading-6">
                          4 Forms of Therapy
                        </div>
                        <div className="text-neutral-900 text-sm font-semibold items-center box-border caret-transparent flex h-[45px] justify-center leading-4 text-center border-blue-500 p-2.5 border-b md:text-[17px] md:h-[55px] md:leading-6">
                          Works in 10 Minutes
                        </div>
                        <div className="text-neutral-900 text-sm font-semibold items-center box-border caret-transparent flex h-[45px] justify-center leading-4 text-center border-blue-500 p-2.5 border-b md:text-[17px] md:h-[55px] md:leading-6">
                          Long-Term Relief
                        </div>
                        <div className="text-neutral-900 text-sm font-semibold items-center box-border caret-transparent flex h-[45px] justify-center leading-4 text-center p-2.5 md:text-[17px] md:h-[55px] md:leading-6">
                          60-Day Money Back
                        </div>
                      </div>
                    </div>
                    <div className="text-[15px] items-center box-border caret-transparent flex leading-[27px] w-6/12 md:text-base md:leading-[28.8px] md:w-[45.5%]">
                      <div className="text-[15px] bg-blue-500 box-border caret-transparent leading-[27px] w-3/5 rounded-t-[30px] md:text-base md:leading-[28.8px]">
                        <div className="text-[15px] items-center box-border caret-transparent flex h-[50px] justify-center leading-[27px] md:text-base md:h-[59px] md:leading-[28.8px]">
                          <div className="text-[15px] items-center box-border caret-transparent flex flex-col justify-end leading-[27px] px-2.5 md:text-base md:leading-[28.8px]">
                            <span className="text-zinc-50 text-sm font-bold box-border caret-transparent block leading-5 max-w-[150px] text-center md:text-[15px] md:leading-7">
                              Hugterra™
                            </span>
                          </div>
                        </div>
                        <div className="text-[15px] items-center box-border caret-transparent flex h-[45px] justify-center leading-[27px] border-blue-500 border-b md:text-base md:h-[55px] md:leading-[28.8px]">
                          <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                            <img
                              src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/29.svg"
                              className="text-[15px] box-border caret-transparent leading-[27px] max-w-5 md:text-base md:leading-[28.8px]"
                            />
                          </div>
                        </div>
                        <div className="text-[15px] items-center box-border caret-transparent flex h-[45px] justify-center leading-[27px] border-blue-500 border-b md:text-base md:h-[55px] md:leading-[28.8px]">
                          <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                            <img
                              src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/29.svg"
                              className="text-[15px] box-border caret-transparent leading-[27px] max-w-5 md:text-base md:leading-[28.8px]"
                            />
                          </div>
                        </div>
                        <div className="text-[15px] items-center box-border caret-transparent flex h-[45px] justify-center leading-[27px] border-blue-500 border-b md:text-base md:h-[55px] md:leading-[28.8px]">
                          <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                            <img
                              src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/29.svg"
                              className="text-[15px] box-border caret-transparent leading-[27px] max-w-5 md:text-base md:leading-[28.8px]"
                            />
                          </div>
                        </div>
                        <div className="relative text-[15px] items-center box-border caret-transparent flex h-[45px] justify-center leading-[27px] md:text-base md:h-[55px] md:leading-[28.8px] after:accent-auto after:bg-blue-500 after:box-border after:caret-transparent after:text-neutral-900/80 after:block after:text-[15px] after:not-italic after:normal-nums after:font-normal after:h-5 after:tracking-[0.6px] after:leading-[27px] after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-start after:indent-[0px] after:normal-case after:visible after:w-full after:rounded-b-[20px] after:border-collapse after:left-0 after:top-full after:font-poppins after:md:text-base after:md:h-[30px] after:md:leading-[28.8px]">
                          <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                            <img
                              src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/29.svg"
                              className="text-[15px] box-border caret-transparent leading-[27px] max-w-5 md:text-base md:leading-[28.8px]"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="text-[15px] box-border caret-transparent leading-[27px] w-3/5 rounded-t-[30px] md:text-base md:leading-[28.8px]">
                        <div className="text-[15px] items-center box-border caret-transparent flex h-[50px] justify-center leading-[27px] md:text-base md:h-[59px] md:leading-[28.8px]">
                          <div className="text-[15px] items-center box-border caret-transparent flex flex-col justify-end leading-[27px] px-2.5 md:text-base md:leading-[28.8px]">
                            <span className="text-neutral-900 text-sm font-bold box-border caret-transparent block leading-5 max-w-[150px] text-center md:text-[15px] md:leading-7">
                              Others
                            </span>
                          </div>
                        </div>
                        <div className="text-[15px] items-center bg-white box-border caret-transparent flex h-[45px] justify-center leading-[27px] rounded-tr-[10px] border-b border-transparent md:text-base md:h-[55px] md:leading-[28.8px] md:rounded-tr-[30px]">
                          <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                            <img
                              src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/52.png"
                              className="text-[15px] box-border caret-transparent leading-[27px] max-w-5 md:text-base md:leading-[28.8px]"
                            />
                          </div>
                        </div>
                        <div className="text-[15px] items-center bg-white box-border caret-transparent flex h-[45px] justify-center leading-[27px] border-b border-transparent md:text-base md:h-[55px] md:leading-[28.8px]">
                          <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                            <img
                              src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/52.png"
                              className="text-[15px] box-border caret-transparent leading-[27px] max-w-5 md:text-base md:leading-[28.8px]"
                            />
                          </div>
                        </div>
                        <div className="text-[15px] items-center bg-white box-border caret-transparent flex h-[45px] justify-center leading-[27px] border-b border-transparent md:text-base md:h-[55px] md:leading-[28.8px]">
                          <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                            <img
                              src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/52.png"
                              className="text-[15px] box-border caret-transparent leading-[27px] max-w-5 md:text-base md:leading-[28.8px]"
                            />
                          </div>
                        </div>
                        <div className="text-[15px] items-center bg-white box-border caret-transparent flex h-[45px] justify-center leading-[27px] rounded-br-[10px] md:text-base md:h-[55px] md:leading-[28.8px] md:rounded-br-[30px]">
                          <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                            <img
                              src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/52.png"
                              className="text-[15px] box-border caret-transparent leading-[27px] max-w-5 md:text-base md:leading-[28.8px]"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-[15px] box-border caret-transparent hidden leading-[27px] text-center pt-[100px] md:text-base md:leading-[28.8px]"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
        <div className="text-[15px] bg-fixed bg-white box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
          <div className="relative text-[15px] items-center box-border caret-transparent flex flex-col-reverse justify-between leading-[27px] max-w-[1400px] text-left z-0 mx-auto p-0 md:text-base md:flex-row md:leading-[28.8px] md:px-[50px] md:py-[60px]">
            <div className="text-[15px] box-border caret-transparent leading-[27px] w-full px-5 py-[30px] md:text-base md:leading-[28.8px] md:w-3/5 md:px-10 md:py-0">
              <div className="text-[15px] box-border caret-transparent leading-[27px] mb-8 md:text-base md:leading-[28.8px]">
                <h2 className="relative text-neutral-900 text-[22px] font-bold box-border caret-transparent leading-8 md:text-3xl md:leading-10 after:accent-auto after:bg-neutral-300 after:bottom-[-30px] after:box-border after:caret-transparent after:text-neutral-900 after:block after:text-[22px] after:not-italic after:normal-nums after:font-bold after:h-px after:tracking-[0.6px] after:leading-8 after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-left after:indent-[0px] after:normal-case after:visible after:w-[75px] after:mx-auto after:my-[15px] after:border-separate after:left-0 after:font-poppins after:md:text-3xl after:md:leading-10">
                  Order Today &amp; Get Our $20 Neck Pain Relief eBook{" "}
                  <b className="text-blue-500 text-[22px] font-black box-border caret-transparent leading-8 md:text-3xl md:leading-10">
                    For Free
                  </b>
                </h2>
              </div>
              <div className="text-neutral-700 text-lg font-medium box-border caret-transparent tracking-[normal] leading-6">
                Usually sold separately for $20, our eBook includes{" "}
                <b className="text-sky-700 font-bold box-border caret-transparent">
                  6 exercises to relieve neck pain at home
                </b>
                , and comes free with all orders placed today.
              </div>
              <div className="text-[15px] box-border caret-transparent gap-x-3 flex leading-[27px] max-w-full gap-y-3 w-full mt-[15px] md:text-base md:leading-[28.8px] md:max-w-[60%]">
                <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]"></div>
                <div className="text-base box-border caret-transparent tracking-[normal] leading-6"></div>
              </div>
            </div>
            <div className="text-[15px] box-border caret-transparent leading-[27px] max-h-fit w-full overflow-hidden rounded-[5px] md:text-base md:leading-[28.8px] md:max-h-[600px] md:w-2/5">
              <img
                src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/117.jpg"
                alt=""
                className="text-[15px] box-border caret-transparent leading-[27px] w-full md:text-base md:leading-[28.8px]"
              />
            </div>
          </div>
        </div>
      </section>
      <FAQSection />
      <section className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
        <div className="relative text-[15px] box-border caret-transparent leading-[27px] z-0 md:text-base md:leading-[28.8px]">
          <div className="relative text-[15px] bg-fixed bg-white box-border caret-transparent leading-[27px] z-[1] md:text-base md:leading-[28.8px] after:accent-auto after:shadow-[rgba(18,18,18,0)_0px_4px_5px_0px] after:box-border after:caret-transparent after:text-neutral-900/80 after:block after:text-[15px] after:not-italic after:normal-nums after:font-normal after:tracking-[0.6px] after:leading-[27px] after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-start after:indent-[0px] after:normal-case after:visible after:z-[-1] after:border-separate after:inset-0 after:font-poppins after:md:text-base after:md:leading-[28.8px]">
            <div className="text-[15px] bg-indigo-50 box-border caret-transparent flex justify-center leading-[27px] max-w-[1800px] w-full mx-auto px-[15px] rounded-[5px] md:text-base md:leading-[28.8px] md:px-[50px]">
              <div className="text-[15px] box-border caret-transparent flex flex-col justify-center leading-[27px] max-w-full text-center w-full px-[15px] py-[30px] rounded-[10px] md:text-base md:leading-[28.8px] md:py-[50px]">
                <h2 className="text-neutral-900 text-[22px] font-semibold box-border caret-transparent leading-[30px] break-words md:text-[34px] md:leading-10 after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-neutral-900 after:block after:text-[22px] after:not-italic after:normal-nums after:font-semibold after:tracking-[0.6px] after:leading-[30px] after:list-outside after:list-disc after:break-words after:pointer-events-auto after:text-center after:indent-[0px] after:normal-case after:visible after:border-separate after:font-poppins after:md:text-[34px] after:md:leading-10">
                  Worldwide Shipping
                </h2>
                <div className="text-neutral-700 text-[15px] box-border caret-transparent leading-6 break-words mt-2.5 after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-neutral-700 after:block after:text-[15px] after:not-italic after:normal-nums after:font-normal after:tracking-[0.6px] after:leading-6 after:list-outside after:list-disc after:break-words after:pointer-events-auto after:text-center after:indent-[0px] after:normal-case after:visible after:border-separate after:font-poppins">
                  <p className="box-border caret-transparent break-words">
                    Order now, and relieve your pain so fast thanks to our{" "}
                    <span className="box-border caret-transparent break-words underline">
                      worldwide, tracked, and insured shipping straight to your
                      door
                    </span>
                    .
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
        <div className="relative text-[15px] box-border caret-transparent leading-[27px] z-0 md:text-base md:leading-[28.8px]">
          <div className="relative text-[15px] bg-fixed bg-white box-border caret-transparent leading-[27px] z-[1] md:text-base md:leading-[28.8px] after:accent-auto after:shadow-[rgba(18,18,18,0)_0px_4px_5px_0px] after:box-border after:caret-transparent after:text-neutral-900/80 after:block after:text-[15px] after:not-italic after:normal-nums after:font-normal after:tracking-[0.6px] after:leading-[27px] after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-start after:indent-[0px] after:normal-case after:visible after:z-[-1] after:border-separate after:inset-0 after:font-poppins after:md:text-base after:md:leading-[28.8px]">
            <div className="text-[15px] bg-indigo-50 box-border caret-transparent flex justify-center leading-[27px] max-w-[1800px] w-full mx-auto px-[15px] rounded-[5px] md:text-base md:leading-[28.8px] md:px-[50px]">
              <div className="text-[15px] box-border caret-transparent flex flex-col justify-center leading-[27px] max-w-full text-center w-full px-[15px] py-[30px] rounded-[10px] md:text-base md:leading-[28.8px] md:py-[50px]">
                <h2 className="text-neutral-900 text-[22px] font-semibold box-border caret-transparent leading-[30px] break-words md:text-[34px] md:leading-10 after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-neutral-900 after:block after:text-[22px] after:not-italic after:normal-nums after:font-semibold after:tracking-[0.6px] after:leading-[30px] after:list-outside after:list-disc after:break-words after:pointer-events-auto after:text-center after:indent-[0px] after:normal-case after:visible after:border-separate after:font-poppins after:md:text-[34px] after:md:leading-10">
                  Expert Customer Support
                </h2>
                <div className="text-neutral-700 text-[15px] box-border caret-transparent leading-6 break-words mt-2.5 after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-neutral-700 after:block after:text-[15px] after:not-italic after:normal-nums after:font-normal after:tracking-[0.6px] after:leading-6 after:list-outside after:list-disc after:break-words after:pointer-events-auto after:text-center after:indent-[0px] after:normal-case after:visible after:border-separate after:font-poppins">
                  <p className="box-border caret-transparent break-words">
                    If for any reason, you aren&#39;t 100% happy with your
                    order, we&#39;ll do{" "}
                    <br className="box-border caret-transparent break-words" />
                    absolutely everything in our power to make it right.
                    We&#39;re offering a{" "}
                    <strong className="text-sky-700 font-bold box-border caret-transparent break-words">
                      60-day money-back guarantee
                    </strong>
                    so you can comfortably try your Hugterra Massager out.
                  </p>
                </div>
                <h2 className="text-neutral-900 text-[22px] font-semibold box-border caret-transparent leading-[30px] break-words mt-5 md:text-[34px] md:leading-10 after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-neutral-900 after:block after:text-[22px] after:not-italic after:normal-nums after:font-semibold after:tracking-[0.6px] after:leading-[30px] after:list-outside after:list-disc after:break-words after:pointer-events-auto after:text-center after:indent-[0px] after:normal-case after:visible after:border-separate after:font-poppins after:md:text-[34px] after:md:leading-10">
                  Not Available in Physical Stores
                </h2>
              </div>
            </div>
          </div>
        </div>
      </section>
      <ReviewsList />
      <StickyAddToCart />
    </main>
  );
};
