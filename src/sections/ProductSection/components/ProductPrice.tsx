import { useProduct } from "@/sections/ProductSection/context/ProductContext";
import { useEffect, useState } from "react";
import { calculateDiscount } from "@/sections/ProductSection/utils/productUtils";

export const ProductPrice = () => {
  const { selectedProduct, purchaseType } = useProduct();
  const [displayedPrice, setDisplayedPrice] = useState(selectedProduct.price);
  
  useEffect(() => {
    // Simple counter animation
    const duration = 500;
    const steps = 20;
    const stepTime = duration / steps;
    const start = displayedPrice;
    const end = selectedProduct.price;
    const change = end - start;
    
    if (change === 0) return;
    
    let currentStep = 0;
    
    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      setDisplayedPrice(start + change * progress);
      
      if (currentStep >= steps) {
        clearInterval(timer);
        setDisplayedPrice(end);
      }
    }, stepTime);
    
    return () => clearInterval(timer);
  }, [selectedProduct.price]);

  const discount = selectedProduct.originalPrice 
    ? calculateDiscount(selectedProduct.originalPrice, selectedProduct.price) 
    : 0;

  const unitPrice = selectedProduct.price / selectedProduct.quantity;

  return (
    <div
      role="status"
      className="text-[15px] box-border caret-transparent leading-[27px] mt-3 md:text-base md:leading-[28.8px] flex justify-start"
    >
      <div className="text-neutral-900 text-base items-center box-border caret-transparent gap-x-[5px] flex flex-wrap tracking-[1.3px] leading-6 gap-y-[5px] justify-start md:text-lg md:gap-x-2.5 md:flex-nowrap md:justify-normal md:leading-[27px] md:gap-y-2.5">
        <div className="text-base box-border caret-transparent leading-[26px] align-top md:text-lg">
          <div className="text-base box-border caret-transparent md:text-lg">
            {selectedProduct.originalPrice && (
              <div className="text-base box-border caret-transparent hidden md:text-lg">
                <span className="text-neutral-500 text-xl box-border caret-transparent inline-block tracking-[0.5px] leading-[18px] opacity-50 md:leading-[26px]">
                  <span className="text-base font-medium box-border caret-transparent leading-[17px] line-through md:text-xl md:font-normal md:leading-[26px]">
                    ${selectedProduct.originalPrice.toFixed(2)}
                  </span>
                </span>
              </div>
            )}
            <div className="text-base items-center box-border caret-transparent gap-x-[7px] flex flex-wrap gap-y-[7px] md:text-lg md:gap-x-2.5 md:gap-y-2.5">
              {selectedProduct.originalPrice && (
                <span className="text-base box-border caret-transparent block leading-4 md:text-lg">
                  <s className="text-neutral-500 text-xl box-border caret-transparent inline-block tracking-[0.5px] leading-[18px] opacity-50 md:leading-4">
                    <span className="text-base font-medium box-border caret-transparent leading-[17px] line-through md:text-xl md:font-normal md:leading-4">
                      ${selectedProduct.originalPrice.toFixed(2)}
                    </span>
                  </s>
                </span>
              )}
              <span className="text-green-700 text-lg font-bold box-border caret-transparent block tracking-[1px] leading-[18px] -order-1 md:text-2xl md:leading-4">
                <span className="text-xl box-border caret-transparent leading-[18px] md:text-2xl md:leading-4">
                  {selectedProduct.quantity > 1 ? (
                    <>
                      From ${unitPrice.toFixed(2)} / Pouch
                    </>
                  ) : (
                    <>
                      From ${Math.round(displayedPrice).toFixed(0)} {purchaseType === 'subscription' ? '/ month' : ''}
                    </>
                  )}
                </span>
              </span>
            </div>
          </div>
          <small className="text-neutral-900/70 text-[11px] box-border caret-transparent hidden tracking-[0.4px] leading-[13.2px] uppercase mt-0.5">
            <span className="text-lg font-bold box-border caret-transparent inline-block tracking-[1px] leading-[18px] md:text-2xl md:leading-[28.8px]">
              <span className="text-lg box-border caret-transparent leading-[18px] md:text-2xl md:leading-[28.8px]"></span>
              <span className="text-lg box-border caret-transparent leading-[18px] md:text-2xl md:leading-[28.8px]">
                /
              </span>
              <span className="text-lg box-border caret-transparent leading-[18px] md:text-2xl md:leading-[28.8px]"></span>
            </span>
          </small>
        </div>
        {discount > 0 && (
          <span className="text-white text-sm font-bold items-center bg-green-700 box-border caret-transparent flex shrink-0 justify-center tracking-[1px] leading-[14px] text-center align-top border border-green-700 px-2 py-[3px] border-solid md:text-[15px] md:leading-[15px]">
            {discount}% OFF
          </span>
        )}
        <span className="text-white text-[10px] bg-blue-500 box-border caret-transparent hidden shrink-0 tracking-[1px] leading-[10px] text-center align-top border border-blue-500 mb-0.5 p-[5px] rounded-[5px] border-solid md:text-xs md:leading-3 md:mb-0 md:px-[9px] md:py-1.5">
          Sold out
        </span>
      </div>
    </div>
  );
};
