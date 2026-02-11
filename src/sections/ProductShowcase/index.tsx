import { ProductImage } from "@/sections/ProductShowcase/components/ProductImage";

export const ProductShowcase = () => {
  return (
    <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
      <div className="text-[15px] box-border caret-transparent leading-[27px] max-w-[1400px] mx-auto px-[15px] md:text-base md:leading-[28.8px] md:px-[50px]">
        <ProductImage />
      </div>
    </div>
  );
};
