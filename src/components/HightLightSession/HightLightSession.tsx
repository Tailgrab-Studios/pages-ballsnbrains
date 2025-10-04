import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import poteImage from "@/assets/images/bottle/1-unidade.webp";

export const HighlightSection = () => {
  return (
    <section className="w-full bg-white py-6 md:py-10">
      <div className="max-w-6xl mx-auto">
        <Card className="rounded-xl overflow-hidden border-2 border-dashed border-[#125642] animate-fade-in [--animation-delay:0ms]">
          <CardContent className="relative p-4 md:p-6 lg:p-8">
            <div className="flex flex-col md:grid md:grid-cols-2 gap-6 md:gap-8 items-center">
              {/* Product Image */}
              <div className="w-full flex justify-center animate-fade-in [--animation-delay:200ms]">
                <div
                  className="w-full max-w-[280px] md:max-w-[320px] h-[280px] md:h-[320px] bg-contain bg-center bg-no-repeat"
                  style={{ backgroundImage: `url(${poteImage})` }}
                />
              </div>

              {/* Content */}
              <div className="w-full flex flex-col items-center text-center animate-fade-in [--animation-delay:400ms]">
                <div className="animate-fade-in [--animation-delay:600ms]">
                  <p className="font-bold text-[#125642] text-sm md:text-base tracking-[0] leading-[19.2px] mb-2">
                    FREE GIFTS WITH YOUR SUBSCRIPTION
                  </p>
                </div>

                <div className="animate-fade-in [--animation-delay:800ms] text-center">
                  <h2 className="text-xl md:text-2xl lg:text-3xl tracking-[0] leading-tight mb-4">
                    <span className="font-bold text-[#125642]">
                      SPECIAL OFFER
                      <br />
                    </span>
                    <span className="font-black text-[#639D3D]">
                      UP TO 30% OFF + FREE SHIPPING
                    </span>
                  </h2>
                </div>

                <div className="animate-fade-in [--animation-delay:1000ms] text-center">
                  <p className="font-normal text-[#125642] text-sm md:text-base tracking-[0] leading-[19.2px] mb-6">
                    This limited-time deal is in high demand and stock keeps
                    selling out.
                  </p>
                </div>

                <div className="animate-fade-in [--animation-delay:1200ms] w-full">
                  <a href="#buy">
                    <Button className="w-full hover:cursor-pointer bg-[#21a600] hover:bg-[#1e9500] rounded-[46px] border-2 border-solid border-[#037c2b] px-8 py-6 transition-colors">
                      <span className="font-bold text-white text-sm md:text-base text-center tracking-[0] whitespace-nowrap">
                        Yes! Subscribe NOW And Get 30% Off
                      </span>
                    </Button>
                  </a>
                </div>

                <div className="animate-fade-in [--animation-delay:1400ms] text-center w-full">
                  <p className="font-normal text-[#125642] text-sm md:text-base tracking-[0] leading-[19.2px] mt-4">
                    <span className="font-normal text-[#125642] text-sm md:text-base tracking-[0] leading-[19.2px]">
                      Sell Out Risk:{" "}
                    </span>
                    <span className="font-bold">HIGH | FREE </span>
                    <span className="font-normal text-[#125642] text-sm md:text-base tracking-[0] leading-[19.2px]">
                      Shipping
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
