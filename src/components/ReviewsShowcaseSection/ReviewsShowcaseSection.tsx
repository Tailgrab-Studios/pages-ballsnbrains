import React from "react";
import reviewsBanner from "../../assets/images/reviews-showcase-banner.png?fit=inside&format=webp&quality=50&withoutEnlargement&imagetools";
import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number;
  maxRating?: number;
}

const StarRating: React.FC<StarRatingProps> = ({ rating, maxRating = 5 }) => {
  const stars = [];

  for (let i = 1; i <= maxRating; i++) {
    const isFilled = i <= rating;
    stars.push(
      <Star
        key={i}
        aria-hidden="true"
        className="w-5 h-5"
        stroke={isFilled ? "#F89500" : "#cccccc"}
        fill={isFilled ? "#F89500" : "none"}
        strokeWidth={isFilled ? 1.2 : 1.6}
      />
    );
  }

  return (
    <div
      className="flex gap-1"
      aria-label={`${rating} out of ${maxRating} stars`}
      role="img"
    >
      {stars}
    </div>
  );
};

interface ReviewsShowcaseSectionProps {
  className?: string;
}

const ReviewsShowcaseSection: React.FC<ReviewsShowcaseSectionProps> = ({
  className = "",
}) => {
  return (
    <section
      className={`bg-[#FFBF19]/5 py-12 md:py-16 lg:py-20 px-4 ${className}`}
    >
      <div className="max-w-6xl mx-auto">
        {/* Main Heading */}
        <div className="text-center mb-4">
          <h2 className="text-[28px] md:text-3xl lg:text-4xl font-bold leading-tight">
            <span className="text-[#125642]">
              Real, Verified Relief - See Why Thousands Say
            </span>
            <br />
            <span className="text-[#F89500] font-black">
              "I Had No Idea I Was Even Craving This Much"
            </span>
          </h2>
        </div>

        {/* Subtitle */}
        <p className="text-center text-[#125642] text-sm mb-6 max-w-3xl mx-auto">
          Note: All reviews below are from actual paying customers. They have
          been authenticated and verified.
        </p>

        {/* Reviews Banner Image */}
        <div className="flex justify-center mb-6 w-full overflow-clip">
          <img
            src={reviewsBanner}
            alt="Customer testimonials showcase"
            className="w-full max-w-full h-auto rounded-lg shadow-lg"
            style={{ maxWidth: "800px", maxHeight: "431px" }}
          />
        </div>

        {/* Statistics Section */}
        <div className="bg-yellow-400/5 border border-[#cccccc] rounded-lg p-4 md:p-6 max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row items-start sm:items-center justify-between gap-6 sm:grid sm:grid-cols-2">
            {/* Rating Score */}
            <div className="flex flex-row items-center gap-4">
              <div className="bg-[#F895001a] border-2 border-[#F89500] rounded-md px-6 py-3">
                <span className="text-[#F89500] text-xl font-bold">4.8</span>
              </div>

              {/* Stars and Review Count */}
              <div className="flex flex-col text-start sm:text-start">
                <div className="flex">
                  <StarRating rating={5} />
                </div>
                <p className="text-[#125642] text-[16px] sm:text-lg mt-1">
                  Based on 12,000+ reviews
                </p>
              </div>
            </div>

            {/* Recommendation Percentage */}
            <div className="flex items-center gap-4">
              <div className="bg-[#037c2b1a] border-2 border-[#037c2b] rounded-md px-5 py-3">
                <span className="text-[#037c2b] text-xl font-bold">99%</span>
              </div>

              <p className="text-[#125642] text-[16px] sm:text-lg max-w-xs text-start">
                Of reviewers would recommend this product to a friend
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsShowcaseSection;
