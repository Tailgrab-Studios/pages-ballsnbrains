import type { ProductOption } from "../context/ProductContext";
import pouch1 from "@/assets/images/bottle/1pouch-balls.png";
import pouch2 from "@/assets/images/bottle/2pouch-balls.png";
import pouch3 from "@/assets/images/bottle/3pouch-balls.png";



export const products: ProductOption[] = [
  {
    id: "massager",
    name: "1 Pouch - Every 1 Month",
    title: "Monthly Subscription", // Matches the text in VariantSelector for now, though it seems odd. Or maybe "Massager Only"
    price: 139.00,
    originalPrice: 300.00,
    mainImage: pouch1,
    kitImages: [],
    purchaseLink: "/cart/add?id=47121650483440",
  },
  {
    id: "massager-heating-pad",
    name: "2 Pouches - Every 2 Months",
    title: "Every 2 Months",
    price: 179.00,
    originalPrice: 440.00,
    mainImage: pouch2,
    kitImages: [],
    purchaseLink: "/cart/add?id=47233626439920",
  },
  {
    id: "massager-pillow",
    name: "3 Pouches - Every 1 Months",
    title: "Every 3 Months",
    price: 199.00,
    originalPrice: 540.00,
    mainImage: pouch3,
    kitImages: [],
    purchaseLink: "/cart/add?id=46855755497712",
  },
];
