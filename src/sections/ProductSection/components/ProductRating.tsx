import { Star } from "lucide-react";

export const ProductRating = () => {
  return (
    <div className="text-[15px] box-border caret-transparent flex leading-[27px] mb-[5px] md:text-base md:leading-[28.8px] justify-start">
      <a
        href="#review_app"
        className="text-[#C49A43] text-[15px] box-border caret-transparent flex items-center leading-[27px] md:text-base md:leading-[28.8px]"
      >
        <div className="flex text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
          <Star className="w-4 h-4 md:w-[18px] md:h-[18px] fill-[#FFC107] text-[#FFC107]" />
          <Star className="w-4 h-4 md:w-[18px] md:h-[18px] fill-[#FFC107] text-[#FFC107]" />
          <Star className="w-4 h-4 md:w-[18px] md:h-[18px] fill-[#FFC107] text-[#FFC107]" />
          <Star className="w-4 h-4 md:w-[18px] md:h-[18px] fill-[#FFC107] text-[#FFC107]" />
          <Star className="w-4 h-4 md:w-[18px] md:h-[18px] fill-[#FFC107] text-[#FFC107]" />
        </div>
        <div className="text-black text-xs md:text-sm box-border caret-transparent leading-[25.2px] ml-[7px]">
          Rated 4.8/5 (1,847 Reviews)
        </div>
      </a>
    </div>
  );
};
