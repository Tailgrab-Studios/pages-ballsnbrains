import greenbanana from "../../assets/images/ingredients/green-banana.webp";
import acai from "../../assets/images/ingredients/acai.webp";
import cupuacu from "../../assets/images/ingredients/cupuacu.webp";
import yerbamate from "../../assets/images/ingredients/yerbamate.webp";

export interface ChecklistItem {
  id: string;
  text: string;
}

export interface SuperfoodItem {
  id: string;
  name: string;
  image: string;
  alt: string;
}

export const checklistItems: ChecklistItem[] = [
  { id: "1", text: "12 vitamins" },
  { id: "2", text: "9 essential minerals" },
  { id: "3", text: "Natural antioxidants & anthocyanins" },
  { id: "4", text: "Straight from the source rather than lab-made" },
  { id: "5", text: "Original superfoods from Brazilian women" },
];

export const superfoodItems: SuperfoodItem[] = [
  {
    id: "1",
    name: "Green Banana",
    image: greenbanana,
    alt: "Green Banana",
  },
  {
    id: "2",
    name: "Yerba Mate",
    image: yerbamate,
    alt: "Yerba Mate",
  },
  {
    id: "3",
    name: "Cupuaçu",
    image: cupuacu,
    alt: "Cupuaçu",
  },
  {
    id: "4",
    name: "Açaí",
    image: acai,
    alt: "Açaí",
  },
];
