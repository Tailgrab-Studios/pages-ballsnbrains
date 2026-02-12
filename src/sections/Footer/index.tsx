import { FooterContent } from "@/sections/Footer/components/FooterContent";
import { FooterBottom } from "@/sections/Footer/components/FooterBottom";

export const Footer = () => {
  return (
    <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
      <footer className="relative text-white/80 text-[15px] bg-slate-800 bg-[url('https://hugterra.com/cdn/shop/files/footer_bg.svg?v=1736415678')] bg-repeat-x bg-contain box-border caret-transparent leading-[27px] bg-bottom pt-9 pb-40 md:text-base md:leading-[28.8px] md:pb-[100px]">
        <div className="text-[15px] box-border caret-transparent leading-[27px] max-w-[1400px] mx-auto px-[15px] md:text-base md:leading-[28.8px] md:px-[50px]">
          <FooterContent />
          <div className="text-[15px] items-center box-border caret-transparent hidden justify-center leading-[27px] mt-[30px] md:text-base md:leading-[28.8px] md:mt-0"></div>
        </div>
        <FooterBottom />
      </footer>
    </div>
  );
};
