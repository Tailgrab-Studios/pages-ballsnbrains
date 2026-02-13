import productImage from "@/assets/images/bottle/1pouch-balls.png?fit=inside&format=webp&quality=50&withoutEnlargement&imagetools";
import guaranteeBadge from "@/assets/images/badges/365day-guarantee.webp?fit=inside&format=webp&quality=50&withoutEnlargement&imagetools";
import freeShippingBadge from "@/assets/images/badges/free-shipping.webp?fit=inside&format=webp&quality=50&withoutEnlargement&imagetools";
import noHassleBadge from "@/assets/images/badges/no-hassle.webp?fit=inside&format=webp&quality=50&withoutEnlargement&imagetools";
import thirdPartyBadge from "@/assets/images/badges/third-party.webp?fit=inside&format=webp&quality=50&withoutEnlargement&imagetools";
import { useCountdown } from "@/hooks/useCountdown";
import loopGif from "@/assets/gif-loop.gif";

export const ProductImage = () => {
  const countdown = useCountdown();
  return (
    <div className="text-black text-[15px] box-border caret-transparent flex flex-col leading-[27px] w-full md:text-base md:leading-[28.8px] md:w-9/12">
      <img
        src={loopGif}
        className="text-[15px] box-border caret-transparent leading-[27px] w-full md:text-base md:leading-[28.8px]"
      />

      <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
        <div className="text-[15px] bg-amber-100 box-border caret-transparent leading-[27px] p-5 md:text-base md:leading-[28.8px]">
          <div className="text-[21px] font-bold box-border caret-transparent leading-[31.5px] mb-[30px]">
            <p className="box-border caret-transparent">
              <strong className="text-red-600 box-border caret-transparent">
                NOTICE:{" "}
              </strong>
              As of February 10, 2026 - The demand for Balls & Brains has
              increased dramatically due to word-of-mouth from men who've
              transformed their testosterone levels, and our current batch
              inventory is running low.
            </p>
          </div>

          <div className="text-[15px] box-border caret-transparent flex flex-col justify-between leading-[27px] md:text-base md:flex-row md:leading-[28.8px]">
            <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
              <div className="text-[21px] font-bold box-border caret-transparent leading-[37.8px]">
                <p className="box-border caret-transparent">
                  Lock in your subscription while you can to{" "}
                  <strong className="text-red-600 box-border caret-transparent">
                    Get 43% OFF + FREE SHIPPING
                  </strong>
                  <br className="box-border caret-transparent" />
                  <br className="box-border caret-transparent" />
                  <strong className="text-red-600 box-border caret-transparent">
                    NOTE:{" "}
                  </strong>
                  This deal is NOT available on Amazon.
                </p>
              </div>

              <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                <h2 className="text-red-600 text-xl font-bold box-border caret-transparent leading-[26px] my-[16.6px] md:text-2xl md:leading-[31.2px] md:my-[19.92px]">
                  Limited Time Offer Ends In
                </h2>
                <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                  {countdown}
                </div>
                <p className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                  Hurry! Discount ends soon.
                </p>
              </div>
            </div>

            <div className="text-[15px] box-border caret-transparent leading-[27px] text-center my-5 md:text-base md:leading-[28.8px]">
              <img
                src={productImage}
                alt="Promo"
                className="text-[15px] box-border caret-transparent leading-[27px] max-w-full w-full md:text-base md:leading-[28.8px]"
              />
            </div>
          </div>
        </div>

        <div className="text-[15px] bg-yellow-100 box-border caret-transparent leading-[27px] p-5 md:text-base md:leading-[28.8px]">
          <div className="text-[15px] box-border caret-transparent gap-x-5 flex flex-wrap justify-center leading-[27px] gap-y-5 text-center md:text-base md:gap-x-20 md:leading-[28.8px] md:gap-y-20">
            <div className="text-[15px] box-border caret-transparent leading-[27px] w-[calc(50%_-_10px)] md:text-base md:leading-[28.8px] md:w-[calc(25%_-_60px)] flex flex-col items-center">
              <img
                src={guaranteeBadge}
                className="text-[15px] box-border caret-transparent h-[110px] leading-[27px] max-h-full max-w-full object-contain w-[110px] md:text-base md:leading-[28.8px]"
              />
              <div className="text-base font-semibold box-border caret-transparent leading-[21px]">
                365 Day Money Back Guarantee
              </div>
            </div>

            <div className="text-[15px] box-border caret-transparent leading-[27px] w-[calc(50%_-_10px)] md:text-base md:leading-[28.8px] md:w-[calc(25%_-_60px)] flex flex-col items-center">
              <img
                src={thirdPartyBadge}
                className="text-[15px] box-border caret-transparent h-[110px] leading-[27px] max-h-full max-w-full object-contain w-[110px] md:text-base md:leading-[28.8px]"
              />
              <div className="text-base font-semibold box-border caret-transparent leading-[21px]">
                Third-Party Tested for Purity
              </div>
            </div>

            <div className="text-[15px] box-border caret-transparent leading-[27px] w-[calc(50%_-_10px)] md:text-base md:leading-[28.8px] md:w-[calc(25%_-_60px)] flex flex-col items-center">
              <img
                src={noHassleBadge}
                className="text-[15px] box-border caret-transparent h-[110px] leading-[27px] max-h-full max-w-full object-contain w-[110px] md:text-base md:leading-[28.8px]"
              />
              <div className="text-base font-semibold box-border caret-transparent leading-[21px]">
                No-Hassle Returns
              </div>
            </div>

            <div className="text-[15px] box-border caret-transparent leading-[27px] w-[calc(50%_-_10px)] md:text-base md:leading-[28.8px] md:w-[calc(25%_-_60px)] flex flex-col items-center">
              <img
                src={freeShippingBadge}
                className="text-[15px] box-border caret-transparent h-[110px] leading-[27px] max-h-full max-w-full object-contain w-[110px] md:text-base md:leading-[28.8px]"
              />
              <div className="text-base font-semibold box-border caret-transparent leading-[21px]">
                Free Shipping on Subscription
              </div>
            </div>
          </div>

          <div className="text-[15px] box-border caret-transparent leading-[27px] text-center mt-5 md:text-base md:leading-[28.8px]">
            <a
              href="https://lp.ballsnbrains.com/preclick"
              className="text-white text-[26px] font-bold bg-green-600 shadow-[rgba(37,42,50,0.32)_0px_1px_4px_1px] box-border caret-transparent inline-block leading-[33.8px] w-full mt-[15px] mb-2.5 px-[25px] py-[15px] rounded-bl rounded-br rounded-tl rounded-tr"
            >
              GET 43% OFF BALLS &amp; BRAINS NOW
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
