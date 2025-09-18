import React from "react";
import LazyImage from "../LazyImage/LazyImage";
import type { SuperfoodItem as SuperfoodItemType } from "./constants";

interface SuperfoodItemProps {
  item: SuperfoodItemType;
}

export const SuperfoodItem: React.FC<SuperfoodItemProps> = ({ item }) => {
  return (
    <div className="flex flex-col gap-[5px] justify-center items-center">
      <div className="w-[124px] max-xl:w-[84px] max-lg:w-[74px] max-md:w-[64px]">
        <LazyImage
          src={item.image}
          alt={item.alt}
          className="w-full h-auto object-contain"
          width={1081}
          height={1081}
        />
      </div>
      <div
        className="tracking-normal font-semibold text-black
                  text-[17px] max-lg:text-[18px] max-md:text-[14px]"
      >
        {item.name}
      </div>
    </div>
  );
};
