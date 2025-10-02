import React from "react";
import { LazyImage } from "../LazyImage";
import bg from "../../assets/images/backgrounds/bg-highdemand.png";
import bgMobile from "../../assets/images/backgrounds/bg-mobile-highdemand.png";

const SoldOutAlert: React.FC = () => {
  const currentMonthName = new Intl.DateTimeFormat("en-US", {
    month: "long",
  }).format(new Date());

  return (
    <section className="bg-white">
      <style>{`
        @media (min-width: 768px) {
          .cta-button__block-btn-wrapper::before {
            content: "";
            width: 15px;
            height: 15px;
            display: block;
            position: absolute;
            border: 2px solid #40a754;
            left: 5px;
            top: -2px;
            border-right: none;
            border-bottom: none;
          }

          .cta-button__block-btn-wrapper::after {
            content: "";
            width: 15px;
            height: 15px;
            display: block;
            position: absolute;
            border: 2px solid #40a754;
            right: 4px;
            bottom: -3px;
            border-left: none;
            border-top: none;
          }

          .cta-button__block-btn::before {
            content: "";
            width: 15px;
            height: 15px;
            display: block;
            position: absolute;
            border: 2px solid #40a754;
            right: -7px;
            top: -7px;
            border-bottom: none;
            border-left: none;
          }

          .cta-button__block-btn::after {
            content: "";
            width: 15px;
            height: 15px;
            display: block;
            position: absolute;
            border: 2px solid #40a754;
            left: -7px;
            bottom: -7px;
            border-right: none;
            border-top: none;
          }
        }
      `}</style>

      <div className="flex w-full p-4 max-w-[1140px] mx-auto lg:xl:py-[52px] xl:py-[70px]">
        <div className="relative overflow-clip w-full flex items-center sm:grid sm:grid-cols-2 max-sm:flex-col max-sm:gap-[10px] max-sm:rounded-[20px] max-sm:border-[3px] max-sm:border-[#639d3d] bg-[#ef9f29] sm:py-[32px] md:py-[82px] lg:py-[112px] xl:py-[124px]">
          {/* Desktop background image */}
          <LazyImage
            src={bg}
            alt="High demand alert background with Brazilian superfoods"
            className="absolute w-full max-sm:hidden max-w-[1140px] aspect-[1280/523] sm:aspect-[1180/523] md:aspect-[1280/523] lg:aspect-[1280/623] bg-cover p-2"
          />

          {/* Mobile image section */}
          <div className="border-[#639d3d] sm:hidden">
            <div className="border-[#639d3d]">
              <div className="w-full relative">
                <LazyImage
                  className="border-[#639d3d] rounded-none mb-0 w-full"
                  src={bgMobile}
                  alt="High demand alert - Brazilian superfoods product"
                  width={410}
                  height={520}
                />
              </div>
            </div>
          </div>

          {/* Message content */}
          <div className="flex flex-col relative col-start-2 gap-6 p-4 sm:mr-8 lg:mr-12">
            <div className="tracking-normal text-center text-white font-bold sm:text-start">
              <p className="text-[20px] lg:text-[32px]">
                Due to high demand and limited sourcing of Brazilian Superfoods,{" "}
                <strong className="text-[#639d3d]">{currentMonthName}</strong>{" "}
                has a very high risk of selling out ⚠
              </p>
            </div>

            {/* CTA Button */}
            <div className="flex justify-center sm:justify-start">
              <div className="text-center flex flex-col gap-[5px] max-w-[465px]">
                <div className="cta-button__block-btn-wrapper max-w-[345px] mx-auto relative w-full h-[70px] py-[5px] px-[10px] flex max-xsm:px-0">
                  <a href="#buy">
                    <button className="hover:cursor-pointer px-4 bg-[#00ad21] hover:bg-[#009e1f] w-full font-bold uppercase text-white shadow-[0_3px_3px_2px_rgba(0,0,0,0.2)] text-[17px] md:text-[21px] max-lg:text-[17px]">
                      UNLOCK YOUR NATURAL GLP-1 BOOST
                    </button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SoldOutAlert;
