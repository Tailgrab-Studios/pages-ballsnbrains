import OneBottle from "@/assets/images/bottle/1pouch-balls.png";
import TwoBottles from "@/assets/images/bottle/2pouch-balls.png";
import ThreeBottles from "@/assets/images/bottle/3pouch-balls.png";

// ============================================
// CONFIGURAÇÃO BASE - EDITE APENAS AQUI
// ============================================

/** Preço original de 1 pouch (preço de referência para cálculo de desconto) */
const ORIGINAL_PRICE_PER_POUCH = 69;

/** Configuração base dos produtos */
const PRODUCTS_CONFIG = [
  {
    quantity: 3,
    pricePerPouch: 59, // Preço por pouch na compra única
    subscriptionPricePerPouch: 39, // Preço por pouch na assinatura
    emailDiscount: "20% OFF", // Desconto por email
    tagText: "BALLS TO THE WALL",
    supply: "90 DAY SUPPLY",
    shippingInfo: "+ FREE SHIPPING",
    shippingInfoSubscribe: "+ FREE SHIPPING",
    imageUrl: ThreeBottles,
    checkoutUrl: "https://links.ballsnbrains.com/go/3-mushroom-coffe-tmc-onetime-emailpage-1-mkyz948v?reffer=email-page-tmc",
    subscriptionCheckoutUrl: "https://links.ballsnbrains.com/go/3-mushroom-coffe-tmc-subscribe-emailpage-1-mkyzcdtd?reffer=email-page-tmc",
    isFeatured: true,
    valueProps: ["60-Days Money Back Guarantee", "Free Shipping"],
    subscriptionValueProps: [
      "Auto-Delivery Every 90 Days",
      "Free Shipping",
      "365-Days Money Back Guarantee",
      "Cancel Anytime",
    ],
  },
  {
    quantity: 1,
    pricePerPouch: 69, // Preço por pouch na compra única
    subscriptionPricePerPouch: 49, // Preço por pouch na assinatura
    emailDiscount: "10% OFF", // Desconto por email
    tagText: "JUST THE TIP",
    supply: "30 DAY SUPPLY",
    shippingInfo: "+ SHIPPING!",
    shippingInfoSubscribe: "+ SHIPPING!",
    imageUrl: OneBottle,
    checkoutUrl: "https://links.ballsnbrains.com/go/1-mushroom-coffe-tmc-onetime-emailpage-1-mkyz85p0?reffer=email-page-tmc",
    subscriptionCheckoutUrl: "https://links.ballsnbrains.com/go/1-mushroom-coffe-tmc-subscribe-emailpage-1-mkyzba0s?reffer=email-page-tmc",
    isFeatured: false,
    valueProps: ["60-Days Money Back Guarantee"],
    subscriptionValueProps: [
      "Auto-Delivery Every 30 Days",
      "365-Days Money Back Guarantee",
      "Cancel Anytime",
    ],
  },
  {
    quantity: 2,
    pricePerPouch: 64, // Preço por pouch na compra única
    subscriptionPricePerPouch: 44, // Preço por pouch na assinatura
    emailDiscount: "15% OFF", // Desconto por email
    tagText: "GOING DEEP",
    supply: "60 DAY SUPPLY",
    shippingInfo: "+ SHIPPING!",
    shippingInfoSubscribe: "+ FREE SHIPPING",
    imageUrl: TwoBottles,
    checkoutUrl: "https://links.ballsnbrains.com/go/2-mushroom-coffe-tmc-onetime-emailpage-1-mkyz8rf8?reffer=email-page-tmc",
    subscriptionCheckoutUrl: "https://links.ballsnbrains.com/go/2-mushroom-coffe-tmc-subscribe-emailpage-1-mkyzbruw?reffer=email-page-tmc",
    isFeatured: false,
    valueProps: ["60-Days Money Back Guarantee"],
    subscriptionValueProps: [
      "Auto-Delivery Every 60 days",
      "Free Shipping",
      "365-Days Money Back Guarantee",
      "Cancel Anytime",
    ],
  },
] as const;

// ============================================
// FUNÇÕES DE CÁLCULO AUTOMÁTICO
// ============================================

/** Formata número para preço (sem casas decimais se for inteiro) */
const formatPrice = (price: number): string => {
  return price % 1 === 0 ? price.toString() : price.toFixed(2);
};

/** Calcula porcentagem de desconto */
const calculateDiscountPercentage = (
  originalPrice: number,
  discountedPrice: number,
): string => {
  const discount = ((originalPrice - discountedPrice) / originalPrice) * 100;
  return `${Math.round(discount)}%`;
};

/** Calcula economia total */
const calculateSavings = (
  originalTotal: number,
  discountedTotal: number,
): string => {
  return `$${originalTotal - discountedTotal}`;
};

/** Gera título do produto baseado na quantidade */
const generateTitle = (quantity: number): string => {
  return quantity === 1 ? "1 POUCH" : `${quantity} POUCHES`;
};

// ============================================
// DADOS GERADOS AUTOMATICAMENTE
// ============================================

export const productsData = PRODUCTS_CONFIG.map((config) => {
  const { quantity, pricePerPouch, subscriptionPricePerPouch, ...restConfig } =
    config;

  // Cálculos automáticos
  const originalTotal = ORIGINAL_PRICE_PER_POUCH * quantity;
  const newTotal = pricePerPouch * quantity;
  const subscriptionTotal = subscriptionPricePerPouch * quantity;

  // Desconto da assinatura comparado ao preço original
  const subscriptionDiscount = calculateDiscountPercentage(
    ORIGINAL_PRICE_PER_POUCH,
    subscriptionPricePerPouch,
  );

  // Economia comparada ao preço original
  const savings = calculateSavings(originalTotal, subscriptionTotal);

  return {
    ...restConfig,
    title: generateTitle(quantity),
    pricePerBottle: formatPrice(pricePerPouch),
    subscriptionPricePerBottle: formatPrice(subscriptionPricePerPouch),
    subscriptionDiscount,
    oldTotal: `$${originalTotal}`,
    newTotal: `$${newTotal}`,
    subscriptionTotal: `$${subscriptionTotal}`,
    buttonText: "ORDER NOW",
    priceTopSymbol: "$",
    savings,
  };
});
