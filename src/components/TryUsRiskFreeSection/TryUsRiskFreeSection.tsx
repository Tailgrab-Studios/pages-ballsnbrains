import React from "react";
import freeShippingIcon from "@/assets/images/icons/global-shipping.svg";
import guaranteeIcon1 from "@/assets/images/icons/365garantee.svg";
import { Button } from "../ui/button";

const TryUsRiskFreeSection: React.FC = () => {
  return (
    <section className="flex flex-col items-center bg-[#FFBF19]/5 py-10 px-4 lg:py-[43px] lg:px-[410px] w-full min-h-[270px]">
      {/* Heading */}
      <h2 className="text-[#125642] font-inter text-2xl lg:text-[33px] font-bold leading-[43px] text-center mb-6 lg:mb-[24px]">
        Try Us Risk Free
      </h2>

      {/* Benefits Container */}
      <div className="flex flex-col lg:flex-row items-center justify-between w-full max-w-[1100px] gap-6">
        {/* Free Shipping */}
        <div className="flex flex-col items-center bg-white border border-[#cccccc] rounded-[5px] p-6 lg:py-[23px] lg:px-[45px] w-full">
          <img
            src={freeShippingIcon}
            alt="Free Shipping"
            className="h-[72px] mb-[14px]"
          />
          <p className="text-[#125642] font-bold text-[20px] text-center">
            Free Shipping
          </p>
        </div>

        {/* 90 Day Guarantee 1 */}
        <div className="flex flex-col items-center bg-white border border-[#cccccc] rounded-[5px] p-6 lg:py-[23px] lg:px-[27px] w-full">
          <img
            src={guaranteeIcon1}
            alt="90 Day Guarantee"
            className="h-[72px] mb-[14px]"
          />
          <p className="text-[#125642] font-bold text-[20px] text-center">
            365 Day Guarantee
          </p>
        </div>
      </div>

      <div className="animate-fade-in [--animation-delay:1200ms] w-full max-w-[400px] mx-auto mt-12">
        <a href="#buy">
          <Button className="w-full hover:cursor-pointer bg-[#21a600] hover:bg-[#1e9500] rounded-[46px] border-2 border-solid border-[#037c2b] px-8 py-6 transition-colors">
            <span className="font-bold text-white text-sm md:text-base text-center tracking-[0] whitespace-nowrap">
              I WANT TO TRY BOM DIA GLP-1 TODAY
            </span>
          </Button>
        </a>
      </div>
    </section>
  );
};

export default TryUsRiskFreeSection;
