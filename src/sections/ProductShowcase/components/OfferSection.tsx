import { useCountdown } from "@/hooks/useCountdown";
import productImage from "@/assets/images/bottle/1pouch-balls.png?fit=inside&format=webp&quality=50&withoutEnlargement&imagetools";

export const OfferSection = () => {
  const countdown = useCountdown();
  return (
    <div className="text-[15px] box-border caret-transparent flex flex-col justify-between leading-[27px] md:text-base md:flex-row md:leading-[28.8px]">
      <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
        <div className="text-[21px] font-bold box-border caret-transparent leading-[37.8px]">
          <p className="box-border caret-transparent">
            Lock in your subscription while you can to{" "}
            <strong className="text-red-600 box-border caret-transparent">
              Get 43% OFF + FREE SHIPPING
            </strong>
            <br className="box-border caret-transparent" />
            <br className="box-border caret-transparent" />
            <strong className="text-red-600 box-border caret-transparent">
              NOTE:{" "}
            </strong>
            This deal is NOT available on Amazon.
          </p>
        </div>
        <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
          <h2 className="text-red-600 text-xl font-bold box-border caret-transparent leading-[26px] my-[16.6px] md:text-2xl md:leading-[31.2px] md:my-[19.92px]">
            Limited Time Offer Ends In
          </h2>
          <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
            {countdown}
          </div>
          <p className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
            Hurry! Discount ends soon.
          </p>
        </div>
      </div>
      <div className="text-[15px] box-border caret-transparent leading-[27px] text-center my-5 md:text-base md:leading-[28.8px]">
        <img
          src={productImage}
          alt="Promo Image"
          className="text-[15px] box-border caret-transparent leading-[27px] max-w-full w-full md:text-base md:leading-[28.8px]"
        />
      </div>
    </div>
  );
};
