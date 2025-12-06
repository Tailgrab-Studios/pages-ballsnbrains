import { useState, useEffect, useRef } from "react";
import { FaStar, FaCheckCircle, FaShoppingCart, FaLock } from "react-icons/fa";
import ProductCountdownTimer from "./ProductCountdownTimer";

interface ProductCardProps {
  tagText: string;
  title: string;
  supply: string;
  pricePerBottle: string;
  subscriptionPricePerBottle?: string;
  subscriptionDiscount?: string;
  oldTotal: string;
  newTotal: string;
  subscriptionTotal?: string;
  shippingInfo: string;
  shippingInfoSubscribe?: string;
  imageUrl: string;
  checkoutUrl: string;
  subscriptionCheckoutUrl?: string;
  isFeatured: boolean;
  buttonText: string;
  priceTopSymbol?: string;
  valueProps?: string[];
  subscriptionValueProps?: string[];
  bundlesAvailable?: number;
  onOneBottleClick?: (isSubscription: boolean) => void;
}

const ProductCard = ({
  tagText,
  title,
  supply,
  pricePerBottle,
  subscriptionPricePerBottle,
  subscriptionDiscount,
  oldTotal,
  newTotal,
  subscriptionTotal,
  shippingInfo,
  shippingInfoSubscribe,
  imageUrl,
  checkoutUrl,
  subscriptionCheckoutUrl,
  isFeatured,
  buttonText,
  priceTopSymbol = "$",
  valueProps = [],
  subscriptionValueProps = [],
  bundlesAvailable,
  onOneBottleClick,
}: ProductCardProps) => {
  // Estado para controlar se a assinatura está selecionada (pré-selecionada por padrão)
  const [isSubscription, setIsSubscription] = useState(true);
  const [displayBundles, setDisplayBundles] = useState(bundlesAvailable);
  const cardRef = useRef<HTMLAnchorElement>(null);
  const hasAnimatedRef = useRef(false);

  // Effect para reduzir bundlesAvailable para 7 quando o elemento entra na viewport
  useEffect(() => {
    if (!bundlesAvailable || hasAnimatedRef.current) {
      return;
    }

    const currentCard = cardRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimatedRef.current) {
          hasAnimatedRef.current = true;

          // Espera 3 segundos antes de cair para 7
          setTimeout(() => {
            setDisplayBundles(7);
          }, 2000);

          if (currentCard) {
            observer.unobserve(currentCard);
          }
        }
      },
      { threshold: 0.5 }
    );

    if (currentCard) {
      observer.observe(currentCard);
    }

    return () => {
      if (currentCard) {
        observer.unobserve(currentCard);
      }
    };
  }, [bundlesAvailable]);

  const queryString = window.location.search;
  const searchParams = new URLSearchParams(queryString);
  const paramsString = searchParams.toString();

  // Determinar qual URL de checkout usar com base na opção selecionada
  const activeCheckoutUrl = isSubscription
    ? subscriptionCheckoutUrl
    : checkoutUrl;

  const dynamicCheckoutUrl = paramsString
    ? `${activeCheckoutUrl}${
        activeCheckoutUrl?.includes("?") ? "&" : "?"
      }${paramsString}`
    : activeCheckoutUrl;

  // Determinar qual preço exibir com base na opção selecionada
  const displayPrice = isSubscription
    ? subscriptionPricePerBottle
    : pricePerBottle;
  const displayTotal = isSubscription ? subscriptionTotal : newTotal;
  // Determine which shipping info to show depending on subscription toggle
  const currentShippingInfo = isSubscription
    ? shippingInfoSubscribe || shippingInfo
    : shippingInfo;
  // Renderização do Card Destacado (o maior)
  if (isFeatured) {
    return (
      <a
        ref={cardRef}
        className="block border-4 border-[#C49A43] rounded-2xl hover:scale-105 order-1 md:order-2 text-surface-50 shadow-xl transition-transform duration-300"
        href={dynamicCheckoutUrl}
        target="_blank"
        rel="noopener noreferrer"
        id="buy"
      >
        <div className="p-1 bg-white rounded-xl text-ink-700">
          {/* Badge */}
          <div className="bg-gradient-to-r from-[#C49A43] to-[#e9aa2d] text-white text-lg font-extrabold text-center py-2 rounded-t-lg shadow-md">
            <FaStar className="inline-block mr-2" aria-hidden="true" />{" "}
            {tagText}
          </div>

          {/* Countdown Timer */}
          {/* Countdown Timer */}
          <div className="text-white bg-red-600 gap-2 py-3 md:py-3 text-surface-50 text-center flex flex-row md:flex-col lg:flex-row items-center justify-center p-2 md:p-0 md:gap-2">
            <div className="text-[20px] font-black font-mono tracking-tight max-[374px]:text-[16px]">
              <ProductCountdownTimer
                durationSeconds={35 * 60}
                cardId={`product_${title}`}
              />
            </div>
            {/* Bundles Available Indicator */}
            {displayBundles && displayBundles > 0 && (
              <p className=" text-surface-50 text-center font-semibold max-[374px]:text-[14px] text-[16px]">
                <span className="">{displayBundles}</span> Bundle
                {displayBundles !== 1 ? "s" : ""} left at this price
              </p>
            )}
          </div>

          {/* Title & Supply */}
          <div className="text-center mt-4 text-4xl font-semibold leading-none text-ink-800">
            {title}
          </div>
          <div className="text-center text-lg uppercase tracking-wide font-medium text-ink-600">
            {supply}
          </div>
          {/* Product Image */}
          <div className="mt-3">
            <img
              src={imageUrl}
              alt={title + " EreTurbo"}
              className="max-h-64 object-contain mx-auto drop-shadow-lg"
            />
          </div>
          {/* Subscription Toggle */}
          <div className="flex justify-center mt-4 mb-2">
            <div className="bg-[#585858]/10 rounded-full p-1 flex w-full max-w-xs backdrop-blur">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  setIsSubscription(false);
                }}
                className={`w-1/2 py-2 text-sm font-medium rounded-full transition-colors ${
                  !isSubscription
                    ? "bg-white text-ink-800 shadow-sm"
                    : "text-ink-400"
                }`}
              >
                One-time
              </button>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  setIsSubscription(true);
                }}
                className={`w-1/2 py-2 text-sm font-medium rounded-full transition-colors ${
                  isSubscription
                    ? "bg-white text-ink-800 shadow-sm"
                    : "text-ink-400"
                }`}
              >
                Subscribe & Save {subscriptionDiscount}
              </button>
            </div>
          </div>
          {/* Price */}
          <div className="flex justify-center mt-3 text-[#C49A43]">
            <div className="text-6xl font-black">
              <span className="text-4xl align-top">{priceTopSymbol}</span>
              {displayPrice}
            </div>
            <div className="leading-none my-auto ml-2 font-bold">
              PER <br />
              BOTTLE
            </div>
          </div>
          {/* Value Stack */}
          <div className="flex flex-col gap-2 my-4 px-4 py-3 bg-surface-50/70 rounded-xl backdrop-blur-md w-fit mx-auto text-ink-700">
            {/* Mostrar benefícios de assinatura ou benefícios normais dependendo da opção selecionada */}
            {isSubscription &&
              subscriptionValueProps &&
              subscriptionValueProps.map((prop, index) => (
                <div key={index} className="text-sm md:text-lg font-bold">
                  <FaCheckCircle
                    className="inline-block text-[#C49A43] mr-2"
                    aria-hidden="true"
                  />
                  {prop}
                </div>
              ))}

            {!isSubscription &&
              valueProps &&
              valueProps.length > 0 &&
              valueProps.map((prop, index) => (
                <div key={index} className="text-sm md:text-lg font-bold">
                  <FaCheckCircle
                    className="inline-block text-[#C49A43] mr-2"
                    aria-hidden="true"
                  />
                  {prop}
                </div>
              ))}
          </div>
          {/* CTA Button */}
          <div className="px-4 mt-3">
            <div className="relative w-full py-4 rounded-xl bg-gradient-to-r from-[#C49A43] to-[#e9aa2d] font-extrabold text-2xl tracking-tight transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer">
              <span className="flex items-center justify-center gap-2 text-white">
                <FaShoppingCart aria-hidden="true" />
                <span>{buttonText}</span>
              </span>
              <span className="absolute inset-0 rounded-xl ring-2 ring-highlight-200/70 opacity-0 hover:opacity-100 transition"></span>
            </div>
            <p className="text-center mt-2 text-xs flex items-center justify-center gap-1 text-ink-600">
              <FaLock aria-hidden="true" /> Secure Checkout • 256-bit SSL
            </p>
          </div>
          {!isSubscription ? (
            <div className="mt-4 text-center text-sm text-ink-600">
              Total: <b className="text-[#C49A43]">{displayTotal}</b>
            </div>
          ) : (
            <div className="mt-4 text-center text-sm text-ink-600">
              Total:{" "}
              <span className="line-through decoration-primary-600/60">
                {oldTotal}
              </span>{" "}
              <b className="text-[#C49A43]">{displayTotal}</b>
            </div>
          )}
          {/* Free Shipping */}
          <div className="text-center mt-2 text-lg font-bold text-[#C49A43]">
            {currentShippingInfo}
          </div>
        </div>
      </a>
    );
  }

  // Check if this is the 1 Bottle card
  const isOneBottle = title && title.includes("2 BOTTLE");

  // Handle click for 1 bottle card to show upsell modal
  // Only intercept clicks that are not on interactive elements (buttons)
  const handleCardClick = (e: React.MouseEvent) => {
    // Check if the click originated from a button (toggle buttons)
    const target = e.target as HTMLElement;
    if (target.closest("button")) {
      // Let the button handle its own click, don't trigger the upsell modal
      return;
    }

    if (isOneBottle && onOneBottleClick) {
      e.preventDefault();
      onOneBottleClick(isSubscription);
    }
  };

  // Renderização dos Cards Normais
  return (
    <a
      className={`bg-white block border border-gray-300 rounded-lg p-1 hover:shadow-md transition-shadow ${
        title && title.includes("4 BOTTLES")
          ? "order-2 md:order-1"
          : "order-3 md:order-3"
      }`}
      href={dynamicCheckoutUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleCardClick}
    >
      <div className="bg-gray-100 rounded-t-lg text-center py-1 font-medium text-gray-700 text-sm">
        {tagText}
      </div>

      <div className="text-center mt-4 text-3xl font-semibold leading-none text-ink-800">
        {title}
      </div>

      <div className="text-center leading-none text-ink-600 text-sm">
        {supply}
      </div>

      <img
        src={imageUrl}
        alt={title + " EreTurbo"}
        className="max-h-60 object-cover mx-auto mt-2"
      />

      {/* Subscription Toggle */}
      <div className="flex justify-center mt-3 mb-2">
        <div className="bg-gray-200 rounded-full p-1 flex w-full max-w-xs mx-4">
          <button
            onClick={(e) => {
              e.preventDefault();
              setIsSubscription(false);
            }}
            className={`w-1/2 py-2 text-xs font-medium rounded-full transition-colors ${
              !isSubscription
                ? "bg-white text-gray-800 shadow-sm"
                : "text-gray-500"
            }`}
          >
            One-time
          </button>
          <button
            onClick={(e) => {
              e.preventDefault();
              setIsSubscription(true);
            }}
            className={`w-1/2 py-2 text-xs font-medium rounded-full transition-colors ${
              isSubscription
                ? "bg-white text-gray-800 shadow-sm font-semibold"
                : "text-gray-500"
            }`}
          >
            Subscribe & Save {subscriptionDiscount}
          </button>
        </div>
      </div>

      <div className="flex justify-center my-3 text-ink-900">
        <div className="text-5xl font-semibold text-gray-800">
          <span className="text-4xl align-top text-gray-800">
            {priceTopSymbol}
          </span>
          {displayPrice}
        </div>
        <div className="leading-none my-auto ml-1 font-medium text-gray-600 text-sm">
          PER <br />
          BOTTLE
        </div>
      </div>

      {/* Value Props */}
      {isSubscription &&
        subscriptionValueProps &&
        subscriptionValueProps.length > 0 && (
          <div className="px-4 mb-4">
            <div className="bg-surface-100 p-2 rounded-lg">
              {subscriptionValueProps.map((prop, index) => (
                <div key={index} className="text-xs flex items-start mb-1">
                  <FaCheckCircle
                    className="text-[#C49A43] mr-1 mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{prop}</span>
                </div>
              ))}
            </div>
          </div>
        )}

      {!isSubscription && valueProps && valueProps.length > 0 && (
        <div className="px-4 mb-4">
          <div className="bg-surface-100 p-2 rounded-lg">
            {valueProps.map((prop, index) => (
              <div key={index} className="text-xs flex items-start mb-1">
                <FaCheckCircle
                  className="text-[#C49A43] mr-1 mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{prop}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Botão CTA */}
      <div className="px-4 mt-2">
        <div className="py-3 w-full bg-gray-300 text-center rounded-lg hover:bg-gray-400 transition-colors">
          <div className="text-lg font-bold text-gray-700 inline-block tracking-tight">
            <FaShoppingCart className="inline-block mr-1" aria-hidden="true" />{" "}
            {buttonText}
          </div>
        </div>
      </div>

      {!isSubscription ? (
        <div className="mt-3 text-center text-xs text-gray-600">
          Total: <b className="text-gray-800">{displayTotal}</b>
        </div>
      ) : (
        <div className="mt-3 text-center text-xs text-gray-600">
          Total:{" "}
          <span className="line-through decoration-gray-400/60">
            {oldTotal}
          </span>{" "}
          <b className="text-gray-800">{displayTotal}</b>
        </div>
      )}

      <div
        className={`text-center mt-2 text-xs font-medium ${
          currentShippingInfo && currentShippingInfo.includes("FREE")
            ? "text-gray-600"
            : "text-gray-500"
        }`}
      >
        {/* Adiciona <span> se for frete grátis para replicar a cor, senão mostra o texto como está */}
        {currentShippingInfo && currentShippingInfo.includes("FREE") ? (
          <>
            + <span className="text-gray-600">FREE</span> SHIPPING!
          </>
        ) : (
          currentShippingInfo
        )}
      </div>
    </a>
  );
};

export default ProductCard;
