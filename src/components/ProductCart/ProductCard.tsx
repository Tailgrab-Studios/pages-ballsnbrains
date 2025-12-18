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
  emailDiscount?: string;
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
  emailDiscount,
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

  // Helper function to append query parameters to a URL
  const appendQueryParams = (url: string | undefined, params: string): string => {
    if (!url) return "";
    if (!params) return url;
    const separator = url.includes("?") ? "&" : "?";
    return `${url}${separator}${params}`;
  };

  // Helper function to extract discount percentage from emailDiscount string (e.g., "20% OFF" => 20)
  const getDiscountPercentage = (discount: string | undefined): number => {
    if (!discount) return 0;
    const match = discount.match(/(\d+)%/);
    return match ? parseInt(match[1], 10) : 0;
  };

  // Helper function to apply discount to a price
  const applyDiscount = (price: string | undefined, discountPercent: number): string => {
    if (!price || discountPercent === 0) return price || "";
    const numericPrice = parseFloat(price.replace(/[^0-9.]/g, ""));
    if (isNaN(numericPrice)) return price;
    const discountedPrice = numericPrice * (1 - discountPercent / 100);
    return discountedPrice.toFixed(2);
  };

  // Helper function to apply discount to total (with $ sign)
  const applyDiscountToTotal = (total: string | undefined, discountPercent: number): string => {
    if (!total || discountPercent === 0) return total || "";
    const numericTotal = parseFloat(total.replace(/[^0-9.]/g, ""));
    if (isNaN(numericTotal)) return total;
    const discountedTotal = numericTotal * (1 - discountPercent / 100);
    return `$${discountedTotal.toFixed(0)}`;
  };

  const discountPercent = getDiscountPercentage(emailDiscount);

  const queryString = window.location.search;
  const searchParams = new URLSearchParams(queryString);
  const paramsString = searchParams.toString();

  // Determinar qual URL de checkout usar com base na opção selecionada
  const activeCheckoutUrl = isSubscription
    ? subscriptionCheckoutUrl
    : checkoutUrl;

  const dynamicCheckoutUrl = appendQueryParams(activeCheckoutUrl, paramsString);

  // Determinar qual preço exibir com base na opção selecionada
  const basePrice = isSubscription
    ? subscriptionPricePerBottle
    : pricePerBottle;
  const baseTotal = isSubscription ? subscriptionTotal : newTotal;

  // Apply email discount to prices
  const displayPrice = discountPercent > 0 ? applyDiscount(basePrice, discountPercent) : basePrice;
  const displayTotal = discountPercent > 0 ? applyDiscountToTotal(baseTotal, discountPercent) : baseTotal;
  const originalPrice = basePrice; // Keep original for strikethrough
  const originalTotal = baseTotal; // Keep original for strikethrough

  // Calculate subscription discount percentage automatically
  // Compare discounted one-time price vs discounted subscription price
  const calculateSubscriptionDiscount = (): string => {
    const oneTimePrice = parseFloat(pricePerBottle?.replace(/[^0-9.]/g, "") || "0");
    const subPrice = parseFloat(subscriptionPricePerBottle?.replace(/[^0-9.]/g, "") || "0");

    if (oneTimePrice === 0 || subPrice === 0 || subPrice >= oneTimePrice) {
      return subscriptionDiscount || "";
    }

    // Apply email discount to both prices first
    const discountedOneTime = oneTimePrice * (1 - discountPercent / 100);
    const discountedSub = subPrice * (1 - discountPercent / 100);

    // Calculate the % difference
    const savings = Math.round(((discountedOneTime - discountedSub) / discountedOneTime) * 100);
    return `${savings}%`;
  };

  const calculatedSubscriptionDiscount = calculateSubscriptionDiscount();

  // Determine which shipping info to show depending on subscription toggle
  const currentShippingInfo = isSubscription
    ? shippingInfoSubscribe || shippingInfo
    : shippingInfo;
  // Renderização do Card Destacado (o maior)
  if (isFeatured) {
    return (
      <a
        ref={cardRef}
        className="relative block w-full order-1 md:order-2 z-10 transform transition-all duration-300 md:scale-105 hover:scale-[1.02]"
        href={dynamicCheckoutUrl}
        target="_blank"
        rel="noopener noreferrer"
        id="buy"
      >
        {/* Floating Badge - Cutting the border */}
        <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 z-20">
          <div className="bg-[#C49A43] text-white px-6 py-2 rounded-full shadow-lg flex items-center gap-2 whitespace-nowrap ring-4 ring-white">
            <FaStar className="text-yellow-200 text-sm" />
            <span className="text-sm font-bold uppercase tracking-wider">
              {tagText}
            </span>
          </div>
        </div>

        {/* Main Card Container */}
        <div className="bg-gradient-to-b from-[#F9E4B7] via-[#FFF8E1] to-white rounded-3xl shadow-2xl overflow-hidden border-2 border-[#C49A43] flex flex-col h-full relative hover:shadow-3xl transition-shadow duration-500">
          {/* Top Spacer for Badge */}
          <div className="pt-10"></div>

          {/* Title & Supply */}
          <div className="text-center px-4 pb-2">
            <h3 className="text-4xl font-bold text-ink-900 leading-tight">
              {title}
            </h3>
            <p className="text-ink-500 font-medium uppercase tracking-widest text-sm mt-1">
              {supply}
            </p>
          </div>

          {/* Countdown - Integrated but urgent */}
          <div className="mx-4 mt-3 mb-2">
            <div className="bg-[#DC2626] text-white rounded-xl p-2 flex flex-col items-center justify-center text-center shadow-sm">
              <div className="font-mono font-black text-xl leading-none flex items-center gap-2">
                <ProductCountdownTimer
                  durationSeconds={35 * 60}
                  cardId={`product_${title}`}
                />
              </div>
              {displayBundles && displayBundles > 0 && (
                <p className="text-white/90 text-xs font-bold mt-1">
                  Only {displayBundles} Bundle{displayBundles !== 1 ? "s" : ""}{" "}
                  left at this price
                </p>
              )}
            </div>
          </div>

          {/* Product Image with Email Discount Badge */}
          <div className="px-2 py-4 flex justify-center w-full relative">
            {/* Email Discount Ribbon Badge */}
            {emailDiscount && (
              <div className="absolute top-2 right-2 z-20">
                <div className="relative">
                  {/* Glow effect */}
                  <div className="absolute inset-0 bg-red-500 blur-lg opacity-50 animate-pulse rounded-lg"></div>
                  {/* Badge */}
                  <div className="relative bg-gradient-to-r from-red-600 via-red-500 to-orange-500 text-white px-4 py-2 rounded-lg shadow-xl transform -rotate-3 hover:rotate-0 transition-transform duration-300">
                    <div className="flex flex-col items-center">
                      <span className="text-xs font-bold uppercase tracking-wider opacity-90">Email Exclusive</span>
                      <span className="text-2xl font-black leading-none drop-shadow-md">{emailDiscount}</span>
                    </div>
                    {/* Sparkle decorations */}
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-300 rounded-full animate-ping opacity-75"></div>
                    <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                  </div>
                </div>
              </div>
            )}
            <img
              src={imageUrl}
              alt={title + " EreTurbo"}
              className="w-full h-auto max-h-80 object-contain drop-shadow-xl hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Subscription Toggle */}
          <div className="flex justify-center mt-4 mb-2 px-4 md:px-6 w-full">
            <div className="bg-[#585858]/10 rounded-full p-1 flex w-full backdrop-blur border border-[#C49A43]/20">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  setIsSubscription(false);
                }}
                className={`w-1/2 py-2 px-2 text-xs md:text-sm font-medium rounded-full transition-all duration-300 ${!isSubscription
                  ? "bg-[#C49A43] text-white shadow-md transform scale-105"
                  : "text-ink-400 hover:text-ink-600"
                  }`}
              >
                One-time
              </button>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  setIsSubscription(true);
                }}
                className={`w-1/2 py-2 px-2 text-xs md:text-sm font-medium rounded-full transition-all duration-300 ${isSubscription
                  ? "bg-[#C49A43] text-white shadow-md transform scale-105"
                  : "text-ink-400 hover:text-ink-600"
                  }`}
              >
                <span className="hidden sm:inline">Subscribe & Save {calculatedSubscriptionDiscount}</span>
                <span className="sm:hidden">Subscribe {calculatedSubscriptionDiscount}</span>
              </button>
            </div>
          </div>

          {/* Price Section */}
          <div className="text-center mt-4">
            {/* Show original price crossed out if there's a discount */}
            {discountPercent > 0 && (
              <div className="text-ink-400 text-lg line-through mb-1">
                {priceTopSymbol}{originalPrice}
              </div>
            )}
            <div className="flex items-center justify-center gap-1 text-[#C49A43] leading-none">
              <span className="text-3xl font-bold align-top mt-2">
                {priceTopSymbol}
              </span>
              <span className="text-6xl font-black tracking-tighter drop-shadow-sm">
                {displayPrice}
              </span>
            </div>
            <p className="text-ink-400 text-xs font-bold uppercase tracking-wide mt-1">
              Per Bottle
            </p>
          </div>

          {/* Value Props */}
          <div className="px-8 my-4">
            <div className="space-y-3">
              {(isSubscription ? subscriptionValueProps : valueProps)?.map(
                (prop, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 text-ink-700 text-sm font-medium"
                  >
                    <FaCheckCircle className="text-[#C49A43] text-lg shrink-0 mt-0.5 animate-pulse" />
                    <span>{prop}</span>
                  </div>
                )
              )}
            </div>
          </div>

          {/* CTA Button */}
          <div className="px-6 pb-2 mt-auto">
            <div className="group relative w-full bg-gradient-to-r from-[#C49A43] to-[#e9aa2d] rounded-xl p-4 shadow-lg shadow-orange-200/50 transition-all duration-300 hover:shadow-orange-300/70 hover:-translate-y-1 hover:scale-105">
              <div className="flex items-center justify-center gap-3 text-white font-extrabold text-xl md:text-2xl tracking-tight">
                <FaShoppingCart className="text-white/90 group-hover:animate-bounce" />
                <span>{buttonText}</span>
              </div>
              <div className="absolute inset-0 rounded-xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>

            <div className="flex items-center justify-center gap-2 mt-3 text-xs text-ink-400 font-medium">
              <FaLock className="text-green-500" />
              <span>Secure 256-bit SSL Encryption</span>
            </div>
          </div>

          {/* Total & Shipping */}
          <div className="bg-surface-50 p-4 text-center border-t border-surface-200 mt-2">
            <div className="text-sm text-ink-600 mb-1">
              Total:
              {/* Show original total crossed out if there's email discount or subscription */}
              {(isSubscription || discountPercent > 0) && (
                <span className="line-through text-ink-400 mx-1">
                  {discountPercent > 0 ? originalTotal : oldTotal}
                </span>
              )}
              <span className="font-bold text-ink-900 text-lg">
                {displayTotal}
              </span>
            </div>
            <div className="text-[#C49A43] font-black text-sm uppercase tracking-wide">
              {currentShippingInfo}
            </div>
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
      className={`bg-white block border border-gray-300 rounded-lg p-1 hover:shadow-md transition-shadow ${title && title.includes("4 BOTTLES")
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

      {/* Product Image with Email Discount Badge */}
      <div className="relative mx-auto mt-2">
        {/* Email Discount Ribbon Badge */}
        {emailDiscount && (
          <div className="absolute top-0 right-0 z-20">
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-red-500 blur-md opacity-40 animate-pulse rounded-lg"></div>
              {/* Badge */}
              <div className="relative bg-gradient-to-r from-red-600 via-red-500 to-orange-500 text-white px-3 py-1.5 rounded-lg shadow-lg transform -rotate-3 hover:rotate-0 transition-transform duration-300">
                <div className="flex flex-col items-center">
                  <span className="text-[10px] font-bold uppercase tracking-wider opacity-90">Email Exclusive</span>
                  <span className="text-lg font-black leading-none drop-shadow-md">{emailDiscount}</span>
                </div>
                {/* Sparkle decorations */}
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-yellow-300 rounded-full animate-ping opacity-75"></div>
                <div className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-yellow-400 rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>
        )}
        <img
          src={imageUrl}
          alt={title + " EreTurbo"}
          className="max-h-60 object-cover mx-auto"
        />
      </div>

      {/* Subscription Toggle */}
      <div className="flex justify-center mt-3 mb-2">
        <div className="bg-gray-200 rounded-full p-1 flex w-full max-w-xs mx-4">
          <button
            onClick={(e) => {
              e.preventDefault();
              setIsSubscription(false);
            }}
            className={`w-1/2 py-2 text-xs font-medium rounded-full transition-colors ${!isSubscription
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
            className={`w-1/2 py-2 text-xs font-medium rounded-full transition-colors ${isSubscription
              ? "bg-white text-gray-800 shadow-sm font-semibold"
              : "text-gray-500"
              }`}
          >
            Subscribe & Save {calculatedSubscriptionDiscount}
          </button>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center my-3 text-ink-900">
        {/* Show original price crossed out if there's a discount */}
        {discountPercent > 0 && (
          <div className="text-gray-400 text-sm line-through">
            {priceTopSymbol}{originalPrice}
          </div>
        )}
        <div className="flex items-center">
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

      {/* Total section with discount */}
      <div className="mt-3 text-center text-xs text-gray-600">
        Total:{" "}
        {(isSubscription || discountPercent > 0) && (
          <>
            <span className="line-through decoration-gray-400/60">
              {discountPercent > 0 ? originalTotal : oldTotal}
            </span>{" "}
          </>
        )}
        <b className="text-gray-800">{displayTotal}</b>
      </div>

      <div
        className={`text-center mt-2 text-xs font-medium ${currentShippingInfo && currentShippingInfo.includes("FREE")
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
