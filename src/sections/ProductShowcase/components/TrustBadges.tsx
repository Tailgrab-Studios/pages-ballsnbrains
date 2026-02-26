import guaranteeIcon from '@/assets/images/badges/365day-guarantee.webp';
import thirdPartyIcon from '@/assets/images/badges/third-party.webp';
import noHassleIcon from '@/assets/images/badges/no-hassle.webp';
import freeShippingIcon from '@/assets/images/badges/free-shipping.webp';

export const TrustBadges = () => {
  return (
    <div className="text-[15px] bg-yellow-100 box-border caret-transparent leading-[27px] p-5 md:text-base md:leading-[28.8px]">
      <div className="text-[15px] box-border caret-transparent gap-x-5 flex flex-wrap justify-center leading-[27px] gap-y-5 text-center md:text-base md:gap-x-20 md:leading-[28.8px] md:gap-y-20">
        <div className="text-[15px] box-border caret-transparent leading-[27px] w-[calc(50%_-_10px)] md:text-base md:leading-[28.8px] md:w-[calc(25%_-_60px)]">
          <img
            src={guaranteeIcon}
            className="text-[15px] box-border caret-transparent h-[110px] leading-[27px] max-h-full max-w-full object-contain w-[110px] md:text-base md:leading-[28.8px]"
          />
          <div className="text-base font-semibold box-border caret-transparent leading-[21px]">
            365 Day Money Back Guarantee
          </div>
        </div>
        <div className="text-[15px] box-border caret-transparent leading-[27px] w-[calc(50%_-_10px)] md:text-base md:leading-[28.8px] md:w-[calc(25%_-_60px)]">
          <img
            src={thirdPartyIcon}
            className="text-[15px] box-border caret-transparent h-[110px] leading-[27px] max-h-full max-w-full object-contain w-[110px] md:text-base md:leading-[28.8px]"
          />
          <div className="text-base font-semibold box-border caret-transparent leading-[21px]">
            Third-Party Tested for Purity
          </div>
        </div>
        <div className="text-[15px] box-border caret-transparent leading-[27px] w-[calc(50%_-_10px)] md:text-base md:leading-[28.8px] md:w-[calc(25%_-_60px)]">
          <img
            src={noHassleIcon}
            className="text-[15px] box-border caret-transparent h-[110px] leading-[27px] max-h-full max-w-full object-contain w-[110px] md:text-base md:leading-[28.8px]"
          />
          <div className="text-base font-semibold box-border caret-transparent leading-[21px]">
            No-Hassle Returns
          </div>
        </div>
        <div className="text-[15px] box-border caret-transparent leading-[27px] w-[calc(50%_-_10px)] md:text-base md:leading-[28.8px] md:w-[calc(25%_-_60px)]">
          <img
            src={freeShippingIcon}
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
  );
};
