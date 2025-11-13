import React from "react";
import { Star } from "lucide-react";
import verifiedIcon from "@/assets/images/icons/verify-blue.svg";
import thumbsUpIcon from "@/assets/images/icons/arrow-up.svg";
import thumbsDownIcon from "@/assets/images/icons/arrow-down.svg";
import recommendIcon1 from "@/assets/images/icons/hearth-comments.svg";

interface ReviewCardProps {
  avatar: string;
  name: string;
  gender?: string;
  ageRange?: string;
  benefitStandouts?: string;
  rating: number;
  title: string;
  review: string;
  productReview?: string;
  timeAgo: string;
  wouldRecommend?: boolean;
  recommendIcon?: string;
}

const ReviewCard: React.FC<ReviewCardProps> = ({
  avatar,
  name,
  gender,
  ageRange,
  benefitStandouts,
  rating,
  title,
  review,
  productReview,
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
      <div className="flex flex-col sm:flex-row lg:items-start lg:justify-between w-full">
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
                  {timeAgo}
                </span>
              </div>
            </div>
          </div>

          {/* User Details */}
          {gender && (
            <p className="text-gray-700 font-inter text-[13px] leading-[21px] mb-[11px]">
              <span className="font-bold">Gender:</span>
              <span>&nbsp;{gender}</span>
            </p>
          )}
          {ageRange && (
            <p className="text-gray-700 font-inter text-[13px] leading-[21px] mb-[11px]">
              <span className="font-bold">Age Range:</span>
              <span>&nbsp;{ageRange}</span>
            </p>
          )}
          {benefitStandouts && (
            <p className="text-gray-700 font-inter text-[13px] leading-[21px] mb-[15px]">
              <span className="font-bold">Benefit Standouts:</span>
              <span>&nbsp;{benefitStandouts}</span>
            </p>
          )}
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

          {productReview && (
            <p className="text-gray-600 font-inter text-[13px] leading-[21px] mb-7">
              {productReview}
            </p>
          )}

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

const ReviewsSection: React.FC = () => {
  const reviews: ReviewCardProps[] = [
    {
      avatar: "MR",
      name: "Mike R., 42",
      rating: 5,
      title: "380 → 625 in 8 weeks",
      review:
        "Doctor said 380 was 'normal.' After 8 weeks: 625 ng/dL. She asked if I started TRT. I said no, optimized naturally. Energy back, lifts up, sex life restored.",
      timeAgo: "Verified buyer",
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
      timeAgo: "Verified buyer",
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
      timeAgo: "Verified buyer",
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
      timeAgo: "Verified buyer",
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
      timeAgo: "Verified buyer",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
  ];

  return (
    <section className="bg-white py-8 lg:py-12 w-full">
      <div className="max-w-[1100px] mx-auto flex flex-col flex-grow items-center px-[20px] w-full">
        {reviews.map((review, index) => (
          <React.Fragment key={index}>
            <div className="w-full max-w-[1100px] py-8">
              <ReviewCard {...review} />
            </div>
            {index < reviews.length - 1 && (
              <div className="w-full max-w-[1100px] h-[1px] bg-gray-200 my-4"></div>
            )}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
};

export default ReviewsSection;
