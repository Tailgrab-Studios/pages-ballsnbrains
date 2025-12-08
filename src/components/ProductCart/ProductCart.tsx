import { useState, useCallback, useRef, useEffect } from "react";
import ProductCard from "./ProductCard";
import { productsData } from "./ProductData";
import OneBottleUpsellModal from "./OneBottleUpsellModal";
import SubscriptionUpsellModal from "./SubscriptionUpsellModal";

const ProductCart = () => {
  const [isUpsellModalOpen, setIsUpsellModalOpen] = useState(false);
  const [isSubscriptionUpsellModalOpen, setIsSubscriptionUpsellModalOpen] = useState(false);
  const [isUpsellEnabled, setIsUpsellEnabled] = useState(false);
  const hasSeenUpsellRef = useRef(false);
  const hasSeenSubscriptionUpsellRef = useRef(false);

  // Check if upsell popup is enabled via meta tag
  useEffect(() => {
    const metaTag = document.querySelector<HTMLMetaElement>(
      'meta[name="upsell-popup-enabled"]'
    );
    const isEnabled = metaTag?.content?.toLowerCase() === "true";
    setIsUpsellEnabled(isEnabled);
  }, []);

  // Build checkout URL with current query params
  const queryString = window.location.search;
  const searchParams = new URLSearchParams(queryString);
  const paramsString = searchParams.toString();

  // URL for the Buy 2 Get 2 Free upsell offer (one-time)
  const upsellCheckoutUrl = "https://track.ballsnbrains.com/click/7";
  const dynamicUpsellUrl = paramsString
    ? `${upsellCheckoutUrl}${
        upsellCheckoutUrl.includes("?") ? "&" : "?"
      }${paramsString}`
    : upsellCheckoutUrl;

  // URL for the subscription upsell offer
  const subscriptionUpsellCheckoutUrl = "https://track.ballsnbrains.com/click/8";
  const dynamicSubscriptionUpsellUrl = paramsString
    ? `${subscriptionUpsellCheckoutUrl}${
        subscriptionUpsellCheckoutUrl.includes("?") ? "&" : "?"
      }${paramsString}`
    : subscriptionUpsellCheckoutUrl;

  // Find the original 1 bottle checkout URL (one-time)
  const oneBottleProduct = productsData.find((p) =>
    p.title.includes("2 BOTTLE")
  );
  const oneBottleCheckoutUrl = oneBottleProduct?.checkoutUrl || "";
  const dynamicOneBottleUrl = paramsString
    ? `${oneBottleCheckoutUrl}${
        oneBottleCheckoutUrl.includes("?") ? "&" : "?"
      }${paramsString}`
    : oneBottleCheckoutUrl;

  // Find the original 1 bottle subscription checkout URL
  const oneBottleSubscriptionUrl =
    oneBottleProduct?.subscriptionCheckoutUrl || "";
  const dynamicOneBottleSubscriptionUrl = paramsString
    ? `${oneBottleSubscriptionUrl}${
        oneBottleSubscriptionUrl.includes("?") ? "&" : "?"
      }${paramsString}`
    : oneBottleSubscriptionUrl;

  const handleOneBottleClick = useCallback(
    (isSubscription: boolean) => {
      // If subscription is selected
      if (isSubscription) {
        // If upsell is disabled via meta tag, go directly to checkout
        if (!isUpsellEnabled) {
          window.open(dynamicOneBottleSubscriptionUrl, "_blank");
          return;
        }

        // Check if subscription upsell has already been shown
        if (hasSeenSubscriptionUpsellRef.current) {
          // If already shown, go directly to checkout
          window.open(dynamicOneBottleSubscriptionUrl, "_blank");
          return;
        }

        // Show subscription upsell modal for the first time
        setIsSubscriptionUpsellModalOpen(true);
        return;
      }

      // If upsell is disabled via meta tag, go directly to checkout
      if (!isUpsellEnabled) {
        window.open(dynamicOneBottleUrl, "_blank");
        return;
      }

      // For one-time purchase, check if upsell has already been shown
      if (hasSeenUpsellRef.current) {
        // If already shown, go directly to checkout
        window.open(dynamicOneBottleUrl, "_blank");
        return;
      }

      // Show modal for the first time (one-time purchase only)
      setIsUpsellModalOpen(true);
    },
    [dynamicOneBottleUrl, dynamicOneBottleSubscriptionUrl, isUpsellEnabled]
  );

  const handleCloseModal = () => {
    // Mark upsell as shown in memory only
    hasSeenUpsellRef.current = true;
    setIsUpsellModalOpen(false);
  };

  const handleCloseSubscriptionModal = () => {
    // Mark subscription upsell as shown in memory only
    hasSeenSubscriptionUpsellRef.current = true;
    setIsSubscriptionUpsellModalOpen(false);
  };

  return (
    <>
      <section
        id="comprar"
        className="p-4 md:p-8 bg-[#585858]/5 py-12 lg:py-18"
        aria-labelledby="product-title"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2
              id="product-title"
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-2"
            >
              🔥 MAKE YOUR BALLS GREAT AGAIN 🔥
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
            {productsData.map((product, index) => (
              <ProductCard
                key={index}
                tagText={product.tagText}
                title={product.title}
                supply={product.supply}
                pricePerBottle={product.pricePerBottle}
                subscriptionPricePerBottle={product.subscriptionPricePerBottle}
                subscriptionDiscount={product.subscriptionDiscount}
                oldTotal={product.oldTotal}
                newTotal={product.newTotal}
                subscriptionTotal={product.subscriptionTotal}
                shippingInfo={product.shippingInfo}
                shippingInfoSubscribe={product.shippingInfoSubscribe}
                imageUrl={product.imageUrl}
                checkoutUrl={product.checkoutUrl}
                subscriptionCheckoutUrl={product.subscriptionCheckoutUrl}
                isFeatured={product.isFeatured}
                buttonText={product.buttonText}
                priceTopSymbol={product.priceTopSymbol}
                valueProps={product.valueProps || []}
                subscriptionValueProps={product.subscriptionValueProps || []}
                bundlesAvailable={12}
                onOneBottleClick={
                  product.title.includes("2 BOTTLE")
                    ? handleOneBottleClick
                    : undefined
                }
              />
            ))}
          </div>
        </div>
      </section>

      <OneBottleUpsellModal
        isOpen={isUpsellModalOpen}
        onClose={handleCloseModal}
        acceptUrl={dynamicUpsellUrl}
        declineUrl={dynamicOneBottleUrl}
      />

      <SubscriptionUpsellModal
        isOpen={isSubscriptionUpsellModalOpen}
        onClose={handleCloseSubscriptionModal}
        acceptUrl={dynamicSubscriptionUpsellUrl}
        declineUrl={dynamicOneBottleSubscriptionUrl}
      />
    </>
  );
};

export default ProductCart;
