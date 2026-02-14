import balls_icon_17_svg from "@/assets/images/balls-assets/icon-17.svg";
import balls_icon_18_svg from "@/assets/images/balls-assets/icon-18.svg";
import balls_icon_22_svg from "@/assets/images/balls-assets/icon-22.svg";
export const HeaderIcons = () => {
  return (
    <div className="text-[15px] box-border caret-transparent flex col-end-[icons] col-start-[icons] row-end-[icons] row-start-[icons] justify-self-end leading-[27px] pr-0 md:text-base md:leading-[28.8px] md:pr-2">
      <div className="text-[15px] box-border caret-transparent flex flex-wrap justify-end leading-[27px] md:text-base md:leading-[28.8px]"></div>
      <div className="text-[15px] box-border caret-transparent hidden leading-[0px] min-h-0 min-w-0 md:text-base md:flex md:min-h-[auto] md:min-w-[auto]">
        <details className="text-[15px] box-border caret-transparent min-h-0 min-w-0 md:text-base md:min-h-[auto] md:min-w-[auto]">
          <summary
            aria-label="Search"
            role="button"
            className="relative text-neutral-900 text-sm box-border caret-transparent inline-block h-[26px] list-none underline underline-offset-[3px] w-11 md:h-11"
          >
            <span className="items-center box-border caret-transparent flex h-full justify-center underline-offset-[3px]">
              <img
                src={balls_icon_17_svg}
                alt="Icon"
                className="box-border caret-transparent flex h-5 w-5"
              />
              <img
                src={balls_icon_18_svg}
                alt="Icon"
                className="box-border caret-transparent hidden h-5 underline-offset-[3px] w-5"
              />
            </span>
          </summary>
        </details>
      </div>
      <a
        href="/cart"
        role="button"
        className="relative text-neutral-900 text-sm items-center box-border caret-transparent flex h-[26px] justify-center leading-[25.2px] underline underline-offset-[3px] w-11 -mr-3 md:h-11"
      >
        <img
          src={balls_icon_22_svg}
          alt="Icon"
          className="box-border caret-transparent h-11 w-11"
        />
      </a>
    </div>
  );
};
