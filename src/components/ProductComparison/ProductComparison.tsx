import React from "react";
import checkIcon from "../../assets/images/icons/green-check.svg";
import canetinhas from "../../assets/images/canetinhas.png";
import UmaUnidade from "../../assets/images/bottle/1-unidade.webp";

// Placeholder SVG for cross icon
const CrossIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    width="41"
    height="41"
    viewBox="0 0 41 41"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <circle cx="20.5" cy="20.5" r="20.5" fill="#ff4444" />
    <path
      d="M14 14L27 27M27 14L14 27"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

interface ComparisonRowProps {
  leftIcon: "check" | "cross";
  rightIcon: "check" | "cross";
  text: string;
  isLast?: boolean;
}

import LazyImage from "../LazyImage/LazyImage";

const ComparisonRow: React.FC<ComparisonRowProps> = ({
  leftIcon,
  rightIcon,
  text,
  isLast = false,
}) => {
  return (
    <div
      className={`product-comparison__row flex flex-nowrap justify-around items-stretch ${
        !isLast ? "border-b border-[#639d3d]" : ""
      }`}
    >
      {/* Left Column */}
      <div className="product-comparison__column-one flex items-center justify-center flex-1 px-[1%] py-[3%] sm:py-[1%] basis-[28%] sm:basis-[30%]">
        <div className="product-comparison__column-one-icon flex justify-center items-center">
          {leftIcon === "check" ? (
            <LazyImage
              src={checkIcon}
              className="w-[25px] h-auto sm:w-[41px]"
              alt="Check mark"
              width={60}
              height={60}
            />
          ) : (
            <CrossIcon className="w-[25px] h-auto sm:w-[41px]" />
          )}
        </div>
      </div>

      {/* Center Column */}
      <div
        className="product-comparison__column-two relative text-white flex-1 p-[1%] text-center flex items-center justify-center tracking-[-0.2px] sm:tracking-normal basis-[44%] sm:basis-[40%] text-[14px] leading-[20px] sm:text-[19px] sm:leading-[27px] md:text-[22px] md:leading-[30px]"
        style={{ backgroundColor: "#50723a" }}
      >
        <p>{text}</p>
      </div>

      {/* Right Column */}
      <div className="product-comparison__column-three flex items-center justify-center flex-1 px-[1%] py-[3%] sm:py-[1%] basis-[28%] sm:basis-[30%]">
        <div className="product-comparison__column-one-icon flex justify-center items-center">
          {rightIcon === "check" ? (
            <LazyImage
              src={checkIcon}
              className="w-[25px] h-auto sm:w-[41px]"
              alt="Check mark"
              width={60}
              height={60}
            />
          ) : (
            <CrossIcon className="w-[25px] h-auto sm:w-[41px]" />
          )}
        </div>
      </div>
    </div>
  );
};

const ProductComparison: React.FC = () => {
  const comparisonData = [
    {
      leftIcon: "check" as const,
      rightIcon: "cross" as const,
      text: "Activates Your Body's Own Natural Glp-1 Production",
    },
    {
      leftIcon: "check" as const,
      rightIcon: "cross" as const,
      text: "Gentle, Gut-Friendly Support — No Side Effects",
    },
    {
      leftIcon: "check" as const,
      rightIcon: "cross" as const,
      text: "Healthy and Sustainable Weight Loss",
    },
    {
      leftIcon: "check" as const,
      rightIcon: "cross" as const,
      text: "Feeds Good Bacteria, Balances Microbiome",
    },
    {
      leftIcon: "check" as const,
      rightIcon: "cross" as const,
      text: "Provide Steady Focus & Mood Lift",
    },
    {
      leftIcon: "check" as const,
      rightIcon: "cross" as const,
      text: "Improves Overall Health",
    },
    {
      leftIcon: "check" as const,
      rightIcon: "cross" as const,
      text: "Gets Better With Time",
    },
    {
      leftIcon: "cross" as const,
      rightIcon: "check" as const,
      text: "Costs a Fortune ($1,000+ a Month)",
    },
    {
      leftIcon: "cross" as const,
      rightIcon: "check" as const,
      text: "The Weight Comes Back When You Stop",
    },
    {
      leftIcon: "cross" as const,
      rightIcon: "check" as const,
      text: "Relies On Synthetic, Lab-Made Chemicals",
    },
    {
      leftIcon: "cross" as const,
      rightIcon: "check" as const,
      text: "Harsh Digestive Side Effects (Nausea, Vomiting, Constipation)",
    },
    {
      leftIcon: "cross" as const,
      rightIcon: "check" as const,
      text: "Can Cause Muscle Loss, Sagging Skin & Thinning Hair",
    },
    {
      leftIcon: "cross" as const,
      rightIcon: "check" as const,
      text: "Dependency Risk (Results Only Last While Using)",
    },
  ];

  return (
    <div className="shopify-section product-comparison">
      <style>
        {`
          .product-comparison__row:last-child {
            border-bottom: none;
          }

          .product-comparison__row:last-child .product-comparison__column-two:after {
            content: "";
            position: absolute;
            bottom: -30%;
            left: 0;
            width: 100%;
            height: 30px;
            background-color: #50723a;
            border-radius: 0 0 20px 20px;
          }

          @media (max-width: 767px) {
            .product-comparison__row:last-child .product-comparison__column-two:after {
              height: 20px;
            }
          }
        `}
      </style>

      <section className="product-comparison__section py-[30px] sm:py-[50px] bg-white">
        <div className="product-comparison__wrapper max-w-[1170px] mx-auto px-4">
          <div className="product-comparison__container flex flex-col gap-[80px] sm:gap-[160px]">
            {/* Title */}
            <div className="product-comparison__title text-center">
              <h2 className="text-black text-[28px] sm:text-[36px] md:text-[34px] lg:text-[52px] font-extrabold leading-tight">
                Why Boost Natural GLP-1 Production{" "}
                <strong className="text-[#639d3d]">DESTROYS</strong> Synthetic
                GLP-1 Injections
              </h2>
            </div>

            {/* Comparison Table */}
            <div className="product-comparison__table relative border-[3px] border-[#639d3d] rounded-[10px]">
              {/* Table Header */}
              <div className="product-comparison__table-header flex flex-nowrap justify-center items-stretch text-center text-[#2f0147] leading-[17px] text-[13px] sm:leading-[26px] sm:text-[20px] md:leading-[30px] md:text-[24px] font-semibold">
                {/* Left Column - Brazilian Superfoods */}
                <div className="product-comparison__column-one flex flex-col relative basis-[28%] sm:basis-[30%] items-center">
                  <div className="product-comparison__column-one-image -mt-[60px] sm:-mt-[80px] md:-mt-[112px]">
                    <img
                      src={UmaUnidade}
                      alt=""
                      className="w-[55px] sm:w-[112px] h-auto"
                      loading="lazy"
                      width={112}
                      height={112}
                    />
                  </div>
                  <div className="product-comparison__column-one-title px-2 sm:px-4 my-6">
                    <h3 className="text-black">
                      Bom Dia Glp-1's <br className="hidden md:block" />
                      Brazilian <br className="hidden md:block" />
                      Superfoods
                    </h3>
                  </div>
                </div>

                {/* Center Column - VS */}
                <div
                  className="product-comparison__column-two flex flex-col gap-2 items-center justify-evenly rounded-[10px_10px_0_0] sm:rounded-[20px_20px_0_0] max-sm:flex-shrink-0 basis-[44%] sm:basis-[40%] mt-[-40px]"
                  style={{ backgroundColor: "#50723a" }}
                >
                  <div
                    className="product-comparison__column-two-versus w-[54px] h-[54px] sm:w-[76px] sm:h-[76px] flex justify-center mt-[-60px] sm:mt-[-80px] items-center rounded-full border-[3px] sm:border-[5px] border-[#2f0147] text-[22px] sm:text-[28px] leading-[66px] font-extrabold text-[#2f0147] text-center"
                    style={{ backgroundColor: "#639d3d" }}
                  >
                    VS
                  </div>
                  <div className="product-comparison__column-two-title px-[9px] text-white text-[14px] sm:text-[24px] md:text-[28px] font-bold">
                    <h3>Which Provides:</h3>
                  </div>
                </div>

                {/* Right Column - Synthetic Injections */}
                <div className="product-comparison__column-three flex flex-col relative basis-[28%] sm:basis-[30%] items-center">
                  <div className="product-comparison__column-three-image -mt-[60px] sm:-mt-[130px] md:-mt-[150px]">
                    <img
                      src={canetinhas}
                      alt=""
                      className="w-[85px] sm:w-[250px] h-auto"
                      loading="lazy"
                      width={250}
                      height={250}
                    />
                  </div>
                  <div className="product-comparison__column-three-title px-2 sm:px-4 my-6">
                    <h3 className="text-black">
                      Synthetic Glp-1 <br className="hidden md:block" />
                      Injections
                    </h3>
                  </div>
                </div>
              </div>

              {/* Table Body */}
              <div className="product-comparison__table-body">
                {comparisonData.map((row, index) => (
                  <ComparisonRow
                    key={index}
                    leftIcon={row.leftIcon}
                    rightIcon={row.rightIcon}
                    text={row.text}
                    isLast={index === comparisonData.length - 1}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductComparison;
