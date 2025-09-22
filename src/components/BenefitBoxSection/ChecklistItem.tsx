import React from "react";
import LazyImage from "../LazyImage/LazyImage";
import type { ChecklistItem as ChecklistItemType } from "./constants";
import check from "../../assets/images/icons/check-yellow.webp";

interface ChecklistItemProps {
  item: ChecklistItemType;
}

export const ChecklistItem: React.FC<ChecklistItemProps> = ({ item }) => {
  return (
    <li className="item__animation flex items-start text-left w-fit">
      <LazyImage
        src={check}
        alt="Check mark"
        className="w-[25px] h-auto mt-[3px] mr-[10px] 
                 max-lg:w-[25px] 
                 max-md:w-[14px] max-md:mt-[5px]"
        width={60}
        height={60}
      />
      <div
        className="tracking-normal text-black text-[20px] font-normal
                  max-lg:text-[17px] 
                  max-md:text-[17px]"
      >
        {item.text}
      </div>
    </li>
  );
};
