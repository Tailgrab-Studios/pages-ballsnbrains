import { useProduct } from "@/sections/ProductSection/context/ProductContext";
import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import balls_icon_26_svg from "@/assets/images/balls-assets/icon-26.svg";
import balls_icon_27_svg from "@/assets/images/balls-assets/icon-27.svg";

export const ProductGallery = () => {
  const { selectedProduct } = useProduct();
  const [activeImage, setActiveImage] = useState(selectedProduct.mainImage);
  const scrollRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    setActiveImage(selectedProduct.mainImage);
  }, [selectedProduct.mainImage]);

  const allImages = [selectedProduct.mainImage, ...selectedProduct.kitImages];

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -100, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 100, behavior: "smooth" });
    }
  };

  return (
    <div className="text-[15px] box-border caret-transparent grow shrink-0 leading-[27px] max-w-full w-full md:text-base md:leading-[28.8px]">
      <div
        role="region"
        aria-label="Gallery Viewer"
        className="static text-[15px] box-border caret-transparent inline leading-[27px] z-auto top-auto md:sticky md:text-base md:block md:leading-[28.8px] md:z-[2] md:top-[30px]"
      >
        <div className="relative text-[15px] box-border caret-transparent block leading-[27px] ml-[-15px] mr-[-15px] md:text-base md:leading-[28.8px] md:mx-0">
          {/* Main Image */}
          <div className="relative w-full aspect-square md:aspect-[4/3] overflow-hidden rounded-[10px] mb-4">
             <img
                src={activeImage}
                alt={selectedProduct.name}
                className="w-full h-full object-contain transition-opacity duration-300 ease-in-out animate-in fade-in"
                key={activeImage} // Force re-render for animation
             />
          </div>
        </div>

        {/* Thumbnail Slider */}
        <div className="relative text-[15px] items-center box-border caret-transparent flex leading-[27px] ml-[-15px] mr-[-15px] md:text-base md:leading-[28.8px] md:mx-0">
          <button
            type="button"
            onClick={scrollLeft}
            aria-label="Slide left"
            className="text-[13.3333px] items-center bg-white shadow-[rgba(0,0,0,0.08)_0px_1px_1px_0px,rgba(0,0,0,0.06)_0px_1px_5px_0px] caret-transparent hidden h-10 justify-center tracking-[normal] leading-[normal] min-h-0 min-w-0 text-center w-[25px] rounded-[50%] font-arial md:shadow-none md:flex md:min-h-[auto] md:min-w-[auto] cursor-pointer"
          >
            <img
              src={balls_icon_26_svg}
              alt="Icon"
              className="text-neutral-900/80 box-border caret-transparent inline h-3 transform-none md:text-neutral-900/30 md:block md:h-2 md:rotate-90"
            />
          </button>
          
          <ul 
            ref={scrollRef}
            className="relative text-[15px] box-border caret-transparent gap-x-2.5 flex basis-[0%] grow grid-cols-none leading-[27px] gap-y-2.5 scroll-smooth overflow-auto p-[5px] scroll-pl-0 md:text-base md:leading-[28.8px] md:scroll-pl-[5px] no-scrollbar"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {allImages.map((img, index) => (
                <li 
                    key={index} 
                    className="relative text-[15px] box-border caret-transparent shrink-0 h-full leading-[27px] snap-start w-[60px] md:text-base md:h-auto md:leading-[28.8px] md:w-[calc(16.5%_-_8px)]"
                >
                  <button
                    aria-label={`Load image ${index + 1}`}
                    onClick={() => setActiveImage(img)}
                    className={cn(
                        "text-neutral-900 text-[13.3333px] bg-transparent caret-transparent block h-full tracking-[normal] leading-[normal] text-center w-[60px] border overflow-hidden p-0 rounded-[4%] border-solid font-arial md:w-full transition-all duration-200",
                        activeImage === img ? "border-neutral-900 shadow-[rgb(18,18,18)_0px_0px_0px_1px]" : "border-neutral-900/10 hover:border-neutral-900/50"
                    )}
                  >
                    <img
                      src={img}
                      alt={`Thumbnail ${index + 1}`}
                      className="aspect-square box-border caret-transparent h-full object-cover pointer-events-none w-full"
                    />
                  </button>
                </li>
            ))}
          </ul>
          
          <button
            type="button"
            onClick={scrollRight}
            aria-label="Slide right"
            className="text-[13.3333px] items-center bg-white shadow-[rgba(0,0,0,0.08)_0px_1px_1px_0px,rgba(0,0,0,0.06)_0px_1px_5px_0px] caret-transparent hidden h-10 justify-center tracking-[normal] leading-[normal] min-h-0 min-w-0 text-center w-[25px] rounded-[50%] font-arial md:shadow-none md:flex md:min-h-[auto] md:min-w-[auto] cursor-pointer"
          >
            <img
              src={balls_icon_27_svg}
              alt="Icon"
              className="box-border caret-transparent inline h-3 transform-none md:block md:h-2 md:-rotate-90"
            />
          </button>
        </div>
      </div>
    </div>
  );
};
