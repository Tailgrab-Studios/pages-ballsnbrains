import React from "react";
import maferImage from "../../assets/images/Mafer 3.webp";
import xImage from "../../assets/images/x.webp";

interface DietItem {
  id: string;
  text: string;
}

interface DietListItemProps {
  text: string;
}

const DietListItem: React.FC<DietListItemProps> = ({ text }) => (
  <div className="flex gap-1 items-start">
    <div className="min-w-[8px] h-[8px] rounded-full mt-2 bg-[#639d3d]"></div>
    <div className="flex items-center w-full">
      <span className="text-black text-[19px] font-semibold lg:text-[19px] md:text-[17px] sm:text-[16px]">
        {text}
      </span>
    </div>
  </div>
);

const BrazilianBodySection: React.FC = () => {
  const dietAttempts: DietItem[] = [
    { id: "low-carb", text: "Low Carb Diets" },
    { id: "plant-based", text: "Plant Based Cleanses" },
    { id: "green-juices", text: "Green Juices" },
    { id: "keto", text: "Keto" },
    { id: "paleo", text: "Paleo Protocols" },
    { id: "zumba", text: "Zumba & Every Fitness Trend Imaginable" },
  ];

  return (
    <div className="relative">
      {/* First Section - Brazilian Culture */}
      <div className="relative overflow-hidden bg-[#ffe5a5]">
        <div className="max-w-[1170px] mx-auto px-4 py-3 lg:py-10 relative z-10 rounded-[20px]">
          <div className="flex flex-col min-w-full">
            <div className="flex justify-between flex-col sm:flex-row-reverse">
              {/* Image Container */}
              <div className="sm:mr-[25px] max-sm:basis-0 flex justify-center self-center sm:basis-[34%] order-2 sm:order-1 w-full sm:w-auto">
                <div className="relative w-full sm:w-fit">
                  <div className="relative z-[2] w-full sm:max-w-[380px]">
                    <img
                      src={maferImage}
                      alt="Brazilian woman representing body confidence"
                      width={400}
                      height={440}
                      loading="lazy"
                      className="rounded-[15px] md:rounded-[15px] sm:rounded-[10px] mb-0 w-full sm:max-w-[380px]"
                      sizes="(max-width: 479px) 100vw, (max-width: 767px) 350px, (max-width: 1019px) 380px, 380px"
                    />
                  </div>
                </div>
              </div>

              {/* Text Content */}
              <div className="z-[2] flex flex-col items-center justify-center max-sm:basis-full basis-[66%] pb-5 order-1 sm:order-2">
                <div className="bg-cover bg-center inline-block relative w-full">
                  <p className="text-black text-base sm:text-[17px] md:text-[17px] lg:text-xl leading-[1.5] md:leading-[1.4] font-normal tracking-normal md:py-[10px] sm:py-0">
                    But back home in Brazil, it's different. Whether you're in
                    São Paulo or on the beaches of Rio, women carry themselves
                    with a confidence that's almost
                    <br />
                    second nature.
                    <br />
                    <br />
                    They're known worldwide for their natural "beach body" look
                    — slim but still full of life, toned yet feminine, and
                    always radiant with energy.
                    <br />
                    <br />
                    Here's the secret: they don't punish themselves with diets.
                    They don't obsess over every calorie.
                    <br />
                    <br />
                    They eat real food, full of natural prebiotics and fibers
                    that fuel their gut and hormones — the way women have for
                    generations.
                    <br />
                    <br />
                    That's the culture of Brazilian Body Confidence. And it made
                    me realize: it's not that American women aren't trying hard
                    enough. It's that the diet here is
                    <br />
                    working against them.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Second Section - Diet Attempts */}
      <div className="relative overflow-hidden bg-[#ffe5a5]">
        <div className="max-w-[1170px] mx-auto px-4 py-3 lg:py-10 relative z-10 rounded-[20px]">
          <div className="flex flex-col">
            <div className="flex justify-between flex-col sm:flex-row-reverse w-full">
              {/* Image Container */}
              <div className="sm:mr-[25px] max-sm:basis-0 flex sm:basis-[34%] justify-end lg:basis-[50%] order-2 sm:order-1 w-full sm:w-auto">
                <div className="relative w-full sm:w-fit">
                  <div className="relative z-[2] w-full sm:max-w-[380px]">
                    <img
                      src={xImage}
                      alt="Diet struggles representation"
                      width={400}
                      height={440}
                      loading="lazy"
                      className="rounded-[15px] md:rounded-[15px] sm:rounded-[12px] mb-0 w-full sm:max-w-[380px]"
                      sizes="(max-width: 479px) 100vw, (max-width: 767px) 350px, (max-width: 1019px) 380px, 380px"
                    />
                  </div>
                </div>
              </div>

              {/* Text Content */}
              <div className="z-[2] flex flex-col items-center justify-center max-sm:basis-full basis-[66%] lg:basis-[50%] pb-5 order-1 sm:order-2">
                {/* Title */}
                <div className="bg-cover bg-center inline-block relative w-full py-[10px]">
                  <h3 className="text-[22px] sm:text-[22px] md:text-[26px] lg:text-[33px] leading-[1.5] md:leading-[1.4] font-bold tracking-normal text-[#639d3d]">
                    I Tried Everything From:
                  </h3>
                </div>

                {/* Diet List */}
                <div className="w-full">
                  <div className="grid grid-cols-2 gap-5 lg:gap-6">
                    {dietAttempts.map((item) => (
                      <DietListItem key={item.id} text={item.text} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrazilianBodySection;
