import type { BundleConfig } from "../context/ProductContext";
import pouch1 from "@/assets/images/bottle/1pouch-balls.png?fit=inside&format=webp&quality=70&withoutEnlargement&imagetools";
import pouch2 from "@/assets/images/bottle/2pouch-balls.png?fit=inside&format=webp&quality=70&withoutEnlargement&imagetools";
import pouch3 from "@/assets/images/bottle/3pouch-balls.png?fit=inside&format=webp&quality=70&withoutEnlargement&imagetools";

export const bundles: BundleConfig[] = [
  {
    id: "bundle-1",
    name: "1 Pouch",
    quantity: 1,
    images: {
      main: pouch1,
      kit: [],
    },
    subscription: {
      price: 49,
      title: "Monthly Subscription",
    },
    onetime: {
      price: 69,
      originalPrice: 60,
      title: "One-Time Purchase",
    }
  },
  {
    id: "bundle-2",
    name: "2 Pouches",
    quantity: 2,
    images: {
      main: pouch2,
      kit: [],
    },
    subscription: {
      price: 88,
      title: "Every 2 Months",
    },
    onetime: {
      price: 128,
      originalPrice: 128,
      title: "One-Time Purchase",
    }
  },
  {
    id: "bundle-3",
    name: "3 Pouches",
    quantity: 3,
    images: {
      main: pouch3,
      kit: [],
    },
    subscription: {
      price: 117,
      title: "Every 3 Months",
    },
    onetime: {
      price: 177,
      originalPrice: 177,
      title: "One-Time Purchase",
    }
  },
];
