import { ArticleContent } from "@/sections/ArticleSection/components/ArticleContent";
import productImage from "@/assets/images/bottle/1pouch-balls.png?fit=inside&format=webp&quality=50&withoutEnlargement&imagetools";
import reviewer1 from "@/assets/images/depoiments/comments/reviewer1.webp";
import reviewer2 from "@/assets/images/depoiments/comments/reviewer2.webp";
import reviewer3 from "@/assets/images/depoiments/comments/reviewer3.webp";
import reviewer4 from "@/assets/images/depoiments/comments/reviewer4.webp";
import reviewer5 from "@/assets/images/depoiments/comments/reviewer5.webp";
import { Star } from "lucide-react";

const StarRating = ({ rating = 5 }: { rating?: number }) => (
  <div className="flex gap-0.5">
    {[...Array(5)].map((_, i) => (
      <Star
        key={i}
        size={14}
        className={
          i < Math.floor(rating)
            ? "fill-[#fadb14] text-[#fadb14]"
            : "fill-gray-200 text-gray-200"
        }
      />
    ))}
  </div>
);

const ProgressBar = ({ percentage }: { percentage: number }) => (
  <div className="flex-1 h-2.5 bg-gray-100 rounded-sm overflow-hidden min-w-[80px]">
    <div className="h-full bg-[#fadb14]" style={{ width: `${percentage}%` }} />
  </div>
);

const LearnMoreBtn = () => (
  <a
    href="https://lp.ballsnbrains.com/preclick"
    className="block text-center text-white text-sm font-bold bg-[#1cb02c] shadow hover:bg-green-700 transition-colors px-4 py-2.5 rounded-lg uppercase"
  >
    Learn more
  </a>
);

const TestimonialCard = ({
  avatar,
  name,
  text,
}: {
  avatar: string;
  name: string;
  text: string;
}) => (
  <div className="border border-stone-200 p-4 rounded-2xl bg-white space-y-3">
    <div className="flex items-center gap-3">
      <img
        src={avatar}
        alt={name}
        className="w-11 h-11 rounded-full object-cover shrink-0"
      />
      <div>
        <div className="font-semibold text-sm text-gray-900">{name}</div>
        <StarRating rating={5} />
      </div>
    </div>
    <p className="text-xs text-gray-600 italic leading-relaxed">{text}</p>
  </div>
);

export const ArticleContainer = () => {
  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-12">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="w-full md:w-8/12 lg:w-9/12">
          <ArticleContent />
        </div>

        <aside className="hidden md:block md:w-4/12 lg:w-3/12 shrink-0">
          <div className="space-y-4">
            {/* Product CTA */}
            <div className="border border-stone-300 p-5 rounded-2xl bg-white space-y-3 text-center">
              <div className="font-bold text-lg">Recommended</div>
              <img
                src={productImage}
                alt="Balls & Brains"
                className="w-full h-auto max-w-[180px] mx-auto"
              />
              <a
                href="https://lp.ballsnbrains.com/preclick"
                className="block text-white text-sm font-bold bg-[#1cb02c] shadow-lg hover:bg-green-700 transition-colors px-4 py-3 rounded-lg uppercase leading-tight"
              >
                GET 43% OFF BALLS &amp; BRAINS NOW
              </a>
            </div>

            {/* Science callout 1 */}
            <div className="border border-stone-200 p-4 rounded-2xl bg-amber-50 text-sm text-gray-700 leading-relaxed">
              A Johns Hopkins endocrinologist found that cortisol and testosterone
              operate like a seesaw — when one goes up, the other must come down.
              Regular coffee spikes cortisol by 20–30%, which is why most men
              fail with supplements alone...
            </div>

            {/* Study results */}
            <div className="border border-stone-200 p-4 rounded-2xl bg-stone-50 space-y-2">
              <p className="text-sm font-bold text-gray-900">
                90-Day Study Results (287 Men):
              </p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>
                  ✓ <strong>91%</strong> energy improvement in 2 weeks
                </li>
                <li>
                  ✓ <strong>32%</strong> avg testosterone increase
                </li>
                <li>
                  ✓ <strong>84%</strong> improved sleep quality
                </li>
                <li>
                  ✓ <strong>79%</strong> morning erections returned
                </li>
                <li>
                  ✓ <strong>0</strong> adverse effects reported
                </li>
              </ul>
            </div>

            <TestimonialCard
              avatar={reviewer1}
              name="Marcus T."
              text={`"Smooth energy all day — no 2pm crash. My testosterone went from 390 to 670 in 8 weeks. This actually tastes like real coffee too."`}
            />

            <LearnMoreBtn />

            <TestimonialCard
              avatar={reviewer2}
              name="Brandon K."
              text={`"410 to 680 in 8 weeks. My deadlift PR went up 40 pounds. Bought the 3-month supply. This is legit."`}
            />

            {/* Science callout 2 */}
            <div className="border border-stone-200 p-4 rounded-2xl bg-amber-50 text-sm text-gray-700 leading-relaxed">
              The dual-action formula removes the cortisol brake{" "}
              <em>and</em> supplies the testosterone building blocks at the same
              time. When the brake is lifted, the gas pedal finally works.
            </div>

            <LearnMoreBtn />

            <TestimonialCard
              avatar={reviewer3}
              name="Jason M."
              text={`"My doctor recommended this before TRT. Best decision ever. Libido back, energy back, brain fog gone. Feels like I'm 28 again."`}
            />

            <TestimonialCard
              avatar={reviewer4}
              name="Chris W."
              text={`"6 weeks in. Morning wood is back, workout recovery is insane, and I'm finally losing that stubborn belly fat. Worth every penny."`}
            />

            <LearnMoreBtn />

            <TestimonialCard
              avatar={reviewer5}
              name="Ryan S."
              text='"I researched every ingredient before trying it. Clinical doses, third-party tested, and the science is solid. No more regular coffee for me."'
            />

            {/* Rating breakdown */}
            <div className="border border-stone-300 p-5 rounded-2xl bg-white space-y-4">
              <h3 className="text-neutral-900 text-base font-bold">
                Check Out These Other Promising Reviews*:
              </h3>

              <div className="flex items-center justify-between">
                <StarRating rating={5} />
                <div className="text-sm font-bold text-gray-700">
                  4.8 out of 5
                </div>
              </div>

              <div className="text-xs text-gray-500">1,847 customer ratings</div>

              <div className="space-y-2">
                {[
                  { stars: 5, value: 89 },
                  { stars: 4, value: 8 },
                  { stars: 3, value: 2 },
                  { stars: 2, value: 0 },
                  { stars: 1, value: 1 },
                ].map((row) => (
                  <div
                    key={row.stars}
                    className="flex items-center gap-2 text-xs"
                  >
                    <div className="w-10 text-lime-600 font-semibold whitespace-nowrap">
                      {row.stars} Star
                    </div>
                    <ProgressBar percentage={row.value} />
                    <div className="w-8 text-lime-600 font-semibold text-right">
                      {row.value}%
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-stone-100">
                <div className="font-bold text-sm mb-3">By Feature</div>
                <div className="space-y-3">
                  {[
                    { label: "Taste", rating: 4.9 },
                    { label: "Energy", rating: 4.9 },
                    { label: "Testosterone Support", rating: 4.8 },
                    { label: "Value", rating: 4.7 },
                  ].map((feature) => (
                    <div
                      key={feature.label}
                      className="flex items-center justify-between gap-2"
                    >
                      <div className="text-xs text-gray-700 font-medium leading-tight flex-1">
                        {feature.label}
                      </div>
                      <div className="shrink-0 flex items-center gap-1.5">
                        <StarRating rating={5} />
                        <span className="text-xs font-semibold text-gray-600 w-6 text-right">
                          {feature.rating}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
