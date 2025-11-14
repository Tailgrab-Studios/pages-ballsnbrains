import OneBottle from "../../assets/images/bottle/1bottle-balls.png?fit=inside&format=webp&quality=80&withoutEnlargement&imagetools";
import TwoBottles from "../../assets/images/bottle/2bottle-balls.png?fit=inside&format=webp&quality=80&withoutEnlargement&imagetools";
import ThreeBottles from "../../assets/images/bottle/4bottle-balls.png?fit=inside&format=webp&quality=80&withoutEnlargement&imagetools";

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
    tagText: "BEST VALUE – Limited Offer!",
    title: "BUY 3 GET 1 BOTTLE",
    supply: "120 DAY SUPPLY",
    pricePerBottle: "49",
    subscriptionPricePerBottle: "37", // 20% discount
    subscriptionDiscount: "20%",
    oldTotal: "$396",
    newTotal: "$196",
    subscriptionTotal: "$148",
    shippingInfo: "+ FREE SHIPPING",
    shippingInfoSubscribe: "+ FREE SHIPPING",
    imageUrl: ThreeBottles,
    checkoutUrl: "https://track.ballsnbrains.com/click/3",
    subscriptionCheckoutUrl: "https://track.ballsnbrains.com/click/6",
    isFeatured: true,
    buttonText: "ORDER NOW",
    priceTopSymbol: "$",
    savings: "$150",
    valueProps: [
      "60-Days Money Back Guarantee",
      "You Save $150!",
      "Free Shipping",
    ],
    subscriptionValueProps: [
      "Auto-Delivery Every 90 Days",
      "Free Shipping",
      "365-Days Money Back Guarantee",
      "Cancel Anytime",
    ],
  },
  // 1 BOTTLE (BASIC)
  {
    tagText: "Basic",
    title: "1 BOTTLE",
    supply: "30 DAY SUPPLY",
    pricePerBottle: "79",
    subscriptionPricePerBottle: "60", // 15% discount
    subscriptionDiscount: "20%",
    oldTotal: "$99",
    newTotal: "$79",
    subscriptionTotal: "$60",
    shippingInfo: "+ SHIPPING!",
    shippingInfoSubscribe: "+ FREE SHIPPING",
    imageUrl: OneBottle,
    checkoutUrl: "https://track.ballsnbrains.com/click/1",
    subscriptionCheckoutUrl: "https://track.ballsnbrains.com/click/4",
    isFeatured: false,
    buttonText: "ORDER NOW",
    priceTopSymbol: "$",
    valueProps: ["60-Days Money Back Guarantee"],
    subscriptionValueProps: [
      "Auto-Delivery Every 30 Days",
      "365-Days Money Back Guarantee",
      "Cancel Anytime",
    ],
  },
  // 2 BOTTLES (POPULAR)
  {
    tagText: "Most Popular",
    title: "2 BOTTLES",
    supply: "60 DAY SUPPLY",
    pricePerBottle: "59",
    subscriptionPricePerBottle: "59", // 17% discount
    subscriptionDiscount: "20%",
    oldTotal: "$198",
    newTotal: "$118",
    subscriptionTotal: "$118",
    shippingInfo: "+ SHIPPING!",
    shippingInfoSubscribe: "+ FREE SHIPPING",
    imageUrl: TwoBottles,
    checkoutUrl: "https://track.ballsnbrains.com/click/2",
    subscriptionCheckoutUrl: "https://track.ballsnbrains.com/click/5",
    isFeatured: false,
    buttonText: "ORDER NOW",
    priceTopSymbol: "$",
    valueProps: ["60-Days Money Back Guarantee"],
    subscriptionValueProps: [
      "Auto-Delivery Every 60 days",
      "365-Days Money Back Guarantee",
      "Cancel Anytime",
    ],
  },
];
