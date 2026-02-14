import balls_icon_5_svg from "@/assets/images/balls-assets/icon-5.svg";
export const MobileMenuButton = () => {
  return (
    <div className="text-[15px] box-border caret-transparent block justify-self-start leading-[27px] min-h-[auto] min-w-[auto] ml-0 md:text-base md:hidden md:leading-[28.8px] md:min-h-0 md:min-w-0 md:-ml-3">
      <details className="text-[15px] box-border caret-transparent flex leading-[27px] md:text-base md:leading-[28.8px]">
        <summary
          aria-label="Menu"
          role="button"
          className="text-neutral-900 text-sm box-border caret-transparent h-[26px] leading-[25.2px] list-none min-h-[auto] min-w-[auto] underline underline-offset-[3px] w-11 md:h-11 md:min-h-0 md:min-w-0"
        >
          <span className="items-center box-border caret-transparent flex h-full justify-center underline-offset-[3px]">
            <img
              src={balls_icon_5_svg}
              alt="Icon"
              className="absolute box-border caret-transparent h-5 w-5"
            />
          </span>
        </summary>
      </details>
    </div>
  );
};
