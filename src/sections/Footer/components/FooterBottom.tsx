import { PaymentIcons } from "@/sections/Footer/components/PaymentIcons";
import { FooterLinks } from "@/sections/Footer/components/FooterLinks";

export const FooterBottom = () => {
  return (
    <div className="text-[15px] box-border caret-transparent flex-wrap leading-[27px] gap-y-[15px] mt-5 pt-0 md:text-base md:flex-nowrap md:leading-[28.8px] md:gap-y-[normal] md:mt-0 md:pt-[30px]">
      <div className="text-[15px] items-center border-t-zinc-500 box-border caret-transparent flex flex-col flex-wrap justify-center leading-[27px] max-w-[1400px] gap-y-[15px] w-full mx-auto pt-[30px] px-[15px] border-b-white/80 border-x-white/80 border-t md:text-base md:flex-nowrap md:justify-normal md:leading-[28.8px] md:gap-y-[normal] md:px-[50px]">
        <div className="relative text-[15px] content-center items-end box-border caret-transparent hidden flex-wrap justify-center leading-[27px] w-full z-0 pt-2.5 pb-0 px-2.5 md:text-base md:justify-start md:leading-[28.8px] md:px-0 md:py-1"></div>
        <div className="text-[15px] items-center box-border caret-transparent flex flex-col justify-center leading-[27px] w-full px-5 md:text-base md:leading-[28.8px] md:px-0">
          <PaymentIcons />
          <FooterLinks />
        </div>
      </div>
    </div>
  );
};
