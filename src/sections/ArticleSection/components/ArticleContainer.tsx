import { ArticleContent } from "@/sections/ArticleSection/components/ArticleContent";
import productImage from "@/assets/images/bottle/1pouch-balls.png?fit=inside&format=webp&quality=50&withoutEnlargement&imagetools";
import { Star } from "lucide-react";

const StarRating = ({ rating = 5 }: { rating?: number }) => {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={16}
          className={`${
            i < Math.floor(rating)
              ? "fill-[#fadb14] text-[#fadb14]"
              : "fill-gray-200 text-gray-200"
          }`}
        />
      ))}
    </div>
  );
};

const ProgressBar = ({ percentage }: { percentage: number }) => (
  <div className="flex-1 h-3 bg-gray-100 rounded-sm overflow-hidden min-w-[100px]">
    <div className="h-full bg-[#fadb14]" style={{ width: `${percentage}%` }} />
  </div>
);

export const ArticleContainer = () => {
  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-12">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-8/12 lg:w-9/12">
          <ArticleContent />
        </div>

        <aside className="hidden md:block md:w-4/12 lg:w-3/12 shrink-0">
          <div className="sticky top-4 border border-stone-300 p-5 rounded-2xl bg-white space-y-4">
            <div className="text-center">
              <div className="font-bold text-lg mb-3">Recommended</div>

              <img
                src={productImage}
                alt="Review Product"
                className="w-full h-auto max-w-[200px] mx-auto mb-4"
              />

              <a
                href="https://lp.ballsnbrains.com/preclick"
                className="block text-white text-base font-bold bg-[#1cb02c] shadow-lg hover:bg-green-700 transition-colors px-4 py-3 rounded-lg uppercase leading-tight"
              >
                GET 43% OFF BALLS &amp; BRAINS NOW
              </a>
            </div>

            <div className="pt-4 border-t border-stone-100">
              <h3 className="text-neutral-900 text-xl font-bold mb-4">
                Customer Reviews
              </h3>

              <div className="flex items-center justify-between mb-4">
                <StarRating rating={5} />
                <div className="text-sm font-bold text-gray-700">
                  4.8 out of 5
                </div>
              </div>

              <div className="text-sm text-gray-500 mb-6">
                1,847 customer ratings
              </div>

              <div className="space-y-3">
                {[
                  { stars: 5, value: 89 },
                  { stars: 4, value: 8 },
                  { stars: 3, value: 2 },
                  { stars: 2, value: 0 },
                  { stars: 1, value: 1 },
                ].map((row) => (
                  <div
                    key={row.stars}
                    className="flex items-center gap-3 text-sm"
                  >
                    <div className="w-12 text-lime-600 font-semibold whitespace-nowrap">
                      {row.stars} Star
                    </div>
                    <ProgressBar percentage={row.value} />
                    <div className="w-10 text-lime-600 font-semibold text-right">
                      {row.value}%
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-stone-100">
                <div className="font-bold text-xl mb-4">By Feature</div>

                <div className="space-y-4">
                  {[
                    { label: "Taste", rating: 4.9 },
                    { label: "Energy", rating: 4.9 },
                    { label: "Testosterone Support", rating: 4.8 },
                    { label: "Value", rating: 4.7 },
                  ].map((feature) => (
                    <div
                      key={feature.label}
                      className="flex items-center justify-between gap-4"
                    >
                      <div className="text-sm text-gray-700 font-medium leading-tight flex-1">
                        {feature.label}
                      </div>
                      <div className="shrink-0 flex items-center gap-2">
                        <StarRating rating={5} />
                        <span className="text-sm font-semibold text-gray-600 w-6 text-right">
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
