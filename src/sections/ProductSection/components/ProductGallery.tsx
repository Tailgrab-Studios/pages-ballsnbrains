import { GallerySlider } from "@/sections/ProductSection/components/GallerySlider";
import { ThumbnailSlider } from "@/sections/ProductSection/components/ThumbnailSlider";

export const ProductGallery = () => {
  return (
    <div className="text-[15px] box-border caret-transparent grow shrink-0 leading-[27px] max-w-full w-full md:text-base md:leading-[28.8px]">
      <div
        role="region"
        aria-label="Gallery Viewer"
        className="static text-[15px] box-border caret-transparent inline leading-[27px] z-auto top-auto md:sticky md:text-base md:block md:leading-[28.8px] md:z-[2] md:top-[30px]"
      >
        <div className="relative text-[15px] box-border caret-transparent block leading-[27px] ml-[-15px] mr-[-15px] md:text-base md:leading-[28.8px] md:mx-0">
          <GallerySlider />
          <div className="text-[15px] items-center box-border caret-transparent flex justify-center leading-[27px] md:text-base md:hidden md:leading-[28.8px]">
            <button
              type="button"
              name="previous"
              aria-label="Slide left"
              className="text-[13.3333px] items-center bg-white shadow-[rgba(0,0,0,0.08)_0px_1px_1px_0px,rgba(0,0,0,0.06)_0px_1px_5px_0px] caret-transparent hidden h-11 justify-center tracking-[normal] leading-[normal] text-center w-11 rounded-[50%] font-arial md:bg-transparent md:shadow-none md:flex md:rounded-none"
            >
              <img
                src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/icon-25.svg"
                alt="Icon"
                className="box-border caret-transparent inline h-3 md:block md:h-1.5"
              />
            </button>
            <div className="text-[10px] box-border caret-transparent hidden justify-center tracking-[0.7px] leading-[17px] min-w-11 md:text-xs md:flex md:leading-[20.4px]">
              <span className="text-[10px] box-border caret-transparent inline leading-[17px] md:text-xs md:block md:leading-[20.4px]">
                1
              </span>
              <span className="text-[10px] box-border caret-transparent inline leading-[17px] md:text-xs md:block md:leading-[20.4px]">
                {" "}
                /{" "}
              </span>
              <span className="text-[10px] box-border caret-transparent inline leading-[17px] md:text-xs md:block md:leading-[20.4px]">
                16
              </span>
            </div>
            <button
              type="button"
              name="next"
              aria-label="Slide right"
              className="text-[13.3333px] items-center bg-white shadow-[rgba(0,0,0,0.08)_0px_1px_1px_0px,rgba(0,0,0,0.06)_0px_1px_5px_0px] caret-transparent hidden h-11 justify-center tracking-[normal] leading-[normal] text-center w-11 rounded-[50%] font-arial md:bg-transparent md:shadow-none md:flex md:rounded-none"
            >
              <img
                src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/icon-25.svg"
                alt="Icon"
                className="box-border caret-transparent inline h-3 md:block md:h-1.5"
              />
            </button>
          </div>
        </div>
        <ThumbnailSlider />
      </div>
    </div>
  );
};
