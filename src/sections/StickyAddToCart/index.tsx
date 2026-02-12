export const StickyAddToCart = () => {
  return (
    <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
      <div className="fixed text-[15px] bg-white shadow-[rgba(0,0,0,0.09)_0px_0px_10px_0px] box-border caret-transparent hidden leading-[27px] w-full z-[9999] py-[15px] bottom-0 md:text-base md:leading-[28.8px]">
        <div className="text-[15px] box-border caret-transparent leading-[27px] max-w-[1400px] mx-auto px-[15px] md:text-base md:leading-[28.8px] md:px-[50px]">
          <div className="text-[15px] items-center box-border caret-transparent block justify-between leading-[27px] w-full md:text-base md:flex md:leading-[28.8px]">
            <div className="text-[15px] box-border caret-transparent gap-x-2.5 hidden leading-[27px] gap-y-2.5 md:text-base md:gap-x-5 md:flex md:leading-[28.8px] md:gap-y-5">
              <img
                src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/59.jpg"
                alt="Hugterra™ Massager"
                className="text-[15px] box-border caret-transparent inline h-[60px] leading-[27px] w-[60px] md:text-base md:block md:leading-[28.8px]"
              />
              <h3 className="text-neutral-900 text-sm box-border caret-transparent leading-[18.2px] my-3.5 md:text-base md:leading-[20.8px] md:my-4">
                Hugterra™ Massager
              </h3>
            </div>
            <div className="text-[15px] items-center box-border caret-transparent gap-x-0 block leading-[27px] gap-y-0 text-center md:text-base md:gap-x-2.5 md:flex md:leading-[28.8px] md:gap-y-2.5 md:text-start">
              <a
                href="#main_product_Section"
                className="text-white text-base font-bold items-center bg-green-600 box-border caret-transparent flex h-12 justify-center leading-[22px] text-center uppercase px-[30px] rounded-[10px] md:text-sm md:text-start"
              >
                Add to cart
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
