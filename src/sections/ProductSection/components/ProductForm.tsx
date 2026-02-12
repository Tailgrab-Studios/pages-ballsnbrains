import { useProduct } from "@/sections/ProductSection/context/ProductContext";
import { useState } from "react";

export const ProductForm = () => {
  const { selectedProduct } = useProduct();
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!selectedProduct.purchaseLink) {
        e.preventDefault();
        alert("Sorry, this product is currently unavailable.");
        return;
    }
    
    // Optional: Simulate loading state for better UX
    setIsLoading(true);
    
    // If we wanted to prevent navigation for a moment to show loading:
    // e.preventDefault();
    // setTimeout(() => {
    //    window.location.href = selectedProduct.purchaseLink;
    // }, 500);
  };

  return (
    <div className="text-[15px] box-border caret-transparent leading-[27px] mt-3 md:text-base md:leading-[28.8px]">
      <div className="text-[15px] box-border caret-transparent block leading-[27px] my-[15px] md:text-base md:leading-[28.8px] md:my-2.5">
        <div className="text-[15px] box-border caret-transparent leading-[27px] max-w-full w-full md:text-base md:leading-[28.8px]">
            <a
              href={selectedProduct.purchaseLink}
              onClick={handleClick}
              className={`relative text-zinc-100 text-base font-bold items-center bg-green-600 caret-transparent flex h-14 justify-center tracking-[1px] leading-5 max-w-full min-h-[35px] min-w-[122px] text-center uppercase w-full mb-2.5 px-[30px] py-0 rounded-[10px] md:text-xl md:leading-8 md:min-h-[47px] transition-all duration-300 hover:bg-green-700 no-underline cursor-pointer ${isLoading ? 'opacity-70 cursor-wait' : ''}`}
            >
              {isLoading ? (
                  <span className="animate-spin mr-2 h-5 w-5 border-2 border-zinc-100 border-t-transparent rounded-full block"></span>
              ) : (
                  <>
                    <span className="text-base box-border caret-transparent block leading-5 md:text-xl md:leading-8">
                        Add to cart
                    </span>
                    <div className="absolute text-base box-border caret-transparent hidden leading-5 w-[18px] z-[1] md:text-xl md:leading-8 ml-2">
                        <img
                        src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/icon-30.svg"
                        alt="Icon"
                        className="text-base box-border caret-transparent leading-5 md:text-xl md:leading-8"
                        />
                    </div>
                  </>
              )}
            </a>
        </div>
      </div>
    </div>
  );
};
