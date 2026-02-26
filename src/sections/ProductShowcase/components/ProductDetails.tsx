// import { NoticeBox } from "@/sections/ProductShowcase/components/NoticeBox";
// import { OfferSection } from "@/sections/ProductShowcase/components/OfferSection";
import { TrustBadges } from "@/sections/ProductShowcase/components/TrustBadges";

export const ProductDetails = () => {
  return (
    <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
      <div className="text-[15px] bg-amber-100 box-border caret-transparent leading-[27px] p-5 md:text-base md:leading-[28.8px]">
        {/* <NoticeBox />
        <OfferSection /> */}
      </div>
      <TrustBadges />
    </div>
  );
};
