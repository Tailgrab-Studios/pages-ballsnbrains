import React from "react";
import founderImg from "../../assets/images/founder/maria.webp";
import crossIcon from "../../assets/images/founder/cross-icon.webp";

interface ProblemListItem {
  id: string;
  text: string;
}

const FounderSection: React.FC = () => {
  const problemList: ProblemListItem[] = [
    {
      id: "energy-crashes",
      text: "Energy crashes that hit out of nowhere",
    },
    {
      id: "weight-loss",
      text: "Weight that feels impossible to lose (and even harder to keep off)",
    },
    {
      id: "digestive-issues",
      text: "Bloating and digestive issues that never seem to improve",
    },
    {
      id: "cravings",
      text: "Cravings so strong they feel completely out of control",
    },
  ];

  return (
    <>
      <div
        id="founderStory"
        className="wave-effect absolute left-0 w-full leading-[0] z-[1] scale-y-[-1]"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1600 85.51"
          className="fill-white"
        >
          <path
            d="M1600,91.38c-1.86.07-3.72.2-5.59.2q-793.58,0-1587.15,0c-2.11,0-4.26.35-6.79-.67C-.29,86.54,0,82,.28,77.71,2,75.9,4,76,5.75,75.71q52.16-9,104.68-15.62c24.57-3.12,49.17-6,73.81-8.4,19.87-1.95,39.79-3.39,59.69-5.1,30.25-2.62,60.58-4,90.91-5.3,34-1.45,68-1.17,101.94-1,24.92.14,49.84.42,74.75,1,25.43.56,50.86,1.43,76.29,2.36,25,.91,50,2,75,3.15q41.7,1.89,83.4,4,40.31,2,80.6,4c23,1.1,46,2.05,69,3.21,20.22,1,40.45,1.68,60.68,2.42,28.89,1.06,57.79,1.74,86.68,2.5,17.73.47,35.45.14,53.16.7,16.79.54,33.58.76,50.37.45,29.56-.56,59.13-1.18,88.64-3.17,36.4-2.45,72.72-5.71,109-10A2220.22,2220.22,0,0,0,1595.67,6.69a9.66,9.66,0,0,1,4.33-.46Z"
            transform="translate(0 -6.12)"
          ></path>
        </svg>
      </div>
      <div className="relative overflow-hidden bg-[#ffe5a5]">
        <div className="z-[1] rounded-[20px] relative mx-auto max-w-[1170px] px-[16px] pt-[62px] md:pt-[120px]">
          <div className="flex flex-col">
            <div className="flex justify-between flex-col sm:flex-row w-full">
              {/* Desktop Image */}
              <div className="md:mr-[25px] max-sm:basis-0 flex justify-center self-center md:max-w-[293px] lg:max-w-[393px]">
                <div className="hidden md:block relative w-fit">
                  <div className="z-[2] relative w-full">
                    <img
                      src={founderImg}
                      alt="Maria - Founder of Hello Ipanema"
                      width={900}
                      height={440}
                      loading="lazy"
                      className="rounded-[15px] mb-0"
                    />
                    <div
                      className="text-center flex flex-col absolute bottom-0 left-0 w-full text-[15px] leading-[24px] sm:text-[13px] sm:leading-[25px] md:text-[15px] md:leading-[22px] text-white py-[5px] px-[10px] md:py-[10px] md:px-[15px] rounded-b-[15px]"
                      style={{ backgroundColor: "#639d3d" }}
                    >
                      <h3 className="text-[22px] md:text-[24px] leading-[30px] font-extrabold tracking-[0.3px]">
                        MARIA
                      </h3>
                      <p>FOUNDER OF HELLO IPANEMA!</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content Blocks */}
              <div className="z-[2] flex flex-col items-center justify-center max-sm:basis-full w-full">
                {/* Title */}
                <div className="w-full">
                  <h2
                    className="text-[32px] text-center  mb-[24px] md:text-start lg:text-[45px] md:text-[34px] sm:text-[22px] font-bold leading-[1.1] md:leading-[1.4] md:mb-0 md:mb-[10px]"
                    style={{ color: "#639d3d" }}
                  >
                    Hey, I'm Maria!
                    <br />
                    Founder of Hello Ipanema
                  </h2>
                </div>

                {/* Mobile Image */}
                <div className="block md:hidden relative w-full mb-4">
                  <div className="z-[2] relative">
                    <img
                      src={founderImg}
                      alt="Maria - Founder of Hello Ipanema"
                      width={410}
                      height={520}
                      loading="lazy"
                      className="rounded-[10px] mb-0 w-full"
                      style={{ borderColor: "#639d3d", borderWidth: "1px" }}
                    />
                    <div
                      className="text-center flex flex-col absolute bottom-0 left-0 w-full text-[15px] leading-[24px] sm:text-[13px] sm:leading-[25px] md:text-[15px] md:leading-[22px] text-white py-[5px] px-[10px] md:py-[10px] md:px-[15px] rounded-b-[10px]"
                      style={{ backgroundColor: "#639d3d" }}
                    >
                      <h3 className="text-[22px] md:text-[24px] leading-[30px] font-extrabold tracking-[0.3px]">
                        Maria
                      </h3>
                      <p>FOUNDER OF HELLO IPANEMA!</p>
                    </div>
                  </div>
                </div>

                {/* Description Text */}
                <div className="w-full">
                  <div className="text-black text-[24px] lg:text-[24px] md:text-[17px] leading-[1.3] md:leading-[1.4] font-normal md:py-[10px]">
                    <p className="mb-4">
                      I'm a nutritionist from Brazil, and I've always been
                      passionate with wellness and travelling.
                    </p>
                    <p className="mb-4">
                      But as I traveled across the U.S., I kept seeing the same
                      heartbreaking story over and over…
                    </p>
                    <p className="mb-4">
                      I met so many incredible women — smart, hardworking, doing
                      their best — but still stuck dealing with:
                    </p>
                  </div>
                </div>

                {/* Problem List */}
                <div className="w-full">
                  <ul className="flex flex-wrap list-none p-0 gap-5 md:gap-[5px_6px] flex-col items-start">
                    {problemList.map((item) => (
                      <li
                        key={item.id}
                        className="flex gap-[4px] items-start w-full"
                      >
                        <img
                          src={crossIcon}
                          width={19}
                          height={19}
                          className="flex-shrink-0 mt-1"
                          style={{ height: "15px", width: "auto" }}
                          loading="lazy"
                          alt="Problem indicator"
                        />
                        <div className="flex items-center w-full text-black text-[19px] md:text-[17px] font-semibold">
                          {item.text}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Final Text */}
                <div className="w-full mt-4">
                  <div className="text-black text-[20px] md:text-[17px] sm:text-[16px] leading-[1.3] md:leading-[1.4] font-bold md:py-[10px]">
                    <p>And the worst part? Most of them blamed themselves.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FounderSection;
