import React from "react";
import { Star } from "lucide-react";
import verifiedIcon from "@/assets/images/icons/verify-blue.svg";
import thumbsUpIcon from "@/assets/images/icons/arrow-up.svg";
import thumbsDownIcon from "@/assets/images/icons/arrow-down.svg";
import recommendIcon1 from "@/assets/images/icons/hearth-comments.svg";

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
        stroke={isFilled ? "#FFD700" : "#cccccc"}
        fill={isFilled ? "#FFD700" : "none"}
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

interface ReviewCardProps {
  avatar: string;
  name: string;
  rating: number;
  title: string;
  review: string;
  timeAgo: string;
  wouldRecommend?: boolean;
  recommendIcon?: string;
}

const ReviewCard: React.FC<ReviewCardProps> = ({
  avatar,
  name,
  rating,
  title,
  review,
  timeAgo,
  wouldRecommend = true,
  recommendIcon,
}) => {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        size={20}
        className={`${
          index < rating
            ? "fill-yellow-400 text-yellow-400"
            : "fill-gray-200 text-gray-200"
        }`}
      />
    ));
  };

  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row lg:items-start lg:justify-between w-full py-8 px-6 bg-white rounded-lg">
        {/* User Info Section */}
        <div className="flex flex-col lg:pr-[36px] lg:pb-[25px] mb-4 lg:mb-0 sm:min-w-[220px] sm:max-w-[220px]">
          <div className="flex items-start lg:justify-start mb-3 gap-3">
            {/* Avatar */}
            <div className="flex items-center border border-gray-300 rounded-[23px] p-[3px]">
              <div className="flex items-center justify-center bg-[#C49A43]/20 rounded-[19px] w-[38px] h-[38px]">
                <span className="text-gray-800 font-arial text-[14px] font-bold">
                  {avatar}
                </span>
              </div>
            </div>

            {/* Name and Verified */}
            <div className="relative">
              <div className="mb-1">
                <span className="text-gray-800 font-inter text-[15px] leading-[19px] font-bold">
                  {name}
                </span>
              </div>
              <div className="flex items-center">
                <img
                  src={verifiedIcon}
                  alt="verified"
                  className="w-[14px] h-[14px] mr-1"
                />
                <span className="text-gray-600 font-inter text-[13px] leading-[14px]">
                  Verified buyer
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Review Content Section */}
        <div className="flex flex-col w-full">
          {/* Stars and Time */}
          <div className="flex flex-row justify-between mb-4">
            <div className="flex items-center gap-1 mb-2 lg:mb-0">
              {renderStars(rating)}
            </div>
            <span className="text-gray-600 font-inter text-[13px] leading-[21px] opacity-80 lg:ml-4">
              {timeAgo}
            </span>
          </div>

          {/* Review Title */}
          <h3 className="text-gray-800 font-inter text-[18px] font-bold leading-[27px] mb-3">
            {title}
          </h3>

          {/* Review Text */}
          <p className="text-gray-700 font-inter text-[15px] leading-[24px] mb-6">
            {review}
          </p>

          {/* Would Recommend and Actions */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            {wouldRecommend && (
              <div className="flex items-center mb-4 lg:mb-0">
                {recommendIcon && (
                  <div className="flex items-center mr-2">
                    <img
                      src={recommendIcon}
                      alt="recommend"
                      className="w-[12px] h-[11px]"
                    />
                  </div>
                )}
                <span className="text-gray-700 font-inter text-[13px] leading-[14px] font-semibold">
                  Would recommend
                </span>
              </div>
            )}

            {/* Helpful Actions */}
            <div className="flex items-center">
              <span className="text-gray-600 font-inter text-[13px] leading-[14px] mr-2 hidden sm:flex">
                Helpful
              </span>
              <img
                src={thumbsUpIcon}
                alt="thumbs up"
                className="w-[14px] h-[14px] mr-2 opacity-50"
              />
              <div className="w-[1px] h-[14px] bg-gray-300 mr-2"></div>
              <img
                src={thumbsDownIcon}
                alt="thumbs down"
                className="w-[14px] h-[14px] opacity-50"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ReviewsShowcaseSectionProps {
  className?: string;
}

const ReviewsShowcaseSection: React.FC<ReviewsShowcaseSectionProps> = ({
  className = "",
}) => {
  const reviews: ReviewCardProps[] = [
    {
      avatar: "MR",
      name: "Mike R., 42",
      rating: 5,
      title: "380 → 625 in 8 weeks",
      review:
        "Doctor said 380 was 'normal.' After 8 weeks: 625 ng/dL. She asked if I started TRT. I said no, optimized naturally. Energy back, lifts up, sex life restored.",
      timeAgo: "2 weeks ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "DK",
      name: "David K., 38",
      rating: 5,
      title: "420 → 710. Avoided TRT.",
      review:
        "Had TRT prescription ready. Tried this for 12 weeks. Testosterone: 420 to 710. Feel like I'm 25. Saved $400/month, kept natural production.",
      timeAgo: "3 weeks ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "JM",
      name: "Jason M., 45",
      rating: 5,
      title: "365 → 580 in 8 weeks",
      review:
        "Told I'm 'borderline low' but didn't qualify for TRT. After 8 weeks: 365 to 580. I FEEL the difference. Better in gym, bed, work.",
      timeAgo: "1 month ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "CL",
      name: "Chris L., 38",
      rating: 5,
      title: "Morning wood Week 3",
      review:
        "Sex life destroyed. After 3 weeks, morning wood returned. By Week 6, wife couldn't believe it. Feel like I'm in my twenties. Saved my marriage.",
      timeAgo: "1 month ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "BM",
      name: "Brandon M., 43",
      rating: 5,
      title: "410 → 680. PRs at 43.",
      review:
        "Labs don't lie: 410 to 680 in 10 weeks. Setting gym PRs at 43. Deadlift 385 to 425.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
  ];

  return (
    <section
      className={`py-12 md:py-16 lg:py-20 px-4 ${className}`}
      style={{
        background:
          "linear-gradient(135deg, #f8f8f8 0%, #f0f0f0 50%, #e8e8e8 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Main Heading */}
        <div className="text-center mb-12">
          <h2 className="text-[28px] md:text-3xl lg:text-4xl font-bold leading-tight mb-4 text-gray-800">
            Real Men Who Avoided TRT
          </h2>

          {/* Statistics Cards */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8 max-w-3xl mx-auto">
            {/* Rating Score */}
            <div className="flex items-center gap-4">
              <div className="bg-white border-2 border-[#C49A43] rounded-lg px-6 py-4 shadow-sm">
                <span className="text-[#C49A43] text-3xl font-bold">4.9</span>
              </div>

              {/* Stars and Review Count */}
              <div className="flex flex-col text-left">
                <div className="flex gap-1 mb-1">
                  <StarRating rating={5} />
                </div>
                <p className="text-gray-700 text-sm font-semibold">
                  10,327 reviews
                </p>
              </div>
            </div>

            {/* Divider */}
            <div className="hidden md:block w-px h-12 bg-gray-400/30"></div>

            {/* Recommendation Percentage */}
            <div className="flex items-center gap-4">
              <div className="bg-white border-2 border-green-600 rounded-lg px-6 py-4 shadow-sm">
                <span className="text-green-600 text-3xl font-bold">94%</span>
              </div>

              <p className="text-gray-700 text-sm font-semibold">Recommend</p>
            </div>
          </div>
        </div>

        {/* Reviews List */}
        <div className="mt-12 space-y-4">
          {reviews.map((review, index) => (
            <React.Fragment key={index}>
              <ReviewCard {...review} />
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsShowcaseSection;
