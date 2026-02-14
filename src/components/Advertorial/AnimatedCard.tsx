import { useEffect, useMemo, useState } from "react";
import { BsCart3 } from "react-icons/bs";
import LazyImage from "../LazyImage/LazyImage";
import pote1Frasco from "../../assets/images/bottle/made-in-usa.png";
import { Check, CircleCheck } from "lucide-react";

type Benefit = {
  text: string;
  price: number | null;
  strike?: boolean;
  highlight?: boolean;
};

const benefits: Benefit[] = [
  { text: "30-day supply delivered monthly", price: 67, highlight: true },
  { text: "20% OFF for life", price: 17, strike: true },
  { text: "$2 cashback on your next purchase", price: null, strike: true },
  {
    text: "Free E-book Brazilian Recipes to Loose Weight",
    price: 20,
    strike: true,
  },
  { text: "Free Scoop", price: 15, strike: true },
  { text: "Free USA Shipping", price: 20, strike: true },
  { text: "365 Money Back Guarantee", price: null },
];

const currency = (n: number) => `$${n}`;

const AnimatedCard = () => {
  const originalTotal = useMemo(
    () =>
      benefits
        .filter((b) => typeof b.price === "number")
        .reduce((acc, b) => acc + (b.price as number), 0),
    []
  );

  const finalPrice = 67; // price for this option

  const [now, setNow] = useState<Date>(new Date());
  const [checkoutLink, setCheckoutLink] = useState<string>("#");
  const [isLoading, setIsLoading] = useState(false);

  const handleCartClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (checkoutLink === "#" || !checkoutLink) {
      e.preventDefault();
      return;
    }

    if (isLoading) {
      e.preventDefault();
      return;
    }

    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      window.location.href = checkoutLink;
    }, 800);
  };

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") {
      return;
    }

    const meta = document.querySelector<HTMLMetaElement>(
      'meta[name="buy-link-30"]'
    );

    if (meta?.content) {
      setCheckoutLink(meta.content);
    }
  }, []);

  const { dateLabel, countdown } = useMemo(() => {
    const formatter = new Intl.DateTimeFormat("en-US", {
      month: "long",
      day: "numeric",
    });
    const endOfDay = new Date(now);
    endOfDay.setHours(23, 59, 59, 999);
    let diff = endOfDay.getTime() - now.getTime();
    if (diff < 0) diff = 0;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    const hLabel = `${hours}hr`;
    const mLabel = `${minutes}mins`;
    const sLabel = `${seconds} sec`;

    return {
      dateLabel: formatter.format(now),
      countdown: `${hLabel} ${mLabel} ${sLabel}`,
    };
  }, [now]);

  return (
    <div
      id="pricing-section"
      className="rounded-xl overflow-hidden border border-black bg-white"
    >
      {/* Header */}
      <div className="bg-[#ECD241] p-[12px] text-center">
        <h3 className="text-[20px] font-extrabold text-zinc-800 tracking-tight">
          Special Offer
        </h3>
      </div>

      {/* Title */}
      <div className="py-4 text-center">
        <span className="inline-block px-3 text-xl font-bold text-gray-900">
          1 Month AutoShip & Save
        </span>
      </div>

      {/* Product image */}
      <div className="px-8 pt-1 pb-6 flex justify-center">
        <LazyImage
          src={pote1Frasco}
          width={300}
          height={300}
          alt="Hello Ipanema Product"
          title="Hello Ipanema Product"
          className="max-w-[120px] h-auto object-contain"
        />
      </div>

      {/* Benefit list */}
      <div className="px-4">
        {benefits.map((b, idx) => {
          const showBorderTop = idx === 0;
          const showBorderBottom = idx < benefits.length - 1;
          return (
            <div
              key={b.text}
              className={[
                "flex items-center justify-between py-[6px]",
                showBorderTop ? "border-t border-green-600" : "",
                showBorderBottom ? "border-b border-green-600" : "",
              ].join(" ")}
            >
              <div className="flex items-center text-[15px] leading-tight">
                <Check className="text-green-600 mr-2 shrink-0" size={24} />
                <span className={b.highlight ? "font-medium" : ""}>
                  {b.text}
                </span>
              </div>
              <div className="ml-4 shrink-0 min-w-[56px] text-right">
                {typeof b.price === "number" && (
                  <span
                    className={[
                      b.highlight
                        ? "font-bold text-xl text-gray-900"
                        : "text-base",
                      b.strike
                        ? "line-through decoration-2 decoration-red-500"
                        : "font-bold",
                    ].join(" ")}
                  >
                    {currency(b.price)}
                  </span>
                )}
              </div>
            </div>
          );
        })}

        {/* Totals */}
        <div className="flex justify-end items-center py-3">
          <span className="line-through text-black decoration-red-500 text-xl mr-3">
            {currency(originalTotal)}
          </span>
          <span className="text-green-600 font-extrabold text-3xl">
            {currency(finalPrice)}
          </span>
        </div>
      </div>

      {/* CTA */}
      <div className="px-4 pb-4">
        <a
          href={checkoutLink}
          onClick={handleCartClick}
          aria-label="Add to cart"
          title="Add to cart"
          className={`w-full bg-green-500 hover:bg-green-600 text-white font-extrabold text-xl py-4 flex items-center justify-center cursor-pointer rounded-sm shadow-sm transition-all duration-300 ${
            isLoading ? "opacity-70 cursor-wait" : ""
          }`}
        >
          {isLoading ? (
            <span className="animate-spin h-6 w-6 border-2 border-white border-t-transparent rounded-full"></span>
          ) : (
            <>
              <BsCart3 className="mr-2" size={22} /> ADD TO CART ▶
            </>
          )}
        </a>
      </div>

      {/* Guarantees & info */}
      <div className="px-4 pb-1">
        <div className="flex items-center justify-center gap-8 mb-2 text-sm text-gray-800">
          <span className="inline-flex items-center">
            <CircleCheck className="text-green-600 mr-1" size={16} /> Delivery
            montly
          </span>
          <span className="inline-flex items-center">
            <CircleCheck className="text-green-600 mr-1" size={16} /> 365 Day
            Guarantee
          </span>
        </div>
        <div className="flex items-center justify-center mb-2 text-sm text-gray-800">
          <CircleCheck className="text-green-600 mr-1" size={16} />
          <span>Online portal for easy cancel, skip, or pause.</span>
        </div>

        <div className="border-t border-green-600 py-3 my-2">
          <p className="text-center font-semibold text-gray-900 text-[18px]">
            Ships today, {dateLabel}{" "}
            <span className=" text-gray-600 font-normal">
              if ordered within{" "}
              <span className="text-green-600 font-bold">{countdown}</span>
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AnimatedCard;
