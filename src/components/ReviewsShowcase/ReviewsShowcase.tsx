import React from "react";
import LazyBackground from "../LazyBackground/LazyBackground";

// Import images
import coments01 from "../../assets/images/coments-01.webp";
import coments02 from "../../assets/images/coments-02.webp";
import coments03 from "../../assets/images/coments-03.webp";
import coments04 from "../../assets/images/coments-04.webp";
import elements01 from "../../assets/images/elements-01.webp";
import elements02 from "../../assets/images/elements-02.webp";
import elements03 from "../../assets/images/elements-03.webp";
import elements04 from "../../assets/images/elements-04.webp";

interface ReviewItemProps {
  commentImage: string;
  elementImage: string;
  isReversed?: boolean;
  elementStyles: string;
}

const ReviewItem: React.FC<ReviewItemProps> = ({
  commentImage,
  elementImage,
  isReversed = false,
  elementStyles,
}) => {
  return (
    <div className="">
      <div
        className={`facebook-review__wrapper relative flex flex-row py-[45px] gap-14 items-center w-full max-sm:gap-[22.5px] max-sm:justify-center max-sm:flex-col max-sm:py-[25px] border-b-[1px] border-[#639D3D] ${
          isReversed ? "flex-row-reverse" : ""
        }`}
      >
        <div className="facebook-review__image z-10 w-full">
          <img
            style={{ borderRadius: "12px" }}
            src={commentImage}
            alt="Customer review"
            width={512}
            height={341}
            className="w-full min-h-[129px] sm:min-h-[274px] md:min-h-[275px]"
            loading="lazy"
          />
        </div>

        <LazyBackground
          src={elementImage}
          backgroundSize="contain"
          backgroundRepeat="no-repeat"
          style={{
            width: "970px",
            height: "615px",
          }}
          className={`z-0 absolute max-sm:hidden ${elementStyles}`}
        />
      </div>
    </div>
  );
};

const ReviewsShowcase: React.FC = () => {
  const reviewsData = [
    {
      commentImage: coments01,
      elementImage: elements01,
      isReversed: false,
      elementStyles:
        "left-[-480px] transform translate-x-[-54%] max-md:translate-x-[-34%] top-[-10.5%] max-md:w-[400px] max-md:h-[275px] max-md:top-[15.5%]",
    },
    {
      commentImage: coments02,
      elementImage: elements02,
      isReversed: true,
      elementStyles:
        "right-[-540px] transform translate-x-[47%] max-md:translate-x-[29%] top-[-38.5%] max-md:w-[450px] max-md:h-[345px] max-md:top-[-7.5%]",
    },
    {
      commentImage: coments03,
      elementImage: elements03,
      isReversed: false,
      elementStyles:
        "left-[-480px] transform translate-x-[-43%] max-md:translate-x-[-24%] top-[-5%] max-md:w-[350px] max-md:h-[310px] max-md:top-[-0.5%]",
    },
    {
      commentImage: coments04,
      elementImage: elements04,
      isReversed: true,
      elementStyles:
        "right-[-540px] transform translate-x-[45%] max-md:translate-x-[27%] top-[-23.5%] max-md:w-[450px] max-md:h-[410px] max-md:top-[-15.5%] max-xl:w-[970px] max-xl:h-[615px]",
    },
  ];

  return (
    <div
      id="reviews-showcase-section"
      className="shopify-section reviews_showcase relative"
    >
      <style>
        {`
          .shopify-block:last-child .review__wrapper {
            border: none;
          }
        `}
      </style>

      <section
        style={{ backgroundColor: "#ffefdc" }}
        className="overflow-hidden py-[25px] sm:py-[60px] sm:pt-[40px] md:py-[120px] md:pt-[70px] md:pb-[120px] p-4"
      >
        <div className="">
          <div className="max-sm:mb-[10px]">
            <h2 className="text-center text-black text-[27px] leading-[27px] md:text-[42px] md:leading-[42px] lg:text-[52px] lg:leading-[52px] font-extrabold">
              Here's What
              <br />
              Women are saying:
            </h2>
          </div>
          <div className="flex flex-col max-w-[970px] mx-auto">
            {reviewsData.map((review, index) => (
              <ReviewItem
                key={index}
                commentImage={review.commentImage}
                elementImage={review.elementImage}
                isReversed={review.isReversed}
                elementStyles={review.elementStyles}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ReviewsShowcase;
