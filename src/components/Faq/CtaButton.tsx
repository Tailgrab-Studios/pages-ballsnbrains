import React from "react";

interface CtaButtonProps {
  className?: string;
}

const CtaButton: React.FC<CtaButtonProps> = ({ className = "" }) => {
  return (
    <div className={`flex justify-center ${className}`}>
      <div className="w-full text-center flex flex-col gap-[5px] max-w-[465px]">
        <div className="max-w-[345px] sm:max-w-[440px] mx-auto relative w-full min-h-[70px] py-[5px] px-[10px] flex">
          <div className="hidden md:block absolute w-[15px] h-[15px] border-2 border-[#40a754] left-[5px] top-[-2px] border-r-0 border-b-0" />
          <div className="hidden md:block absolute w-[15px] h-[15px] border-2 border-[#40a754] right-[4px] bottom-[-3px] border-l-0 border-t-0" />

          <a
            href="#join_pkg"
            className="bg-[#00ad21] hover:bg-[#009a1e] transition-colors duration-200 py-[2.5px] px-[20px] md:px-[2.5px] w-full flex gap-[10px] justify-center items-center font-bold uppercase no-underline text-white shadow-[0_3px_3px_2px_rgba(0,0,0,0.2)] relative z-10 text-[17px] md:text-[19px] lg:text-[21px] rounded-sm focus:outline-none focus:ring-2 focus:ring-[#639d3d] focus:ring-offset-2"
            data-cy="cta-button"
            aria-label="Unlock your natural GLP-1 boost - Go to pricing section"
          >
            <div className="hidden md:block absolute w-[15px] h-[15px] border-2 border-[#40a754] right-[-7px] top-[-7px] border-b-0 border-l-0" />
            <div className="hidden md:block absolute w-[15px] h-[15px] border-2 border-[#40a754] left-[-7px] bottom-[-7px] border-r-0 border-t-0" />
            UNLOCK YOUR NATURAL GLP-1 BOOST
          </a>
        </div>

        <div className="mt-[5px]">
          <ul className="flex flex-col md:flex-row items-center list-none p-0 justify-center gap-[10px] md:gap-[5px] text-black font-medium text-[12px] md:text-[14px] lg:text-[15px]">
            <li className="flex items-center text-left">
              <div className="min-w-[14px] min-h-[14px] bg-[#32CD32] rounded-full flex items-center justify-center relative mt-0 mr-[5px] shadow-sm">
                <svg
                  className="w-[10px] h-[6px] text-white"
                  viewBox="0 0 10 6"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2 3L4 5L8 1"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="tracking-normal">
                365-Day Money Back Guarantee
              </div>
            </li>

            <li className="flex items-center text-left">
              <div className="min-w-[14px] min-h-[14px] bg-[#32CD32] rounded-full flex items-center justify-center relative mt-0 mr-[5px] shadow-sm">
                <svg
                  className="w-[10px] h-[6px] text-white"
                  viewBox="0 0 10 6"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2 3L4 5L8 1"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="tracking-normal">
                Free Shipping<sup>+</sup>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CtaButton;
