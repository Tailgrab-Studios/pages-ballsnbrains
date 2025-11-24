import React from "react";
import { Star } from "lucide-react";
import verifiedIcon from "@/assets/images/icons/verify-blue.svg";
import thumbsUpIcon from "@/assets/images/icons/arrow-up.svg";
import thumbsDownIcon from "@/assets/images/icons/arrow-down.svg";
import recommendIcon1 from "@/assets/images/icons/hearth-comments.svg";

import bgBalls from "@/assets/images/bg-balls.webp";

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
      avatar: "CB",
      name: "Chris B., 39",
      rating: 5,
      title: "Morning Wood Is Back—My Wife Is VERY Happy",
      review:
        "I hadn't had morning wood in over a year. Thought it was just 'getting older.' Week 5 on Balls and Brains? Boom. Back. And my libido came roaring back with it. My wife noticed before I even said anything. This isn't just 'better energy.' This is full masculine restoration.",
      timeAgo: "2 weeks ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "ML",
      name: "Marcus L., 41",
      rating: 5,
      title: "I Stopped Making Excuses. My Marriage Is Saved.",
      review:
        "I was exhausted every night. Too tired for intimacy. Making excuses week after week. My wife was frustrated. I was guilty. This saved us. By Week 6, I had energy AND desire. We're connecting again. I can't believe a coffee swap fixed what I thought was permanent.",
      timeAgo: "3 weeks ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "KH",
      name: "Kevin H., 44",
      rating: 5,
      title: "I'm Calm, Present, and My Wife Says I'm 'Back'",
      review:
        "I was stressed, irritable, zero patience with my kids. This changed everything. I'm calmer. More focused. More present with my family. My wife said 'You're back—I missed you.' This is way more than libido. It's about being the man and father I'm supposed to be.",
      timeAgo: "1 month ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
  ];

  return (
    <section
      className={`py-12 md:py-16 lg:py-20 px-4 ${className} bg-gradient-to-br from-[#C49A43]/8 via-transparent to-[#C49A43]/5`}
      style={{
        backgroundImage: `url(${bgBalls})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Main Heading */}
        <div className="text-center mb-12">
          <h2 className="text-[28px] md:text-3xl lg:text-4xl font-bold leading-tight mb-8 text-white">
            Real Men. Real Results. Real Testimonials.
          </h2>

          {/* Statistics Cards */}
          {/* Statistics Cards */}
          <div className="flex flex-col items-center justify-center gap-8 max-w-5xl mx-auto">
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
                <p className="text-white text-sm font-semibold">
                  <strong>4.9 out of 5</strong> — Based on 10,000+ Verified
                  Reviews
                </p>
              </div>
            </div>

            {/* Community Statistics Grid */}
            <div className="w-full mt-4">
              <h3 className="text-white text-xl md:text-2xl font-bold text-center mb-8">
                Community Statistics At A Glance
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {[
                  {
                    percent: "10,000+",
                    text: "men have transformed their hormones",
                  },
                  {
                    percent: "32%",
                    text: "average testosterone increase in 3 weeks",
                  },
                  {
                    percent: "94%",
                    text: "report all-day energy without crashes",
                  },
                  {
                    percent: "91%",
                    text: "report improved relationship satisfaction",
                  },
                  {
                    percent: "89%",
                    text: "say they'll NEVER return to regular coffee",
                  },
                  {
                    percent: "87%",
                    text: "report better gym performance and recovery",
                  },
                  {
                    percent: "92%",
                    text: "report eliminated brain fog",
                  },
                  {
                    percent: "85%",
                    text: "report improved sleep quality",
                  },
                ].map((stat, index) => (
                  <div
                    key={index}
                    className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 flex flex-col items-center text-center hover:bg-white/20 transition-all duration-300"
                  >
                    <span className="text-3xl mb-3 font-bold text-[#C49A43]">
                      {stat.percent}
                    </span>
                    <p className="text-white text-sm font-medium leading-relaxed">
                      {stat.text}
                    </p>
                  </div>
                ))}
              </div>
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
