import Logo from "@/assets/images/logo-balls.svg";
import { FooterLinks } from "@/sections/Footer/components/FooterLinks";

export const FooterContent = () => {
  return (
    <div className="text-[15px] box-border caret-transparent leading-[27px] max-w-[1400px] mx-auto px-[15px] md:text-base md:leading-[28.8px] md:px-[50px]">
      <div className="text-[15px] items-center box-border caret-transparent gap-x-2.5 flex flex-col justify-center leading-[27px] gap-y-2.5 text-center md:text-base md:leading-[28.8px]">
        <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
          <img src={Logo} alt="Balls & Brains" className="h-auto max-w-40 w-full" />
        </div>

        <FooterLinks />

        <div className="text-zinc-400 text-sm items-center box-border caret-transparent flex flex-wrap justify-center leading-[25.2px] mt-2.5 md:flex-nowrap md:justify-normal">
          <p className="box-border caret-transparent">
            © 2026 Balls &amp; Brains™ All Rights Reserved
          </p>
        </div>
      </div>
    </div>
  );
};
