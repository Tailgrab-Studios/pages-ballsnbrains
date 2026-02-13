import { useProduct } from "@/sections/ProductSection/context/ProductContext";
import { cn } from "@/lib/utils";
import { calculateDiscount } from "@/sections/ProductSection/utils/productUtils";

export const VariantSelector = () => {
  const { products, selectedProduct, setSelectedProduct, purchaseType, setPurchaseType } = useProduct();

  return (
    <div className="text-[15px] box-border caret-transparent block leading-[27px] mt-3 md:text-base md:leading-[28.8px]">
      
      {/* Type Selector */}
      <div className="flex p-1 mb-5 bg-gray-100 rounded-lg">
        <button
          type="button"
          onClick={() => setPurchaseType('subscription')}
          className={cn(
            "flex-1 py-2.5 text-sm font-bold text-center rounded-md transition-all duration-200",
            purchaseType === 'subscription'
              ? "bg-white text-black shadow-sm ring-1 ring-black/5"
              : "text-gray-500 hover:text-gray-700"
          )}
        >
          Subscribe & Save
        </button>
        <button
          type="button"
          onClick={() => setPurchaseType('onetime')}
          className={cn(
            "flex-1 py-2.5 text-sm font-bold text-center rounded-md transition-all duration-200",
            purchaseType === 'onetime'
              ? "bg-white text-black shadow-sm ring-1 ring-black/5"
              : "text-gray-500 hover:text-gray-700"
          )}
        >
          One-Time Purchase
        </button>
      </div>

      <fieldset className="text-[15px] items-stretch box-border caret-transparent gap-x-[3px] flex basis-full shrink-0 flex-wrap leading-[27px] max-w-full min-w-fit gap-y-[3px] mb-3 p-0 md:text-base md:gap-x-2.5 md:leading-[28.8px] md:gap-y-2.5">
        <legend className="text-neutral-900 text-sm box-border caret-transparent tracking-[0.4px] leading-5 mb-4 pl-0 md:text-base">
          Bundle &amp; Save:{" "}
          <span className="text-sm font-semibold box-border caret-transparent md:text-base">
            {selectedProduct.title}
          </span>
        </legend>
        
        {products.map((product) => {
            const isSelected = selectedProduct.id === product.id;
            const discount = product.originalPrice ? calculateDiscount(product.originalPrice, product.price) : 0;
            const unitPrice = product.price / product.quantity;

            return (
                <label 
                    key={product.id}
                    onClick={() => setSelectedProduct(product)}
                    className={cn(
                        "relative text-[11px] font-semibold items-center box-border caret-transparent gap-x-0 flex flex-col justify-start tracking-[1px] leading-[14px] gap-y-0 text-center border mr-0 mt-[7px] mb-1 pt-5 pb-[5px] px-2.5 rounded-[5px] border-solid md:text-[15px] md:leading-[21px] md:mb-0.5 md:px-[15px] md:py-2 cursor-pointer transition-all duration-300 flex-1 min-w-0",
                        isSelected 
                            ? "text-[#C49A43] bg-[#C49A43]/10 border-[#C49A43]" 
                            : "text-neutral-900 border-stone-200 hover:border-stone-300"
                    )}
                >
                    {discount > 0 && (
                      <div className="absolute text-white text-xs bg-green-700 box-border caret-transparent leading-[14px] w-max m-auto px-2 py-[3px] -top-3.5 inset-x-0 md:text-[15px] md:leading-[21px]">
                          Save {discount}%
                      </div>
                    )}
                    <img
                        src={product.mainImage}
                        alt={product.name}
                        className="text-[11px] box-border caret-transparent leading-[14px] max-w-20 w-full md:text-[15px] md:leading-[21px]"
                    />
                    {product.name}
                    <div className="text-[11px] items-center box-border caret-transparent gap-x-0.5 flex flex-col leading-[14px] gap-y-0.5 mt-[5px] md:text-[15px] md:gap-x-px md:leading-[21px] md:gap-y-px">
                        {product.originalPrice && (
                            <div className="text-gray-500 text-xs font-normal box-border caret-transparent tracking-[normal] leading-[14px] line-through md:text-[13px] md:leading-[21px]">
                                <span className="text-xs box-border caret-transparent leading-[14px] md:text-[13px] md:leading-[21px]">
                                    ${product.originalPrice.toFixed(2)}
                                </span>
                            </div>
                        )}
                        
                        {product.quantity > 1 ? (
                          <>
                            {/* Unit Price (Big) */}
                            <div className="text-slate-700 text-xs font-normal box-border caret-transparent gap-x-[5px] tracking-[normal] leading-[18px] gap-y-[5px] md:text-[13px] md:gap-x-2.5 md:leading-[19.5px] md:gap-y-2.5">
                                <span className="text-xs box-border caret-transparent inline-block leading-[18px] align-top md:text-[13px] md:leading-[19.5px]">
                                    ${unitPrice.toFixed(2)} / Pouch
                                </span>
                            </div>
                            {/* Total Price (Small) */}
                            <div className="text-gray-500 text-[10px] font-normal mt-1 md:text-[11px]">
                              Total: ${product.price.toFixed(2)}
                            </div>
                          </>
                        ) : (
                          /* Standard Display for Quantity 1 */
                          <div className="text-slate-700 text-xs font-normal box-border caret-transparent gap-x-[5px] tracking-[normal] leading-[18px] gap-y-[5px] md:text-[13px] md:gap-x-2.5 md:leading-[19.5px] md:gap-y-2.5">
                              <span className="text-xs box-border caret-transparent inline-block leading-[18px] align-top md:text-[13px] md:leading-[19.5px]">
                                  ${product.price.toFixed(2)}
                              </span>
                          </div>
                        )}
                    </div>
                </label>
            );
        })}
      </fieldset>
    </div>
  );
};
