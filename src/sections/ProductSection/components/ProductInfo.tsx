import { FreeGifts } from "@/sections/ProductSection/components/FreeGifts";
import { ProductForm } from "@/sections/ProductSection/components/ProductForm";
import { Accordion } from "@/components/Accordion";
import { ReviewsWidget } from "@/sections/ProductSection/components/ReviewsWidget";
import { ProductRating } from "@/sections/ProductSection/components/ProductRating";
import { ProductTitle } from "@/sections/ProductSection/components/ProductTitle";
import { ProductPrice } from "@/sections/ProductSection/components/ProductPrice";
import { VariantSelector } from "@/sections/ProductSection/components/VariantSelector";

export const ProductInfo = () => {
  return (
    <div className="text-[15px] box-border caret-transparent grow shrink-0 leading-[27px] max-w-full w-full md:text-base md:leading-[28.8px]">
      <div className="static text-[15px] box-border caret-transparent inline leading-[27px] max-w-full z-auto top-auto md:sticky md:text-base md:block md:leading-[28.8px] md:z-[2] md:top-[30px]">
        <ProductRating />
        <ProductTitle />
        <ProductPrice />

        <div className="text-neutral-900 text-base box-border caret-transparent leading-6 mt-4 mb-4">
          Naturally <b className="font-bold">optimize testosterone</b> in weeks,
          and eliminate brain fog, dead libido, low energy, and dad bod—all with
          your morning coffee ritual.
        </div>

        <ul className="list-none pl-0 mb-6 space-y-2">
          {[
            "Raises testosterone 15-46% naturally",
            "Sustained 6-8 hour energy (no crash)",
            "Blocks testosterone-to-estrogen conversion",
            "Tastes like premium coffee",
          ].map((item, index) => (
            <li
              key={index}
              className="flex items-center text-neutral-900 text-base"
            >
              <svg
                className="w-5 h-5 mr-2.5 text-[#C49A43] flex-shrink-0"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              {item}
            </li>
          ))}
        </ul>

        <VariantSelector />

        <h3 className="text-neutral-900 text-base box-border caret-transparent leading-[20.8px] mt-6 mb-4 font-montserrat md:text-lg">
          <b className="font-bold">Exclusive Offer!</b> Order today for free
          bonuses!
        </h3>

        <FreeGifts />

        <p
          role="status"
          className="text-slate-800 text-sm font-medium items-center box-border caret-transparent gap-x-2.5 flex leading-[25.2px] gap-y-2.5 mt-3 mb-3"
        >
          <span className="relative text-[13px] items-center box-border caret-transparent flex leading-[22px] pl-5 md:text-sm md:leading-[30px] before:accent-auto before:bg-green-500 before:box-border before:caret-transparent before:text-slate-800 before:block before:text-[13px] before:not-italic before:normal-nums before:font-medium before:h-2.5 before:tracking-[0.6px] before:leading-[22px] before:list-outside before:list-none before:pointer-events-auto before:absolute before:text-start before:indent-[0px] before:normal-case before:visible before:w-2.5 before:rounded-[50%] before:border-separate before:left-0 before:top-1.5 before:font-poppins before:md:text-sm before:md:leading-[30px] before:md:top-[9px]">
            In stock - 121,847+ Optimized Men
          </span>
        </p>

        <ProductForm />

        <div className="text-[15px] box-border caret-transparent leading-[27px] text-center mt-3 mb-5 md:text-base md:leading-[28.8px]">
          <img
            src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/icon-31.svg"
            alt="Icon"
            className="text-[15px] box-border caret-transparent h-[23px] leading-[27px] w-[34px] inline-block mx-1 md:text-base md:h-6 md:leading-[28.8px] md:w-[38px]"
          />
          <img
            src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/icon-32.svg"
            alt="Icon"
            className="text-[15px] box-border caret-transparent h-[23px] leading-[27px] w-[34px] inline-block mx-1 md:text-base md:h-6 md:leading-[28.8px] md:w-[38px]"
          />
          <img
            src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/icon-33.svg"
            alt="Icon"
            className="text-[15px] box-border caret-transparent h-[23px] leading-[27px] w-[34px] inline-block mx-1 md:text-base md:h-6 md:leading-[28.8px] md:w-[38px]"
          />
          <img
            src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/icon-34.svg"
            alt="Icon"
            className="text-[15px] box-border caret-transparent h-[23px] leading-[27px] w-[34px] inline-block mx-1 md:text-base md:h-6 md:leading-[28.8px] md:w-[38px]"
          />
          <img
            src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/icon-35.svg"
            alt="Icon"
            className="text-[15px] box-border caret-transparent h-[23px] leading-[27px] w-[34px] inline-block mx-1 md:text-base md:h-6 md:leading-[28.8px] md:w-[38px]"
          />
          <img
            src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/icon-36.svg"
            alt="Icon"
            className="text-[15px] box-border caret-transparent h-[23px] leading-[27px] w-[34px] inline-block mx-1 md:text-base md:h-6 md:leading-[28.8px] md:w-[38px]"
          />
          <img
            src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/icon-37.svg"
            alt="Icon"
            className="text-[15px] box-border caret-transparent h-[23px] leading-[27px] w-[34px] inline-block mx-1 md:text-base md:h-6 md:leading-[28.8px] md:w-[38px]"
          />
          <img
            src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/icon-38.svg"
            alt="Icon"
            className="text-[15px] box-border caret-transparent h-[23px] leading-[27px] w-[34px] inline-block mx-1 md:text-base md:h-6 md:leading-[28.8px] md:w-[38px]"
          />
          <img
            src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/icon-39.svg"
            alt="Icon"
            className="text-[15px] box-border caret-transparent h-[23px] leading-[27px] w-[34px] inline-block mx-1 md:text-base md:h-6 md:leading-[28.8px] md:w-[38px]"
          />
        </div>

        <Accordion
          iconUrl="https://c.animaapp.com/mlgoj96l5DcjEk/assets/icon-40.svg"
          title="Shipping Details"
          content={
            <>
              <p>
                <strong>Free Shipping:</strong>
              </p>
              <p>Handling time: 1–2 business days</p>
              <p>Shipping time: 5-9 business days</p>
              <p>Total delivery time:6-11 business days</p>
              <p>
                <strong>Express shipping:</strong>
              </p>
              <p>Cost - $4.78 USD</p>
              <p>Handling time (days): 1 business day</p>
              <p>Shipping time (days): 4-8 business days</p>
              <p>Total delivery time:5-9 business days</p>
              <p> </p>
            </>
          }
        />
        <Accordion
          iconUrl="https://c.animaapp.com/mlgoj96l5DcjEk/assets/icon-42.svg"
          title="Guarantee"
          content={
            <p className="text-[16.5px] box-border caret-transparent leading-[28.5px] md:text-[17.6px] md:leading-[30.4px]">
              The Balls & Brains™ Testosterone Coffee comes with a 365-day
              money-back guarantee that starts when you receive the product! If
              you don't see measurable improvements in energy, focus, libido, or
              testosterone levels, contact our support team at
              support@ballsnbrains.com for a full refund.
            </p>
          }
        />

        <ReviewsWidget />
      </div>
    </div>
  );
};
