import guaranteeBadge from "@/assets/images/badges/365day-guarantee.webp";
import freeShippingBadge from "@/assets/images/badges/free-shipping.webp";
import noHassleBadge from "@/assets/images/badges/no-hassle.webp";
import thirdPartyBadge from "@/assets/images/badges/third-party.webp";

export const ImageGallery = () => {
  return (
    <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
      <div className="text-[15px] box-border caret-transparent leading-[27px] max-w-[1400px] mx-auto px-[15px] md:text-base md:leading-[28.8px] md:px-[50px]">
        <div className="text-[15px] bg-sky-100 box-border caret-transparent leading-[27px] w-full mt-2.5 mb-5 md:text-base md:leading-[28.8px] md:w-9/12 md:mt-[15px] md:mb-[30px]">
          <div className="text-[15px] box-border caret-transparent flex flex-wrap justify-between leading-[27px] md:text-base md:leading-[28.8px]">
            <div className="text-[15px] box-border caret-transparent leading-[27px] w-6/12 p-2.5 md:text-base md:leading-[28.8px] md:w-3/12">
              <img
                src={guaranteeBadge}
                alt="365 Day Guarantee"
                className="text-[15px] box-border caret-transparent leading-[27px] object-cover w-full md:text-base md:leading-[28.8px]"
              />
            </div>
            <div className="text-[15px] box-border caret-transparent leading-[27px] w-6/12 p-2.5 md:text-base md:leading-[28.8px] md:w-3/12">
              <img
                src={thirdPartyBadge}
                alt="Third-Party Tested"
                className="text-[15px] box-border caret-transparent leading-[27px] object-cover w-full md:text-base md:leading-[28.8px]"
              />
            </div>
            <div className="text-[15px] box-border caret-transparent leading-[27px] w-6/12 p-2.5 md:text-base md:leading-[28.8px] md:w-3/12">
              <img
                src={noHassleBadge}
                alt="No-Hassle Returns"
                className="text-[15px] box-border caret-transparent leading-[27px] object-cover w-full md:text-base md:leading-[28.8px]"
              />
            </div>
            <div className="text-[15px] box-border caret-transparent leading-[27px] w-6/12 p-2.5 md:text-base md:leading-[28.8px] md:w-3/12">
              <img
                src={freeShippingBadge}
                alt="Free Shipping"
                className="text-[15px] box-border caret-transparent leading-[27px] object-cover w-full md:text-base md:leading-[28.8px]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
