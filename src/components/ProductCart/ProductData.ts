import OneBottle from "../../assets/images/bottle/1bundle.webp?fit=inside&format=webp&quality=80&withoutEnlargement&imagetools";
import TwoBottles from "../../assets/images/bottle/2bundle.webp?fit=inside&format=webp&quality=80&withoutEnlargement&imagetools";
import ThreeBottles from "../../assets/images/bottle/3bundle.webp?fit=inside&format=webp&quality=80&withoutEnlargement&imagetools";

/**
 * @typedef {Object} Product
 * @property {string} tagText
 * @property {string} title
 * @property {string} supply
 * @property {string} pricePerBottle - Base price per bottle
 * @property {string} subscriptionPricePerBottle - Price per bottle with subscription
 * @property {string} subscriptionDiscount - Percentage discount for subscription
 * @property {string} oldTotal - Original total price
 * @property {string} newTotal - Discounted total price (one-time purchase)
 * @property {string} subscriptionTotal - Discounted total price with subscription
 * @property {string} shippingInfo
 * @property {string} shippingInfoSubscribe - Shipping information when subscribing
 * @property {string} imageUrl
 * @property {string} checkoutUrl - URL for one-time purchase
 * @property {string} subscriptionCheckoutUrl - URL for subscription purchase
 * @property {boolean} isFeatured
 * @property {string} buttonText
 * @property {string} priceTopSymbol
 * @property {Object[]} valueProps
 * @property {string} savings
 * @property {Object[]} subscriptionValueProps - Additional benefits for subscription
 */

export const productsData = [
  // 3 BOTTLES (FEATURED)
  {
    tagText: "BALLS TO THE WALL",
    title: "6 BOTTLES",
    supply: "90 DAY SUPPLY",
    pricePerBottle: "29.50",
    subscriptionPricePerBottle: "19.50", // 20% discount
    subscriptionDiscount: "34%",
    emailDiscount: "20% OFF",
    oldTotal: "$177",
    newTotal: "$177",
    subscriptionTotal: "$117",
    shippingInfo: "+ FREE SHIPPING",
    shippingInfoSubscribe: "+ FREE SHIPPING",
    imageUrl: ThreeBottles,
    checkoutUrl: "https://links.ballsnbrains.com/go/3-bundle-fuel-x-pump-onetime-email-2-20off-mjbncwty",
    subscriptionCheckoutUrl: "https://links.ballsnbrains.com/go/3-bundle-fuel-x-pump-subscribe-email-2-20off-mjbngzmp",
    isFeatured: true,
    buttonText: "ORDER NOW",
    priceTopSymbol: "$",
    savings: "$150",
    valueProps: ["60-Days Money Back Guarantee", "Free Shipping"],
    subscriptionValueProps: [
      "Auto-Delivery Every 90 Days",
      "Free Shipping",
      "365-Days Money Back Guarantee",
      "Cancel Anytime",
    ],
  },
  // 1 BOTTLE (BASIC)
  {
    tagText: "JUST THE TIP",
    title: "2 BOTTLES",
    supply: "30 DAY SUPPLY",
    pricePerBottle: "34.50",
    subscriptionPricePerBottle: "24.50", // 15% discount
    subscriptionDiscount: "29%",
    emailDiscount: "10% OFF",
    oldTotal: "$69",
    newTotal: "$69",
    subscriptionTotal: "$49",
    shippingInfo: "+ SHIPPING!",
    shippingInfoSubscribe: "+ SHIPPING!",
    imageUrl: OneBottle,
    checkoutUrl: "https://links.ballsnbrains.com/go/1-bundle-fuel-x-pump-onetime-email-2-10off-mjbn98je",
    subscriptionCheckoutUrl: "https://links.ballsnbrains.com/go/1-bundle-fuel-x-pump-subscribe-email-2-10off-mjbnflah",
    isFeatured: false,
    buttonText: "ORDER NOW",
    priceTopSymbol: "$",
    valueProps: ["60-Days Money Back Guarantee"],
    subscriptionValueProps: [
      "Auto-Delivery Every 30 Days",
      "Free Shipping",
      "365-Days Money Back Guarantee",
      "Cancel Anytime",
    ],
  },
  // 2 BOTTLES (POPULAR)
  {
    tagText: "GOING DEEP",
    title: "4 BOTTLES",
    supply: "60 DAY SUPPLY",
    pricePerBottle: "32",
    subscriptionPricePerBottle: "22", // 17% discount
    subscriptionDiscount: "31%",
    emailDiscount: "15% OFF",
    oldTotal: "$128",
    newTotal: "$128",
    subscriptionTotal: "$88",
    shippingInfo: "+ SHIPPING!",
    shippingInfoSubscribe: "+ FREE SHIPPING",
    imageUrl: TwoBottles,
    checkoutUrl: "https://links.ballsnbrains.com/go/2-bundle-fuel-x-pump-onetime-email-2-15off-mjbna8vf",
    subscriptionCheckoutUrl: "https://links.ballsnbrains.com/go/2-bundle-fuel-x-pump-subscribe-email-2-15off-mjbngfev",
    isFeatured: false,
    buttonText: "ORDER NOW",
    priceTopSymbol: "$",
    valueProps: ["60-Days Money Back Guarantee"],
    subscriptionValueProps: [
      "Auto-Delivery Every 60 days",
      "Free Shipping",
      "365-Days Money Back Guarantee",
      "Cancel Anytime",
    ],
  },
];
