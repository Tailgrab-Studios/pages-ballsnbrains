import React from "react";

const BrazilianStorySection: React.FC = () => {
  return (
    <div className="relative bg-[#ffe5a5] p-4">
      <div className="max-w-[1170px] mx-auto">
        {/* Container with responsive padding: 20px on desktop, 0px on tablet/mobile */}
        <div className="flex flex-col gap-5 px-5 py-5 max-lg:px-0 max-lg:py-0">
          {/* Empty heading container */}
          <div className="text-center supports-[not(inset:10px)]:mb-5"></div>

          {/* Text blocks container with responsive gaps */}
          <div className="flex flex-col justify-center gap-[30px] max-lg:gap-[10px]">
            {/* First text block - "And don't get me wrong..." */}
            <div className="text">
              <div className="bg-cover bg-center inline-block relative w-full text-black text-[19px] leading-[1] font-normal tracking-[0px] max-lg:text-[17px] max-lg:leading-[1.4] max-lg:py-[10px] max-md:text-[16px] max-md:py-0">
                <p className="text-black tracking-[0px]">
                  And don't get me wrong…
                </p>
              </div>
            </div>

            {/* Second text block - Main content */}
            <div className="text">
              <div className="bg-cover bg-center inline-block relative w-full text-black text-[19px] leading-[1.5] font-normal tracking-[0px] max-lg:text-[17px] max-lg:leading-[1.4] max-lg:py-[10px] max-md:text-[16px] max-md:py-0">
                <div className="text-black">
                  <p className="tracking-[0px]">
                    Some of those things are good and I recommend them! But they
                    aren't the game changer you're looking for.
                  </p>

                  <br />
                  <p className="tracking-[0px]">
                    The real difference is in how we — as Brazilian women — take
                    care of our gut microbiome every single morning.
                  </p>
                  <br />
                  <p className="tracking-[0px]">
                    In Brazil, we grow up eating superfoods that are naturally
                    full of special fibers and prebiotics that keep our GLP-1
                    hormone production working perfectly.
                  </p>
                  <br />
                  <p className="tracking-[0px]">
                    But in the U.S., most people rarely eat good fibers anymore
                    — or even real fiber at all. Processed foods have stripped
                    them away…
                  </p>
                  <br />
                  <p className="tracking-[0px]">
                    That's why it feels like nothing ever sticks. The diets
                    fail, the cravings roar back, and the weight always creeps
                    up again.
                  </p>
                  <br />
                  <p className="tracking-[0px]">
                    That's when I realized my mission: to bring back the very
                    same Brazilian superfoods and gut-nourishing fibers that
                    keep our GLP-1 switch alive — and share them with millions
                    of women across America.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrazilianStorySection;
