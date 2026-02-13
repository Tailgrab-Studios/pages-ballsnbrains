import { ArticleSection } from "@/sections/ArticleSection";
import { TestimonialSection } from "@/sections/TestimonialSection";
import { ImageGallery } from "@/sections/ImageGallery";
import { ProductShowcase } from "@/sections/ProductShowcase";
import { CommentsSection } from "@/sections/CommentsSection";
import { StickyButton } from "@/components/StickyButton";
import { MobileReviewsSidebar } from "@/sections/ArticleSection/components/MobileReviewsSidebar";
import imageMichael from "@/assets/images/depoiments/depoiment1.webp?fit=inside&format=webp&quality=50&withoutEnlargement&imagetools";
import imageDavid from "@/assets/images/depoiments/depoiment2.webp?fit=inside&format=webp&quality=50&withoutEnlargement&imagetools";

export const MainContent = () => {
  return (
    <main
      role="main"
      className="text-[15px] box-border caret-transparent leading-[27px] mb-[50px] font-montserrat md:text-base md:leading-[28.8px] md:mb-20"
    >
      <ArticleSection />

      <TestimonialSection
        title="Here's What Michael, 62, Says About His Experience With Balls & Brains"
        imageUrl={imageMichael}
        testimonialContent={
          <>
            <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
              <em>
                "I was skeptical. Another &apos;testosterone booster&apos;?
                I&apos;d tried them all. Pills that did nothing. Pre-workouts
                that made me jittery. Ashwagandha that maybe helped a little but
                wasn&apos;t worth the hassle."
              </em>
            </p>
            <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
              <em>
                "My testosterone was 380. My doctor said it was
                &apos;normal.&apos; But I felt like garbage."
              </em>
            </p>
            <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
              <em>
                "I found Balls &amp; Brains and thought... okay, one more try.
                At least I&apos;m already drinking coffee every morning."
              </em>
            </p>
            <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
              <em>
                "The first week, I noticed the energy difference. No crash at
                2pm. That alone was worth it."
              </em>
            </p>
            <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
              <em>
                "By week four, I was waking up with morning wood again. Libido
                came back. I actually wanted to have sex instead of making
                excuses."
              </em>
            </p>
            <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
              <em>
                "At 8 weeks, I retested. Testosterone: 625 ng/dL. A 64%
                increase."
              </em>
            </p>
            <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
              <strong>
                "I haven&apos;t touched a regular coffee in 3 months. And I
                never will again."
              </strong>
            </p>
            <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
              - Michael, 62
            </p>
          </>
        }
      />

      <TestimonialSection
        title="David, 45, Avoided TRT Completely"
        imageUrl={imageDavid}
        testimonialContent={
          <>
            <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
              As an engineer, I&apos;m analytical about everything. So when my
              testosterone came back at 340, I researched the hell out of every
              option.
            </p>
            <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
              TRT seemed like the nuclear option. Expensive. Permanent. Side
              effects.
            </p>
            <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
              I wanted to try natural optimization first.
            </p>
            <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
              I bought every supplement recommended by biohackers. Tongkat Ali.
              Fadogia. Ashwagandha. Spent $180/month on pills.
            </p>
            <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
              But I was still drinking 4 cups of coffee a day, which I later
              learned was spiking my cortisol and canceling out all my
              testosterone efforts.
            </p>
            <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
              Then I found Balls &amp; Brains. It had everything I was already
              taking—at clinical doses—PLUS it replaced my coffee with something
              that didn&apos;t destroy my hormones.
            </p>
            <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
              <strong>
                After 12 weeks, my testosterone went from 340 to 710. A 109%
                increase.
              </strong>
            </p>
            <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
              My doctor was stunned. She asked for the product name so she could
              recommend it to other patients.
            </p>
            <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
              I saved myself from a lifetime of TRT. And I&apos;m saving
              $130/month vs. buying all those supplements separately.
            </p>
            <p className="text-base box-border caret-transparent leading-6 my-[25px] md:text-[17px] md:leading-[25px]">
              - David, 45
            </p>
          </>
        }
      />

      <ImageGallery />

      <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
        <div className="text-black text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
          <div className="text-[15px] box-border caret-transparent leading-[27px] max-w-[1400px] mx-auto px-[15px] md:text-base md:leading-[28.8px] md:px-[50px]">
            <div className="text-[15px] box-border caret-transparent flex leading-[27px] md:text-base md:leading-[28.8px]">
              <div className="text-[15px] box-border caret-transparent leading-[27px] w-full md:text-base md:leading-[28.8px] md:w-9/12">
                <div className="text-base bg-white box-border caret-transparent tracking-[normal] leading-6 md:text-[17px] md:leading-[25px]">
                  <p className="text-base box-border caret-transparent leading-6 md:text-[17px] md:leading-[25px]">
                    <strong>P.S.</strong> - If you&apos;re still reading this,
                    you&apos;re still suffering: low energy, brain fog, and
                    declining testosterone. The definition of insanity is
                    drinking the same coffee every day and expecting your
                    hormones to improve. Try something different. With our
                    guarantee, the only risk is staying stuck.
                    <br />
                    <br />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ProductShowcase />
      <MobileReviewsSidebar />
      <CommentsSection />
      <StickyButton />
    </main>
  );
};
