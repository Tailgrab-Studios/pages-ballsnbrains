import { MobileMenuButton } from "@/sections/Header/components/MobileMenuButton";
import { Logo } from "@/components/Logo";
import { DesktopNavigation } from "@/sections/Header/components/DesktopNavigation";
import { HeaderIcons } from "@/sections/Header/components/HeaderIcons";

export const Header = () => {
  return (
    <div className="sticky text-[15px] box-border caret-transparent leading-[27px] z-[3] md:text-base md:leading-[28.8px]">
      <img
        src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/icon-4.svg"
        alt="Icon"
        className="text-[15px] box-border caret-transparent hidden leading-[27px] md:text-base md:leading-[28.8px]"
      />
      <div className="relative text-[15px] bg-fixed bg-white border-b-neutral-900/10 border-l-neutral-900/80 border-r-neutral-900/80 border-t-neutral-900/80 box-border caret-transparent block leading-[27px] border-b md:text-base md:leading-[28.8px]">
        <header className="text-[15px] items-center box-border caret-transparent gap-x-[normal] grid [grid-template-areas:'left-icons_heading_icons'] grid-cols-[1fr_2fr_1fr] leading-[27px] max-w-[1400px] mx-auto pl-0 pr-[15px] py-2.5 md:text-base md:gap-x-5 md:[grid-template-areas:'heading_navigation_icons'] md:grid-cols-[auto_1fr_auto] md:leading-[28.8px] md:px-[50px] md:py-5">
          <MobileMenuButton />
          <Logo />
          <DesktopNavigation />
          <HeaderIcons />
        </header>
      </div>
    </div>
  );
};
