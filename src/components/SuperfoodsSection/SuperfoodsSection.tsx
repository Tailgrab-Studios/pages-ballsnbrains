import React from "react";
import MariaWithCup from "../../assets/images/founder/maria-with-cup.webp";
import ScoopIcon from "../../assets/images/icons/scoop-icon.webp";
import LazyImage from "../LazyImage/LazyImage";

const SuperfoodsSection: React.FC = () => {
  return (
    <div className="relative bg-[#ffe5a5] mt-0 lg:pb-8">
      <div className="z-[1] relative max-w-[1170px] mx-auto p-4">
        <div className="flex justify-between flex-col sm:flex-row-reverse md:gap-6">
          {/* Image Container */}
          {/* Desktop Image - Hidden on mobile (max-width: 767px) */}
          <div className="relative hidden sm:flex w-full max-w-[350px]">
            <LazyImage
              className="rounded-[15px] border-[5px] border-[#639d3d] mb-0 w-full"
              src={MariaWithCup}
              alt="Image"
            />
          </div>

          {/* Content Container */}
          <div className="z-[2] flex flex-col items-center justify-center max-sm:basis-full gap-5">
            {/* Main Text Block */}
            <div className="bg-cover bg-center flex items-center gap-4 relative w-full text-[#639d3d] font-bold text-[28px] leading-[1.3] py-[10px] px-0 border-t border-b border-[#639d3d] lg:text-[22px] max-lg:text-[22px] max-md:text-[17px]">
              <LazyImage src={ScoopIcon} alt="" className="max-w-[74px]" />
              <h2 className="text-[#50723a] lg:text-[28px]">
                One Single Scoop Every Morning That Provides All The Exact{" "}
                <strong className="text-[#639d3d]">Brazilian Superfoods</strong>{" "}
                You Need.
              </h2>
            </div>

            {/* Mobile Image - Hidden on desktop (min-width: 768px) */}
            <div className="relative sm:hidden w-full">
              <div className="z-[2] relative w-full max-w-[280px] mx-auto">
                <img
                  className="rounded-[15px] border-[5px] border-[#639d3d] mb-0 w-full"
                  src={MariaWithCup}
                  alt="Image"
                  width={410}
                  height={520}
                  loading="lazy"
                  sizes="(max-width: 479px) 480px, (max-width: 767px) 768px, (max-width: 1019px) 1020px, (max-width: 1279px) 1280px"
                />
              </div>
            </div>

            <div className="text-center inline-block relative w-full text-black text-[20px] leading-[1.3] py-0 px-0 font-normal max-lg:text-[17px] max-lg:leading-[1.4] max-lg:py-[10px] max-md:text-[17px] max-md:py-0">
              <p>100% formulated by women, for women (sorry guys!)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuperfoodsSection;
