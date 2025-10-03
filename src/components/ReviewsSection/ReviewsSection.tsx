import React from "react";
import { Star } from "lucide-react";
import verifiedIcon from "../../assets/images/mgacizhw-r26y5lh.svg";
import thumbsUpIcon from "../../assets/images/mgacizhw-sn5h896.svg";
import thumbsDownIcon from "../../assets/images/mgacizhw-gvqjhim.svg";
import recommendIcon1 from "../../assets/images/mgacizhw-by6l4e0.svg";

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
            <div className="flex items-center border border-[#00000014] rounded-[23px] p-[3px]">
              <div className="flex items-center justify-center bg-[#125642]/20 rounded-[19px] w-[38px] h-[38px]">
                <span className="text-black font-arial text-[14px] font-bold">
                  {avatar}
                </span>
              </div>
            </div>

            {/* Name and Verified */}
            <div className="relative">
              <div className="mb-1">
                <span className="text-[#125642] font-inter text-[15px] leading-[19px] font-bold">
                  {name}
                </span>
              </div>
              <div className="flex items-center">
                <img
                  src={verifiedIcon}
                  alt="verified"
                  className="w-[14px] h-[14px] mr-1"
                />
                <span className="text-[#125642] font-inter text-[13px] leading-[14px]">
                  Verified buyer
                </span>
              </div>
            </div>
          </div>

          {/* User Details */}
          {gender && (
            <p className="text-[#125642] font-inter text-[13px] leading-[21px] mb-[11px]">
              <span className="font-bold">Gender:</span>
              <span>&nbsp;{gender}</span>
            </p>
          )}
          {ageRange && (
            <p className="text-[#125642] font-inter text-[13px] leading-[21px] mb-[11px]">
              <span className="font-bold">Age Range:</span>
              <span>&nbsp;{ageRange}</span>
            </p>
          )}
          {benefitStandouts && (
            <p className="text-[#125642] font-inter text-[13px] leading-[21px] mb-[15px]">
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
            <span className="text-[#125642] font-inter text-[13px] leading-[21px] opacity-80 lg:ml-4">
              {timeAgo}
            </span>
          </div>

          {/* Review Title */}
          <h3 className="text-[#125642] font-inter text-[18px] font-bold leading-[27px] mb-3">
            {title}
          </h3>

          {/* Review Text */}
          <p className="text-[#125642] font-inter text-[15px] leading-[24px] mb-6">
            {review}
          </p>

          {productReview && (
            <p className="text-[#125642] font-inter text-[13px] leading-[21px] mb-7">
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
                <span className="text-[#125642] font-inter text-[13px] leading-[14px]">
                  Would recommend
                </span>
              </div>
            )}

            {/* Helpful Actions */}
            <div className="flex items-center">
              <span className="text-[#125642] font-inter text-[13px] leading-[14px] mr-2 hidden sm:flex">
                Helpful
              </span>
              <img
                src={thumbsUpIcon}
                alt="thumbs up"
                className="w-[14px] h-[14px] mr-2"
              />
              <div className="w-[1px] h-[14px] bg-[#00000014] mr-2"></div>
              <img
                src={thumbsDownIcon}
                alt="thumbs down"
                className="w-[14px] h-[14px]"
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
      avatar: "SM",
      name: "Sarah M",
      gender: "Female",
      ageRange: "55+",
      rating: 5,
      title: "The flavor is amazing...",
      review:
        "The flavor is amazing and I feel so much more in control around food!",
      timeAgo: "13 hours ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "JK",
      name: "Jennifer K",
      gender: "Female",
      ageRange: "45+",
      rating: 5,
      title: "Finally works!",
      review:
        "Finally something that actually works for my cravings. Down 12 lbs!",
      timeAgo: "17 hours ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "ML",
      name: "Maria L",
      gender: "Female",
      ageRange: "50+",
      rating: 5,
      title: "Life-changing energy",
      review: "No more afternoon crashes. Steady energy all day long!",
      timeAgo: "24 hours ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
  ];

  return (
    <section className="bg-[#FFBF19]/5 flex items-center py-8 lg:py-0 w-full">
      <div className="max-w-[1100px] mx-auto flex flex-col flex-grow items-center px-[20px] w-full">
        {reviews.map((review, index) => (
          <React.Fragment key={index}>
            <div className="w-full max-w-[1100px] py-8">
              <ReviewCard {...review} />
            </div>
            {index < reviews.length - 1 && (
              <div className="w-full max-w-[1100px] h-[1px] bg-[#00000014] my-8"></div>
            )}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
};

export default ReviewsSection;
