import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import poteImage from "@/assets/images/bottle/1bundle.webp?fit=inside&format=webp&quality=50&withoutEnlargement&imagetools";

export const HighlightSection = () => {
  return (
    <section className="w-full bg-white py-6 md:py-10">
      <div className="max-w-6xl mx-auto">
        <Card className="rounded-xl overflow-hidden border-2 border-dashed border-[#C49A43] bg-[#C49A43]/5 animate-fade-in [--animation-delay:0ms]">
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
                <div className="animate-fade-in [--animation-delay:200ms]">
                  <p className="font-bold text-[#C49A43] text-sm md:text-base tracking-[0] leading-[19.2px] mb-2">
                    Special BLACK FRIDAY Offer With Your First Order
                  </p>
                </div>

                <div className="animate-fade-in [--animation-delay:800ms] text-center">
                  <h2 className="text-xl md:text-2xl lg:text-3xl tracking-[0] leading-tight mb-4">
                    <span className="font-bold text-[#C49A43]"></span>
                    <span className="font-black text-[#C49A43]">
                      UP TO 34% OFF
                    </span>
                  </h2>
                </div>

                <div className="animate-fade-in [--animation-delay:1000ms] text-center">
                  <p className="font-normal text-[#C49A43] text-sm md:text-base tracking-[0] leading-[19.2px] mb-6">
                    <strong>⚠️ WARNING:</strong> This offer is for a limited
                    time. Premium ingredient supply is critically low.
                  </p>
                </div>

                <div className="animate-fade-in [--animation-delay:1200ms] w-full">
                  <a href="#buy">
                    <Button className="w-full hover:cursor-pointer bg-[#C49A43] hover:bg-[#b8862e] rounded-[46px] border-2 border-solid border-[#C49A43] px-8 py-6 transition-colors">
                      <span className="font-bold text-white text-sm md:text-base text-center tracking-[0] whitespace-nowrap">
                        YES! Subscribe NOW and Get UP TO 34% OFF
                      </span>
                    </Button>
                  </a>
                </div>

                <div className="animate-fade-in [--animation-delay:1400ms] text-center w-full">
                  <p className="font-normal text-[#C49A43] text-sm md:text-base tracking-[0] leading-[19.2px] mt-4">
                    <span className="font-bold text-[#C49A43] text-sm md:text-base tracking-[0] leading-[19.2px]">
                      ⚠️ Risk of Sellout:{" "}
                    </span>
                    <span className="font-normal text-[#C49A43] text-sm md:text-base tracking-[0] leading-[19.2px]">
                      EXTREMELY HIGH | FREE SHIPPING (with Subscription)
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
