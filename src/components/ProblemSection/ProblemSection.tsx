import React from "react";

const ProblemSection: React.FC = () => {
  return (
    <div className="relative z-[1] bg-[#ffe5a5]">
      <div className="flex justify-between flex-col sm:flex-row-reverse max-w-[1170px] mx-auto gap-6 p-4">
        {/* Content Container */}
        <div className="z-[2] flex flex-col items-center justify-center">
          {/* Main Heading */}
          <div className="w-full">
            <div className="bg-cover bg-center inline-block relative w-full">
              <h3 className="text-[#639d3d] text-[40px] font-bold leading-[1.5] tracking-[0px] p-0 lg:text-[40px] md:text-[30px] md:leading-[1.4] md:py-[10px] max-md:text-[17px] max-md:py-0">
                Here's The Problem…
              </h3>
            </div>
          </div>

          {/* First Paragraph */}
          <div className="w-full">
            <div className="bg-cover bg-center inline-block relative w-full">
              <p className="text-black text-[20px] font-normal leading-[1.5] tracking-[0px] p-0 lg:text-[20px] md:text-[17px] md:leading-[1.4] md:py-[10px] max-md:text-[17px] max-md:py-0">
                Trying to get this exact mix of Brazilian superfoods every
                morning is basically impossible. You just can't find most of
                them in American grocery stores — and even if you could, it
                would be expensive and take forever to prepare.
              </p>
            </div>
          </div>

          {/* Second Paragraph */}
          <div className="w-full">
            <div className="bg-cover bg-center inline-block relative w-full">
              <br />
              <p className="text-black text-[20px] font-normal leading-[1.5] tracking-[0px] p-0 lg:text-[20px] md:text-[17px] md:leading-[1.4] md:py-[10px] max-md:text-[17px] max-md:py-0">
                I wanted all the benefits, but in a super easy way that any
                woman could fit into her life.
              </p>
              <br />
              <p className="text-black text-[20px] font-normal leading-[1.5] tracking-[0px] p-0 lg:text-[20px] md:text-[17px] md:leading-[1.4] md:py-[10px] max-md:text-[17px] max-md:py-0">
                <strong>
                  That's when Hello Ipanema's Bom Dia GLP-1 was born
                </strong>{" "}
                (and since then, it has helped thousands of women across the
                U.S. take back control of their appetite, cravings and weight
                loss journey).
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProblemSection;
