import { FooterContent } from "@/sections/Footer/components/FooterContent";

export const Footer = () => {
  return (
    <div className="text-[15px] box-border caret-transparent leading-[27px] font-montserrat md:text-base md:leading-[28.8px]">
      <div className="text-[15px] bg-neutral-600 box-border caret-transparent leading-[27px] mb-[95px] py-[30px] md:text-base md:leading-[28.8px] md:mb-[63px]">
        <FooterContent />
      </div>
    </div>
  );
};
