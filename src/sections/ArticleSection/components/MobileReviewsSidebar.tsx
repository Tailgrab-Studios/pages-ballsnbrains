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

export const MobileReviewsSidebar = () => {
  const ratingRows = [
    { label: "5 Star", value: "89%" },
    { label: "4 Star", value: "8%" },
    { label: "3 Star", value: "2%" },
    { label: "2 Star", value: "0%" },
    { label: "1 Star", value: "1%" },
  ];

  const featureRows = [
    { label: "Taste", value: "4.9" },
    { label: "Energy", value: "4.9" },
    { label: "Testosterone Support", value: "4.8" },
    { label: "Value", value: "4.7" },
  ];

  return (
    <section className="block md:hidden px-4 my-8">
      <div className="mx-auto w-full max-w-xl rounded-2xl border border-stone-300 bg-white p-4 text-center shadow-sm">
        <div className="text-sm font-semibold leading-[18px] pb-2 text-gray-700">
          Recommended
        </div>

        <img
          src={productImage}
          alt="Review Product"
          className="w-full rounded-lg max-w-[200px] mx-auto mb-2"
        />

        <a
          href="https://lp.ballsnbrains.com/preclick"
          className="mt-3 flex justify-center rounded-md bg-[#1cb02c] px-3 py-3 text-base font-bold text-white shadow-lg active:scale-95 transition-transform"
        >
          GET 43% OFF BALLS &amp; BRAINS NOW
        </a>

        <h3 className="my-4 text-lg font-bold text-neutral-900">
          Customer Reviews
        </h3>

        <div className="mb-2 flex items-center justify-between">
          <StarRating rating={5} />
          <div className="text-sm font-bold text-gray-700">4.8 out of 5</div>
        </div>

        <div className="text-sm text-gray-500 text-left mb-4">
          1,847 customer ratings
        </div>

        <div className="mt-3 space-y-3">
          {ratingRows.map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between gap-3"
            >
              <div className="w-14 text-left text-sm font-semibold text-lime-600">
                {row.label}
              </div>
              <div className="h-2.5 flex-1 rounded-full bg-stone-100 overflow-hidden">
                <div
                  className="h-full bg-[#fadb14]"
                  style={{ width: row.value }}
                />
              </div>
              <div className="w-10 text-right text-xs font-semibold text-lime-600">
                {row.value}
              </div>
            </div>
          ))}
        </div>

        <div className="my-5 text-left text-base font-bold text-black border-t pt-4">
          By Feature
        </div>

        <div className="space-y-4">
          {featureRows.map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between gap-4"
            >
              <div className="text-left text-sm text-gray-700 flex-1">
                {row.label}
              </div>
              <div className="flex items-center gap-2">
                <StarRating rating={5} />
                <div className="w-6 text-right text-sm font-semibold text-gray-600">
                  {row.value}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
