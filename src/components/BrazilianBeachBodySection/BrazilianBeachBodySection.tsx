import React from 'react';
import bikiniImage from "../../assets/images/Mafer 3.webp";
import processedFoodsImage from "../../assets/images/problem-lady1.webp";
import bottleWithIconsImage from "../../assets/images/bottle/bottle-with-icons.png";

const BrazilianBeachBodySection: React.FC = () => {
  return (
    <div className="relative">
      {/* Wave Effect */}
      <div className="absolute left-0 w-full leading-[0] z-[1] scale-y-[-1] bg-[#ffe5a5]">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 85.51">
          <path
            d="M1600,91.38c-1.86.07-3.72.2-5.59.2q-793.58,0-1587.15,0c-2.11,0-4.26.35-6.79-.67C-.29,86.54,0,82,.28,77.71,2,75.9,4,76,5.75,75.71q52.16-9,104.68-15.62c24.57-3.12,49.17-6,73.81-8.4,19.87-1.95,39.79-3.39,59.69-5.1,30.25-2.62,60.58-4,90.91-5.3,34-1.45,68-1.17,101.94-1,24.92.14,49.84.42,74.75,1,25.43.56,50.86,1.43,76.29,2.36,25,.91,50,2,75,3.15q41.7,1.89,83.4,4,40.31,2,80.6,4c23,1.1,46,2.05,69,3.21,20.22,1,40.45,1.68,60.68,2.42,28.89,1.06,57.79,1.74,86.68,2.5,17.73.47,35.45.14,53.16.7,16.79.54,33.58.76,50.37.45,29.56-.56,59.13-1.18,88.64-3.17,36.4-2.45,72.72-5.71,109-10A2220.22,2220.22,0,0,0,1595.67,6.69a9.66,9.66,0,0,1,4.33-.46Z"
            transform="translate(0 -6.12)"
            fill="#ffffff"
          />
        </svg>
      </div>

      {/* Main Section */}
      <div className="relative overflow-hidden bg-[#ffe5a5] pb-5 pt-[100px] lg:pb-10 lg:pt-[30px]">
        <div className="max-w-[1170px] mx-auto px-[100px] lg:px-4 relative z-[1] rounded-[20px]">
          <div className="flex flex-col">
            {/* Title Section */}
            <div className="text-center mb-5">
              <div className="pb-[50px] pt-[10px] lg:pb-[10px] lg:pt-[10px]">
                <h1 className="text-[52px] lg:text-[34px] md:text-[27px] font-extrabold leading-[1.4] lg:leading-[1.3] text-black">
                  The Secret Behind the{' '}
                  <strong className="text-[#639d3d]">Brazilian Beach Body</strong>
                </h1>
              </div>
            </div>

            {/* Content Container */}
            <div className="flex justify-between flex-col sm:flex-row-reverse">
              {/* Desktop Image */}
              <div className="mr-[25px] max-sm:basis-0 flex justify-center self-center basis-1/2 lg:basis-[36%] hidden md:block">
                <div className="relative w-fit">
                  <div className="relative z-[2]">
                    <img
                        src={bikiniImage}
                        alt="Brazilian woman in bikini"
                        loading="lazy"
                        className="rounded-[15px] shadow-[0_0_8px_2px_rgba(0,0,0,0.1)] border-[5px] border-[#639d3d] w-[400px] min-h-[346px] object-contain lg:w-[259px] lg:min-h-[224px] lg:object-cover"
                        width={400}
                        height={346}
                      />
                  </div>
                </div>
              </div>

              {/* Text Content */}
              <div className="z-[2] flex flex-col items-center justify-center max-sm:basis-full basis-1/2 lg:basis-[64%] pb-5 lg:pb-0 gap-[10px] lg:gap-[10px]">
                <div className="w-full">
                  <p className="text-black text-[19px] lg:text-[17px] leading-[1.5] lg:leading-[1.4] font-normal py-[10px]">
                    When you walk along the beaches of Brazil, you can't help but notice it: the women there just radiate confidence. They look incredible and they're in complete harmony with their bodies.
                    <br /><br />
                    It's not because they're starving themselves.
                    <br /><br />
                    It's not because they're obsessing over every calorie.
                    <br /><br />
                    And it's definitely not because they're chasing the latest fad diet.
                    <br /><br />
                    For generations, Brazilian women have naturally eaten foods packed with the special fibers that turn on their body's own GLP-1 production.
                  </p>
                </div>

                {/* Mobile Image */}
                <div className="block lg:hidden">
                  <div className="relative w-fit">
                    <div className="relative z-[2]">
                      <img
                          src={bikiniImage}
                          alt="Brazilian woman in bikini"
                          loading="lazy"
                          className="rounded-[15px] shadow-[0_0_8px_2px_rgba(0,0,0,0.1)] border-[5px] border-[#639d3d] w-[300px] min-h-[260px] object-cover mb-0"
                          width={300}
                          height={260}
                        />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Second Container */}
      <div className="relative overflow-hidden bg-[#ffe5a5] pb-5 pt-5">
        <div className="max-w-[1170px] mx-auto px-[100px] lg:px-4 relative z-[1] rounded-[20px]">
          <div className="flex justify-between flex-col sm:flex-row">
            {/* Image */}
            <div className="basis-1/2 lg:basis-[36%] flex justify-center self-center">
              <div className="relative w-fit">
                <div className="relative z-[2]">
                  <img
                      src={processedFoodsImage}
                      alt="Processed foods"
                      loading="lazy"
                      className="rounded-[15px] shadow-[0_0_8px_2px_rgba(0,0,0,0.1)] border-[5px] border-[#639d3d] w-[400px] min-h-[346px] object-contain lg:w-[259px] lg:min-h-[224px] lg:object-cover"
                      width={400}
                      height={346}
                    />
                </div>
              </div>
            </div>

            {/* Text Content */}
            <div className="basis-1/2 lg:basis-[64%] flex flex-col justify-center pb-5 lg:pb-0 gap-[10px]">
              <div className="w-full">
                <h2 className="text-black text-[28px] lg:text-[24px] leading-[1.3] font-bold mb-4">
                  Over the last 50 years, processed food companies have systematically stripped these essential fibers from your diet… and replaced them with refined ingredients that do the exact opposite:
                </h2>
                <ul className="list-none space-y-3 mt-4 mb-6">
                  <li className="flex items-start gap-3">
                    <span className="w-3 h-3 bg-[#639d3d] rounded-full mt-2 flex-shrink-0"></span>
                    <span className="text-black text-[19px] lg:text-[17px] font-normal leading-[1.5]">They spike your blood sugar…</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-3 h-3 bg-[#639d3d] rounded-full mt-2 flex-shrink-0"></span>
                    <span className="text-black text-[19px] lg:text-[17px] font-normal leading-[1.5]">They make your energy crash…</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-3 h-3 bg-[#639d3d] rounded-full mt-2 flex-shrink-0"></span>
                    <span className="text-black text-[19px] lg:text-[17px] font-normal leading-[1.5]">And they leave you feeling hungrier than before…</span>
                  </li>
                </ul>
                <p className="text-black text-[19px] lg:text-[17px] leading-[1.5] font-normal">
                  The diet industry has built a $72 billion empire by keeping their customers hungry, frustrated, and coming back for more.
                  <br /><br />
                  Because the hungrier you are, the more profitable you become.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Third Container */}
      <div className="relative overflow-hidden bg-[#ffe5a5] pb-5 pt-5">
        <div className="max-w-[1170px] mx-auto px-[100px] lg:px-4 relative z-[1] rounded-[20px]">
          <div className="flex justify-between flex-col sm:flex-row-reverse">
            {/* Image */}
            <div className="basis-1/2 lg:basis-[36%] flex justify-center self-center">
              <div className="relative w-fit">
                <div className="relative z-[2]">
                  <img
                      src={bottleWithIconsImage}
                      alt="Diet industry products"
                      loading="lazy"
                      className="rounded-[15px] shadow-[0_0_8px_2px_rgba(0,0,0,0.1)] border-[5px] border-[#639d3d] w-[400px] min-h-[346px] object-contain lg:w-[259px] lg:min-h-[224px] lg:object-cover"
                      width={400}
                      height={346}
                    />
                </div>
              </div>
            </div>

            {/* Text Content */}
            <div className="basis-1/2 lg:basis-[64%] flex flex-col justify-center pb-5 lg:pb-0 gap-[10px]">
              <div className="w-full">
                <h2 className="text-black text-[28px] lg:text-[24px] leading-[1.3] font-bold mb-4">
                  At Hello Ipanema, we believe that Brazilian beach bodies aren't genetic.
                </h2>
                <p className="text-black text-[19px] lg:text-[17px] leading-[1.5] font-normal py-[10px]">
                  They're the result of feeding your gut the exact fibers it needs to restore your natural GLP-1 signals.
                  <br /><br />
                  When your GLP-1 is working properly, you experience:
                  <br /><br />
                  A calmer appetite that doesn't demand constant attention…
                  <br /><br />
                  Natural energy that carries you through the day…
                  <br /><br />
                  And a body that feels balanced, confident, and completely your own.
                  <br /><br />
                  We don't sell quick fixes or short-term tricks.
                  <br /><br />
                  We're here to help you unlock the natural path to that Brazilian beach body — and it all starts with restoring everything your body really needs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Button Section */}
      <div className="relative overflow-hidden bg-[#ffe5a5] pb-10 pt-5">
        <div className="max-w-[1170px] mx-auto px-[100px] lg:px-4 relative z-[1]">
          <div className="text-center">
            <div className="inline-block">
              <a 
                href="#join_pkg" 
                className="inline-block bg-[#00ad21] hover:bg-[#009a1e] text-white font-bold text-[24px] lg:text-[20px] px-8 py-4 rounded-[8px] shadow-[0_4px_8px_rgba(0,0,0,0.2)] hover:shadow-[0_6px_12px_rgba(0,0,0,0.3)] transition-all duration-300 transform hover:scale-105 border-2 border-[#00ad21] hover:border-[#009a1e] uppercase tracking-wide"
              >
                UNLOCK YOUR NATURAL GLP-1 BOOST
              </a>
            </div>
            <div className="mt-4 flex items-center justify-center gap-2">
              <svg className="w-5 h-5 text-[#00ad21]" fill="currentColor" viewBox="0 0 20 20">
                 <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
               </svg>
              <span className="text-black text-[16px] lg:text-[14px] font-medium">
                365 or 60-Day Money Back Guarantee
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrazilianBeachBodySection;