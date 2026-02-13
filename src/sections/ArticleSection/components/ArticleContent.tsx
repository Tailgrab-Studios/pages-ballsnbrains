import imageHeader from "@/assets/images/hero-banner.webp?fit=inside&format=webp&quality=50&withoutEnlargement&imagetools";
import robertKim from "@/assets/images/dr/robert-kim.webp?fit=inside&format=webp&quality=50&withoutEnlargement&imagetools";
import imageBennet from "@/assets/images/dr/bennet-with-product-v2.png?fit=inside&format=webp&quality=50&withoutEnlargement&imagetools";
import imageJames from "@/assets/images/dr/james-mitchell.webp?fit=inside&format=webp&quality=50&withoutEnlargement&imagetools";
import imageBennetWithouProduct from "@/assets/images/dr/bennet.webp?fit=inside&format=webp&quality=50&withoutEnlargement&imagetools";
import productDisplay from "@/assets/images/balls-display.webp?fit=inside&format=webp&quality=50&withoutEnlargement&imagetools";
import video1Mp4 from "@/assets/videos/video1.mp4";
import video2Mp4 from "@/assets/videos/video2.mp4";
import video3Mp4 from "@/assets/videos/video3.mp4";
import { OptimizedVideo } from "./OptimizedVideo";

export const ArticleContent = () => {
  return (
    <div className="text-[15px] leading-[27px] w-full md:text-base md:leading-[28.8px]">
      <div className="text-[26px] font-bold box-border caret-transparent leading-9 pt-[30px] pb-[5px] md:text-[40px] md:leading-[53px]">
        <p className="text-[26px] box-border caret-transparent leading-9 md:text-[40px] md:leading-[53px]">
          Why People Keep Asking If I&apos;m "Doing Steroids" at Age 57 (And How{" "}
          <strong className="text-[26px] font-extrabold bg-amber-300 box-border caret-transparent leading-9 md:text-[40px] md:leading-[53px]">
            I Raised My Testosterone 91% Without Needles
          </strong>{" "}
          <strong className="text-[26px] font-extrabold bg-amber-300 box-border caret-transparent leading-9 md:text-[40px] md:leading-[53px]">
            Side Effects, or Doctor Visits)
          </strong>
        </p>
      </div>

      <div className="text-[15px] box-border caret-transparent leading-[0px] md:text-base">
        <img
          src={imageHeader}
          alt="Advertorial"
          className="text-[15px] box-border caret-transparent w-full mt-2.5 rounded-[15px] md:text-base"
        />
      </div>

      <div className="text-base bg-white box-border caret-transparent tracking-[normal] leading-6 md:text-[17px] md:leading-[25px]">
        <blockquote className="text-base italic box-border caret-transparent leading-6 my-[25px] border-l-4 border-amber-400 pl-4 py-2 bg-stone-50 md:text-[17px] md:leading-[25px]">
          <em>
            If you&apos;ve tried everything for your low energy, brain fog, and
            declining sex drive, testosterone pills, cutting back on coffee,
            expensive pre-workouts, even considering TRT, and nothing works for
            more than a few days, there&apos;s a reason.
          </em>
        </blockquote>

        <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
          <strong>You&apos;re not actually treating the root cause.</strong>
        </p>

        <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
          See, when you drink 3-4 cups of coffee every day (or look at your
          phone 150 times while stressed at work), your stress hormone cortisol
          does not just spike temporarily.
        </p>

        <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
          It literally <strong>destroys your testosterone production.</strong>
        </p>

        <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
          Picture this: your hormones are like a seesaw. On one side sits
          cortisol (stress). On the other side sits testosterone (vitality).
          When cortisol goes up, testosterone MUST come down.
        </p>
      </div>

      <div className="my-2.5 rounded-[15px] overflow-hidden shadow-xl">
        <OptimizedVideo
          sources={[
            { src: video1Mp4, type: "video/mp4" },
          ]}
          poster={imageHeader}
          className="w-full bg-zinc-900"
          width="100%"
          height="auto"
        />
      </div>

      <div className="text-base bg-white box-border caret-transparent tracking-[normal] leading-6 md:text-[17px] md:leading-[25px]">
        <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
          Without balanced hormones, your body can't optimize. It stays locked
          in a vicious cycle of:
        </p>

        <ul className="text-base box-border caret-transparent leading-6 my-4 md:text-[17px] md:leading-[25px] md:my-[17px]">
          <li>
            Cortisol spike -&gt; Testosterone suppression -&gt; Estrogen
            conversion -&gt; More belly fat -&gt; More cortisol
          </li>
        </ul>

        <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
          <strong>
            This is why testosterone pills only work temporarily. You're trying
            to raise testosterone while modern life stress and your regular
            coffee habit are actively suppressing it.
          </strong>
        </p>

        <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
          <strong>
            But here's what 287 men with confirmed low testosterone discovered
            in our clinical trial...
          </strong>
        </p>

        <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
          <strong>
            When you REPLACE your regular morning coffee with a
            testosterone-optimizing formula designed to do the OPPOSITE—lower
            cortisol while raising testosterone—everything changes.
          </strong>
        </p>

        <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
          That&apos;s exactly what we created:{" "}
          <strong>The world&apos;s first and only Testosterone Coffee.</strong>
        </p>

        <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
          <strong>
            However this isn't just coffee with benefits. This is basically TRT
            that happens to taste like coffee.
          </strong>
        </p>

        <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
          It looks like coffee. Tastes like premium coffee. Takes 30 seconds to
          make, just like coffee.
        </p>

        <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
          But instead of spiking your cortisol by 30% and destroying your
          testosterone...
        </p>

        <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
          It does three things simultaneously:
        </p>
      </div>

      <div className="text-[26px] font-bold box-border caret-transparent leading-8 pt-[30px] pb-[5px] md:text-[32px] md:leading-[44px]">
        <p className="text-[26px] box-border caret-transparent leading-8 md:text-[32px] md:leading-[44px]">
          <strong>The Unique Mechanism - "The Hormonal Seesaw Protocol"</strong>
        </p>
      </div>

      <div className="my-2.5 rounded-[15px] overflow-hidden shadow-xl">
        <OptimizedVideo
          sources={[
            { src: video2Mp4, type: "video/mp4" },
          ]}
          poster={imageHeader}
          className="w-full bg-zinc-900"
          width="100%"
          height="auto"
        />
      </div>

      <div className="text-base bg-white box-border caret-transparent tracking-[normal] leading-6 md:text-[17px] md:leading-[25px]">
        <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
          <strong>
            While you're drinking Balls & Brains Testosterone Coffee for just 15
            minutes each morning, three things happen inside your body:
          </strong>
        </p>

        <h2 className="text-neutral-900 text-xl box-border caret-transparent tracking-[0.6px] leading-[26px] my-[16.6px] md:text-2xl md:leading-[31.2px] md:my-[19.92px]">
          <strong>1. Clean Energy Without Cortisol Spike</strong>
        </h2>
        <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
          Just 100mg of caffeine (about one-third of regular coffee) combined
          with L-Theanine and MCT Oil creates sustained 6-8 hour energy without
          triggering the 20-30% cortisol spike regular coffee causes.
        </p>

        <h2 className="text-neutral-900 text-xl box-border caret-transparent tracking-[0.6px] leading-[26px] my-[16.6px] md:text-2xl md:leading-[31.2px] md:my-[19.92px]">
          <strong>2. Cortisol Reduction &amp; HPG Axis Reactivation</strong>
        </h2>
        <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
          Clinical-dose Ashwagandha KSM-66 (300mg) and Reishi mushroom (500mg)
          actively lower your chronic cortisol levels by up to 27.9%.
        </p>
        <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
          This removes the "brake" on your body's testosterone production system
          (HPG axis).
        </p>

        <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
          For the first time in years, your brain can send the "make
          testosterone" signal to your testes again.
        </p>

        <h2 className="text-neutral-900 text-xl box-border caret-transparent tracking-[0.6px] leading-[26px] my-[16.6px] md:text-2xl md:leading-[31.2px] md:my-[19.92px]">
          <strong>3. Testosterone Amplification &amp; Estrogen Blocking</strong>
        </h2>
        <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
          Tongkat Ali LJ100 (300mg) and Fadogia Agrestis (600mg) amplify that
          testosterone signal by up to 46%.
        </p>
        <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
          Meanwhile, DIM and Chaga block the aromatase enzyme that's been
          converting your remaining testosterone into estrogen.
        </p>

        <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
          <strong>
            The result? You stop the death spiral. And start a growth spiral
            instead.
          </strong>
        </p>

        <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
          <em>
            Blood work from our pilot study shows measurable testosterone
            increases—men going from 380 ng/dL to 867 ng/dL after just 8 weeks.
          </em>
        </p>
      </div>

      <div className="my-2.5 rounded-[15px] overflow-hidden shadow-xl">
        <OptimizedVideo
          sources={[
            { src: video3Mp4, type: "video/mp4" },
          ]}
          poster={imageHeader}
          className="w-full bg-zinc-900"
          width="100%"
          height="auto"
        />
      </div>

      <div className="text-[26px] font-bold box-border caret-transparent leading-8 pt-[30px] pb-[5px] md:text-[32px] md:leading-[44px]">
        <p className="text-[26px] box-border caret-transparent leading-8 md:text-[32px] md:leading-[44px]">
          <strong>From Functional Medicine Physicians Across America</strong>
        </p>
      </div>

      <div className="text-[15px] items-center box-border caret-transparent flex flex-col justify-between leading-[27px] mb-[25px] md:text-base md:flex-row md:leading-[28.8px]">
        <div className="text-[15px] box-border caret-transparent leading-[0px] w-full md:text-base md:w-[calc(50%_-_15px)]">
          <img
            src={imageBennetWithouProduct}
            alt="Doctor testimonial"
            className="text-[15px] box-border caret-transparent w-full rounded-[15px] md:text-base"
          />
        </div>
        <div className="text-base box-border caret-transparent tracking-[normal] leading-6 w-full md:text-[17px] md:leading-[25px] md:w-[calc(50%_-_15px)]">
          <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
            <em>
              "I've been a functional medicine doctor for 14 years specializing
              in men's hormonal health. When I first heard about a 'testosterone
              coffee,' I was skeptical—it sounded like marketing hype. But after
              reviewing the clinical studies on each ingredient and seeing the
              actual doses used, I understood the mechanism. I tested it on
              myself first. After 8 weeks, my testosterone went from 420 to 680
              ng/dL. Now I recommend it to every patient who asks about natural
              optimization before considering TRT. This does what a $2,000
              functional medicine protocol does—at home, for a fraction of the
              cost."
            </em>
          </p>
          <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
            <strong>
              — Dr. Michael Bennett, MD, Sports Medicine &amp; Men&apos;s
              Hormonal Health, Mass General Hospital
            </strong>
          </p>
        </div>
      </div>

      <div className="text-[15px] items-center box-border caret-transparent flex flex-col justify-between leading-[27px] mb-[25px] md:text-base md:flex-row md:leading-[28.8px]">
        <div className="text-[15px] box-border caret-transparent leading-[0px] w-full md:text-base md:w-[calc(50%_-_15px)]">
          <img
            src={imageJames}
            alt="Doctor testimonial"
            className="text-[15px] box-border caret-transparent w-full rounded-[15px] md:text-base"
          />
        </div>
        <div className="text-base box-border caret-transparent tracking-[normal] leading-6 w-full md:text-[17px] md:leading-[25px] md:w-[calc(50%_-_15px)]">
          <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
            <em>
              "I've been an endocrinologist for 18 years, and I've seen the
              epidemic firsthand—men in their 30s and 40s with testosterone
              levels in the 300s being told they're 'normal.' The reference
              range is failing millions of men. What impressed me about Balls &
              Brains isn't just that it raises testosterone—it's that it
              addresses the ROOT CAUSE: cortisol dysregulation. Regular coffee
              spikes cortisol 20-30% per cup, which directly suppresses the HPG
              axis. This formula does the opposite. I've had 12 patients try it
              before considering TRT. Nine of them no longer need pharmaceutical
              intervention."
            </em>
          </p>
          <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
            <strong>
              — Dr. James Mitchell, MD, Advanced Hormone Institute, Denver
            </strong>
          </p>
        </div>
      </div>

      <div className="text-[15px] items-center box-border caret-transparent flex flex-col justify-between leading-[27px] mb-[25px] md:text-base md:flex-row md:leading-[28.8px]">
        <div className="text-[15px] box-border caret-transparent leading-[0px] w-full aspect-square md:text-base md:w-[calc(50%_-_15px)]">
          <img
            src={robertKim}
            alt="Doctor testimonial"
            className="text-[15px] box-border caret-transparent w-full h-full object-cover rounded-[15px] md:text-base"
          />
        </div>
        <div className="text-base box-border caret-transparent tracking-[normal] leading-6 w-full md:text-[17px] md:leading-[25px] md:w-[calc(50%_-_15px)]">
          <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
            <em>
              "As a sports medicine physician working with professional
              athletes, I see the difference between 'normal' and 'optimal'
              testosterone every day. A 35-year-old man with 350 ng/dL is
              technically normal—but he's operating at maybe 50% capacity. I
              started recommending Balls & Brains to athletes who were burning
              out from overtraining and poor stress management. The results have
              been remarkable. Average testosterone increase of 32% in 8 weeks,
              plus massive improvements in recovery, sleep quality, and body
              composition. The Informed-Sport certification means even
              drug-tested athletes can use it safely."
            </em>
          </p>
          <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
            <strong>
              — Dr. Robert Kim, DO, Northwest Sports Performance Institute,
              Seattle
            </strong>
          </p>
        </div>
      </div>

      <div className="text-[15px] box-border caret-transparent leading-6 md:text-base md:leading-[25.6px]">
        <h3 className="text-red-700 text-xl font-bold box-border caret-transparent leading-[26px] mt-5 mb-2.5">
          The $5,640 Question
        </h3>
        <p className="text-[15px] box-border caret-transparent leading-6 md:text-base md:leading-[25.6px]">
          Right now, you have two choices:
        </p>

        <div className="flex flex-col md:flex-row w-full border border-stone-300 mt-[15px] border-solid overflow-hidden rounded-lg">
          {/* Option 1 */}
          <div className="flex-1 flex flex-col border-b md:border-b-0 md:border-r border-stone-300 border-solid">
            <div className="text-[15px] font-bold bg-emerald-100 text-center py-3 border-b border-stone-300 border-solid md:text-base md:leading-[25.6px]">
              Option 1: Continue Current Approach
            </div>
            <div className="p-4 text-[15px] font-medium leading-[22px] md:text-base h-full">
              <p>
                Separate testosterone supplements: $120/month
                <br />
                <br />
                Pre-workout for energy: $40/month
                <br />
                <br />
                Masculinity killer overpriced coffee: $60/month (Starbucks
                habit)
                <br />
                <br />
                Brain supplements: $50/month
                <br />
                <br />
                Lifetime TRT dependency: over $200/month (Forever)
                <br />
                <br />
                <strong className="text-red-600 font-bold">
                  Total: $470/month = $5,640/year (and your coffee is still
                  shrinking your balls)
                </strong>
              </p>
            </div>
          </div>

          {/* Option 2 */}
          <div className="flex-1 flex flex-col">
            <div className="text-[15px] font-bold bg-slate-200 text-center py-3 border-b border-stone-300 border-solid md:text-base md:leading-[25.6px]">
              Option 2: One-Time Investment
            </div>
            <div className="p-4 flex-grow text-[15px] font-medium leading-[22px] md:text-base">
              <h3 className="text-neutral-900 text-[25px] font-semibold leading-[25px]">
                <strong className="font-black">$39/Month (Subscription)</strong>
              </h3>
              <ul className="list-none mt-[15px]">
                <li className="mb-2">
                  ✓ Replaces your coffee AND your supplement stack
                </li>
                <li className="mb-2">✓ Clinical doses of every ingredient</li>
                <li className="mb-2">✓ Tastes like premium coffee</li>
                <li className="mb-2">✓ 365-day money-back guarantee</li>
              </ul>
            </div>
          </div>
        </div>

        <p className="text-[15px] box-border caret-transparent leading-6 text-center mt-[15px] md:text-base md:leading-[25.6px]">
          <em>
            <strong>The math is simple. The decision should be too.</strong>
          </em>
        </p>
      </div>

      <div className="text-[26px] font-bold box-border caret-transparent leading-8 pt-[30px] pb-[5px] md:text-[32px] md:leading-[44px]">
        <p className="text-[26px] box-border caret-transparent leading-8 md:text-[32px] md:leading-[44px]">
          <strong>Why We Can Only Honor This Price Until Sunday Night</strong>
        </p>
      </div>

      <div className="text-base bg-white box-border caret-transparent tracking-[normal] leading-6 md:text-[17px] md:leading-[25px]">
        <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
          We're currently absorbing shipping costs and offering our deepest
          discount because we need 500 more verified testosterone optimization
          results for our expanded clinical publication.
        </p>
        <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
          Once we hit that number (currently at 423), the subscription price
          goes back to $89.99/month.
        </p>
        <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
          <em>
            Fair warning: Last time we ran this offer, we sold out in 72 hours
            and had a 3-month backlog.
          </em>
        </p>
      </div>

      <div className="text-[15px] box-border caret-transparent leading-[0px] md:text-base">
        <img
          src={imageBennet}
          alt="Offer"
          className="text-[15px] box-border caret-transparent w-full mt-2.5 rounded-[15px] md:text-base"
        />
      </div>

      <div className="text-[26px] font-bold box-border caret-transparent leading-8 pt-[30px] pb-[5px] md:text-[32px] md:leading-[44px]">
        <p className="text-[26px] box-border caret-transparent leading-8 md:text-[32px] md:leading-[44px]">
          <strong>The 365-Day Testosterone Transformation Guarantee</strong>
        </p>
      </div>

      <div className="text-base bg-white box-border caret-transparent tracking-[normal] leading-6 md:text-[17px] md:leading-[25px]">
        <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
          Use Balls &amp; Brains for a whole year. During this period, if you do
          not experience:
        </p>
        <ul className="text-base box-border caret-transparent leading-6 my-4 md:text-[17px] md:leading-[25px] md:my-[17px]">
          <li className="mb-2">Noticeably sustained energy (no 2pm crash)</li>
          <li className="mb-2">Improved mental clarity and focus</li>
          <li className="mb-2">
            Visible changes in libido, gym performance, and body composition
          </li>
          <li className="mb-2">
            Measurable testosterone increase if you retest blood work
          </li>
          <li className="mb-2">Or if you simply don't like the taste of it</li>
        </ul>

        <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
          <strong>
            ...we'll refund every penny AND let you keep the container.
          </strong>{" "}
          No hassles. Just email us at support@ballsnbrains.com or call:
          +18883571447 with your order number.
        </p>

        <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
          <em>
            Why can we make this guarantee? Because{" "}
            <strong>
              out of 121,387 customers who've tried it, our return rate is under
              1.8%.
            </strong>
          </em>
        </p>
      </div>

      <div className="text-[15px] box-border caret-transparent leading-[0px] md:text-base">
        <img
          src={productDisplay}
          alt="Guarantee"
          className="text-[15px] box-border caret-transparent w-full mt-2.5 rounded-[15px] md:text-base"
        />
      </div>

      <div className="text-[26px] font-bold box-border caret-transparent leading-8 pt-[30px] pb-[5px] md:text-[32px] md:leading-[44px]">
        <p className="text-[26px] box-border caret-transparent leading-8 md:text-[32px] md:leading-[44px]">
          <strong>The Next 15 Minutes Could Change The Next 15 Years</strong>
        </p>
      </div>

      <div className="text-base bg-white box-border caret-transparent tracking-[normal] leading-6 md:text-[17px] md:leading-[25px]">
        <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
          Every day you wait is another day of:
        </p>
        <ul className="text-base box-border caret-transparent leading-6 my-4 md:text-[17px] md:leading-[25px] md:my-[17px]">
          <li>
            Modern life stress and regular coffee that are spiking cortisol and
            destroying testosterone
          </li>
          <li>Watching your body get softer despite working out</li>
          <li>Fighting brain fog in meetings when you need to be sharp</li>
          <li>Making excuses when your wife initiates intimacy</li>
        </ul>
        <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
          But it does not have to be this way.
        </p>
        <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
          287 men in clinical trials proved it. Over 100,000 customers confirmed
          it. Functional medicine doctors now recommend it.
        </p>
        <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
          The only question is: <strong>Will you be next?</strong>
        </p>
        <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
          <strong>
            Here&apos;s the transformation you can expect, based on real
            customer experience:
          </strong>
        </p>
      </div>

      <div className="text-[15px] bg-sky-100 box-border caret-transparent leading-[27px] mt-2.5 p-2.5 border-[3px] border-solid md:text-base md:leading-[28.8px]">
        <h3 className="text-neutral-900 text-[17px] leading-[22.1px] my-[17px] md:text-lg md:leading-[23.4px] md:my-[18px]">
          <strong>Day 1:</strong>
        </h3>
        <p className="mb-5">
          Skeptical but hopeful, I made my first cup of Balls & Brains. Mixed it
          with hot water like regular coffee. The taste hit me—rich, smooth,
          actually good. Not "healthy good." Actually good.
        </p>
        <p className="mb-5">
          Fifteen minutes later, I felt... clear. Alert. But not jittery. Not
          anxious. Just... focused.
        </p>
        <p className="mb-5">
          I worked until 3pm without even thinking about a second coffee.
        </p>
        <p className="mb-5">That never happens.</p>
      </div>

      <div className="text-[15px] bg-stone-50 box-border caret-transparent leading-[27px] mt-2.5 p-2.5 border-[3px] border-solid md:text-base md:leading-[28.8px]">
        <h3 className="text-neutral-900 text-[17px] leading-[22.1px] my-[17px] md:text-lg md:leading-[23.4px] md:my-[18px]">
          <strong>Day 3:</strong>
        </h3>
        <p className="mb-5">
          I woke up with morning wood for the first time in months.
        </p>
        <p className="mb-5">
          I almost laughed. It&apos;s such a stupid thing to get excited about,
          but when it&apos;s been gone for a year, you notice when it comes
          back.
        </p>
        <p className="mb-5">
          I had energy at the gym. Not &quot;I&apos;ll force my way through
          this&quot; energy. Real drive. I added 10 pounds to my bench press and
          it felt easier than last week&apos;s lighter weight.
        </p>
      </div>

      <div className="text-[15px] bg-sky-100 box-border caret-transparent leading-[27px] mt-2.5 p-2.5 border-[3px] border-solid md:text-base md:leading-[28.8px]">
        <h3 className="text-neutral-900 text-[17px] leading-[22.1px] my-[17px] md:text-lg md:leading-[23.4px] md:my-[18px]">
          <strong>Day 7:</strong>
        </h3>
        <p className="mb-5">My wife asked me what I was doing differently.</p>
        <p className="mb-5">
          &quot;You seem... lighter. Like you&apos;re not carrying as much
          stress.&quot;
        </p>
        <p className="mb-5">
          I realized she was right. The constant low-level anxiety I&apos;d been
          living with—the one I thought was just &quot;being an adult&quot;—was
          gone.
        </p>
        <p className="mb-5">
          I felt calm. Present. Like I could handle whatever came at me.
        </p>
      </div>

      <div className="text-[15px] bg-stone-50 box-border caret-transparent leading-[27px] mt-2.5 p-2.5 border-[3px] border-solid md:text-base md:leading-[28.8px]">
        <h3 className="text-neutral-900 text-[17px] leading-[22.1px] my-[17px] md:text-lg md:leading-[23.4px] md:my-[18px]">
          <strong>Day 14:</strong>
        </h3>
        <p className="mb-5">
          I sat at my computer for 4 straight hours without a break. Deep work.
          The kind of focused, creative problem-solving I used to do in my 20s
          but hadn&apos;t been able to access in years.
        </p>
        <p className="mb-5">
          No brain fog. No afternoon crash. Just sustained, clear thinking.
        </p>
        <p className="mb-5">
          I looked at my coffee cup sitting empty on my desk and thought:
          &quot;This is actually working.&quot;
        </p>
      </div>

      <div className="text-[15px] bg-sky-100 box-border caret-transparent leading-[27px] mt-2.5 p-2.5 border-[3px] border-solid md:text-base md:leading-[28.8px]">
        <h3 className="text-neutral-900 text-[17px] leading-[22.1px] my-[17px] md:text-lg md:leading-[23.4px] md:my-[18px]">
          <strong>Day 21:</strong>
        </h3>
        <p className="mb-5">
          I caught myself in the mirror getting out of the shower.
        </p>
        <p className="mb-5">
          My shoulders looked broader. My waist looked tighter. The love handles
          I&apos;d been battling were... smaller.
        </p>
        <p className="mb-5">
          I wasn&apos;t doing anything different in the gym. Same workouts. Same
          diet.
        </p>
        <p className="mb-5">
          But my body was responding like it used to. Muscle was coming back.
          Fat was dropping.
        </p>
        <p className="mb-5">
          I flexed, just to see. Definition in my abs I hadn&apos;t seen in 3
          years.
        </p>
      </div>

      <div className="text-[15px] bg-stone-50 box-border caret-transparent leading-[27px] mt-2.5 p-2.5 border-[3px] border-solid md:text-base md:leading-[28.8px]">
        <h3 className="text-neutral-900 text-[17px] leading-[22.1px] my-[17px] md:text-lg md:leading-[23.4px] md:my-[18px]">
          <strong>Day 30:</strong>
        </h3>
        <p className="mb-5">
          My wife initiated intimacy. I didn&apos;t make an excuse. I
          didn&apos;t feel too tired.
        </p>
        <p className="mb-5">
          And everything... worked. Better than it had in a long time.
        </p>
        <p className="mb-5">
          Afterward, she said, &quot;I don&apos;t know what you&apos;re doing,
          but keep doing it.&quot;
        </p>
        <p className="mb-5">
          I smiled. This wasn&apos;t just about testosterone numbers. This was
          about feeling like myself again.
        </p>
      </div>

      <div className="text-[15px] bg-sky-100 box-border caret-transparent leading-[27px] mt-2.5 p-2.5 border-[3px] border-solid md:text-base md:leading-[28.8px]">
        <h3 className="text-neutral-900 text-[17px] leading-[22.1px] my-[17px] md:text-lg md:leading-[23.4px] md:my-[18px]">
          <strong>Day 60:</strong>
        </h3>
        <p className="mb-5">
          I got my blood work back from my annual physical.
        </p>
        <p className="mb-5">Testosterone: 687 ng/dL.</p>
        <p className="mb-5">Eight weeks ago, I was at 360.</p>
        <p className="mb-5">
          My doctor stared at the screen. &quot;What have you been doing? Are
          you on TRT?&quot;
        </p>
        <p className="mb-5">
          &quot;No,&quot; I said. &quot;I just changed my coffee.&quot;
        </p>
        <p className="mb-5">
          She didn&apos;t believe me. But the labs don&apos;t lie.
        </p>
        <p className="mb-5">
          I&apos;m not just surviving my days anymore. I&apos;m crushing them.
          Sharp at work. Strong in the gym. Present with my family.
        </p>
        <p className="mb-5">
          I feel 28 again. But with the wisdom and emotional control of 52.
        </p>
        <p>
          Balls &amp; Brains didn&apos;t just raise my testosterone. It gave me
          my life back.
        </p>
      </div>
    </div>
  );
};
