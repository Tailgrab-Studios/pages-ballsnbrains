import { ArrowRight, CheckIcon, X, Star, CircleCheck } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
/* import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"; */
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ProductGallery } from "./ProductGallery";
import type { ProductGalleryImage } from "./ProductGallery";
import { getShippingDate } from "@/lib/dateUtils";

import sevings90 from "@/assets/images/carrossel/90-servings.png?fit=inside&w=1080&h=1080&format=webp&quality=100&withoutEnlargement&imagetools";
import sevings60 from "@/assets/images/carrossel/60-servings.png?fit=inside&w=1080&h=1080&format=webp&quality=100&withoutEnlargement&imagetools";
import sevings30 from "@/assets/images/carrossel/30-servings.png?fit=inside&w=1080&h=1080&format=webp&quality=100&withoutEnlargement&imagetools";
import ImageBottle from "@/assets/images/carrossel/carrossel09.png?fit=inside&w=1080&h=1080&format=webp&quality=100&withoutEnlargement&imagetools";
import Image2 from "@/assets/images/carrossel/carrossel02.webp";
import Image3 from "@/assets/images/carrossel/carrossel03.webp";
import Image4 from "@/assets/images/carrossel/carrossel04.webp";
import Image5 from "@/assets/images/carrossel/carrossel05.webp";
import Image6 from "@/assets/images/carrossel/carrossel06.webp";
import Image7 from "@/assets/images/carrossel/carrossel07.webp";
import Image8 from "@/assets/images/carrossel/carrossel08.webp";

import unitedStatesOfAmericaFlag from "@/assets/images/icons/united-states-of-america.svg";
import shippingIcon from "@/assets/images/icons/delivery.svg";

type QuantityOption = {
  id: string;
  servings: string;
  pricePerServing: string;
  badge: string;
  badgeColor: string;
  textColor: string;
  subscribePrice: string;
  subscribeSuffix?: string;
  defaultPricing: "subscribe" | "onetime";
};

type SubscriptionBenefit = {
  text: string;
  icon?: "check" | "x" | "star";
};

const quantityOptions: QuantityOption[] = [
  {
    id: "30",
    servings: "30 Servings",
    pricePerServing: "$2.23/serving",
    badge: "MOST POPULAR",
    badgeColor: "bg-[#639D3D]",
    textColor: "text-white",
    subscribePrice: "$67",
    subscribeSuffix: "",
    defaultPricing: "subscribe",
  },
  {
    id: "60",
    servings: "60 Servings",
    pricePerServing: "$2.13/serving",
    badge: "BEST VALUE",
    badgeColor: "bg-[#639D3D]",
    textColor: "text-white",
    subscribePrice: "$64",
    subscribeSuffix: "/Bottle",
    defaultPricing: "subscribe",
  },
  {
    id: "90",
    servings: "90 Servings",
    pricePerServing: "$1.97/serving",
    badge: "BEST RESULTS",
    badgeColor: "bg-[#639D3D]",
    textColor: "text-white",
    subscribePrice: "$59",
    subscribeSuffix: "/Bottle",
    defaultPricing: "subscribe",
  },
];

const subscriptionBenefitsByQuantity: Record<string, SubscriptionBenefit[]> = {
  "30": [
    { text: "20% OFF for life", icon: "check" },
    { text: "$2 cashback on your next purchase", icon: "check" },
    { text: "Free E-book Brazilian Recipes to Lose Weight", icon: "check" },
    { text: "Free Scoop", icon: "check" },
    { text: "Free Hello Ipanema Bottle", icon: "x" },
    { text: "Free Mystery Gift", icon: "x" },
    { text: "Free USA shipping", icon: "check" },
    { text: "Easily edit, skip or cancel anytime", icon: "check" },
    { text: "365 Money Back Guarantee" },
    { text: "30 day supply delivered monthly" },
  ],
  "60": [
    { text: "24% OFF for life", icon: "star" },
    { text: "$5 cashback on your next purchase", icon: "star" },
    { text: "Free E-book Brazilian Recipes to Lose Weight", icon: "check" },
    { text: "Free Scoop", icon: "check" },
    { text: "Free Hello Ipanema Bottle", icon: "x" },
    { text: "Free Mystery Gift", icon: "check" },
    { text: "Free USA shipping", icon: "check" },
    { text: "Easily edit, skip or cancel anytime", icon: "check" },
    { text: "365 Money Back Guarantee", icon: "check" },
    { text: "60 day supply delivered every 2 months", icon: "check" },
  ],
  "90": [
    { text: "30% OFF for life", icon: "star" },
    { text: "$10 cashback on your next purchase", icon: "star" },
    { text: "Free E-book Brazilian Recipes to Lose Weight", icon: "check" },
    { text: "Free Scoop", icon: "check" },
    { text: "Free Hello Ipanema Bottle", icon: "check" },
    { text: "Free Mystery Gift", icon: "check" },
    { text: "Free USA shipping", icon: "check" },
    { text: "Easily edit, skip or cancel anytime", icon: "check" },
    { text: "365 Money Back Guarantee", icon: "check" },
    { text: "90 day supply delivered every 3 months", icon: "check" },
  ],
};

/* const accordionItems = [
  { id: "who", title: "Who's it for" },
  { id: "benefits", title: "Benefits" },
  { id: "how-to-use", title: "How to use" },
  { id: "quality", title: "Quality & Certifications" },
]; */

export const NewBuyBox = () => {
  const [selectedQuantity, setSelectedQuantity] = useState("90");
  const [selectedPricing, setSelectedPricing] = useState("subscribe");
  const [purchaseLinks, setPurchaseLinks] = useState<{
    subscribe: Record<string, string>;
    onetime?: string;
  }>({ subscribe: {} });

  useEffect(() => {
    if (typeof document === "undefined") {
      return;
    }

    const subscribeLinks = quantityOptions.reduce((acc, option) => {
      const meta = document.querySelector<HTMLMetaElement>(
        `meta[name="buy-link-${option.id}"]`
      );

      if (meta?.content) {
        acc[option.id] = meta.content;
      }

      return acc;
    }, {} as Record<string, string>);

    const onetimeMeta = document.querySelector<HTMLMetaElement>(
      'meta[name="buy-link-onetime"]'
    );

    setPurchaseLinks({
      subscribe: subscribeLinks,
      onetime: onetimeMeta?.content ?? undefined,
    });
  }, []);

  const handlePricingChange = (value: string) => {
    setSelectedPricing(value);

    if (value === "onetime") {
      setSelectedQuantity("30");
    }
  };

  const selectedQuantityOption = useMemo(
    () =>
      quantityOptions.find((option) => option.id === selectedQuantity) ??
      quantityOptions[0],
    [selectedQuantity]
  );

  const benefitList =
    subscriptionBenefitsByQuantity[selectedQuantity] ??
    subscriptionBenefitsByQuantity["30"];

  const defaultQuantityId = quantityOptions[0]?.id;
  const subscribeHref =
    purchaseLinks.subscribe[selectedQuantity] ??
    (defaultQuantityId
      ? purchaseLinks.subscribe[defaultQuantityId]
      : undefined);

  const checkoutHref =
    selectedPricing === "subscribe"
      ? subscribeHref ?? "#"
      : purchaseLinks.onetime ?? "#";

  const baseGalleryImages = useMemo<ProductGalleryImage[]>(
    () => [
      { id: "img-2", src: ImageBottle, alt: "Hello Ipanema lifestyle image 2" },
      { id: "img-3", src: Image2, alt: "Hello Ipanema lifestyle image 2" },
      { id: "img-4", src: Image3, alt: "Hello Ipanema lifestyle image 3" },
      { id: "img-5", src: Image4, alt: "Hello Ipanema lifestyle image 4" },
      { id: "img-6", src: Image5, alt: "Hello Ipanema lifestyle image 5" },
      { id: "img-7", src: Image6, alt: "Hello Ipanema lifestyle image 6" },
      { id: "img-8", src: Image7, alt: "Hello Ipanema lifestyle image 7" },
      { id: "img-9", src: Image8, alt: "Hello Ipanema lifestyle image 8" },
    ],
    []
  );

  const heroImageByQuantity: Record<string, ProductGalleryImage> = useMemo(
    () => ({
      "30": {
        id: "hero-30",
        src: sevings30,
        alt: "Hello Ipanema 30 servings packaging",
      },
      "60": {
        id: "hero-60",
        src: sevings60,
        alt: "Hello Ipanema 60 servings packaging",
      },
      "90": {
        id: "hero-90",
        src: sevings90,
        alt: "Hello Ipanema 90 servings packaging",
      },
    }),
    []
  );

  const galleryImages = useMemo(() => {
    const heroImage = heroImageByQuantity[selectedQuantity];
    if (!heroImage) {
      return baseGalleryImages;
    }

    const otherImages = baseGalleryImages.filter(
      (image) => image.id !== heroImage.id
    );

    return [heroImage, ...otherImages];
  }, [baseGalleryImages, heroImageByQuantity, selectedQuantity]);

  return (
    <div
      className="flex w-full h-full flex-col items-start md:gap-8 px-0 py-12 lg:flex-row max-w-[1110px] mx-auto"
      id="buy"
    >
      {/* Left side - Product Image */}
      <div className="max-w-[540px] lg:max-w-full flex w-full lg:w-[48%] h-full mx-auto">
        <ProductGallery key={selectedQuantity} images={galleryImages} />
      </div>

      {/* Right side - Product Details */}
      <div className="flex w-full max-w-[720px] flex-col gap-10 lg:flex-1 mx-auto p-4">
        {/* Quantity Selection */}
        <section>
          <div className="text-center mb-12 mx-auto">
            <div className="flex flex-col items-center justify-center lg:items-start lg:justify-start gap-4 mb-6">
              <div className="flex flex-row items-start gap-2">
                {/* Repeat star five times */}
                <div className="flex items-start gap-1">
                  {[...Array(5)].map((_, index) => (
                    <Star
                      className="text-yellow-400 fill-yellow-400 w-[20px]"
                      key={index}
                    />
                  ))}
                </div>
                <span>
                  Excellent <strong>4.8</strong> | <strong>12,000+</strong>{" "}
                  Trusted Reviews
                </span>
              </div>
              <h2 className="text-3xl md:text-3xl font-bold text-black">
                Daily Food Craving Control
              </h2>
              <p className="font-semibold text-start">
                Transform Your Relationship With Food Forever
              </p>
              <ul className="text-start space-y-2 md:text-center">
                <li className="flex items-center gap-2">
                  <CircleCheck className="text-green-600 fill-green-300/20 min-w-[24px]" />{" "}
                  The only daily blend formulated to naturally boost GLP-1
                </li>
                <li className="flex items-center gap-2">
                  <CircleCheck className="text-green-600 fill-green-300/20 min-w-[24px]" />{" "}
                  Delicious tropical taste from real Brazilian superfoods
                </li>
                <li className="flex items-center gap-2">
                  <CircleCheck className="text-green-600 fill-green-300/20 min-w-[24px]" />{" "}
                  Sugar Free, Low Calories & No Artificial Junk
                </li>
                <li className="flex items-center gap-2">
                  <CircleCheck className="text-green-600 fill-green-300/20 min-w-[24px]" />{" "}
                  Doctor-formulated to target the root cause of cravings
                </li>
                <li className="flex items-center gap-2">
                  <CircleCheck className="text-green-600 fill-green-300/20 min-w-[24px]" />{" "}
                  Costs a fraction of synthetic GLP-1 injections
                </li>
              </ul>
            </div>
            <div className="flex w-full justify-center lg:justify-start">
              <ul className="flex w-fit px-6 gap-4 items-center justify-start bg-white rounded-full p-2 border border-[#000]/20">
                <li className="font-semibold flex items-center gap-2">
                  <div>
                    <img
                      src={shippingIcon}
                      alt="Shipping Icon"
                      className="w-[32px] h-[32px]"
                    />
                  </div>
                  <p className="text-[12px]">
                    Ships by{" "}
                    <strong className="text-green-700">
                      {getShippingDate()}
                    </strong>
                  </p>
                </li>
                <li className="flex font-semibold items-center gap-2">
                  {/* Import EUA Flag Responsive Image */}
                  <div>
                    <img
                      src={unitedStatesOfAmericaFlag}
                      alt="United States of America Flag"
                      className="w-[26px] h-[26px]"
                    />
                  </div>
                  <p className="text-[12px]">
                    Expedited{" "}
                    <strong className="text-red-600">USPS Shipping</strong>
                  </p>
                </li>
              </ul>
            </div>
          </div>
          <p className="text-base font-semibold text-[#0c3d3d]">
            SELECT QUANTITY:
          </p>

          <div className="mt-4 grid grid-cols-3 gap-2 md:gap-4">
            {quantityOptions.map((option) => {
              const isSelected = selectedQuantity === option.id;

              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isSelected}
                  className={`group flex h-full min-h-[128px] flex-col hover:cursor-pointer overflow-hidden rounded-[8px] border bg-white text-left transition-all duration-200 focus-visible:ring-2 focus-visible:ring-[#0c3d3d] focus-visible:ring-offset-2 focus-visible:ring-offset-white ${
                    isSelected
                      ? "border-black shadow-[0_8px_18px_rgba(0,0,0,0.12)]"
                      : "border-[#d9d9d9] hover:border-black/70 hover:shadow-[0_8px_18px_rgba(0,0,0,0.08)]"
                  }`}
                  onClick={() => {
                    setSelectedQuantity(option.id);
                    if (option.defaultPricing) {
                      setSelectedPricing(option.defaultPricing);
                    }
                  }}
                >
                  <span
                    className={`flex h-10 items-center justify-center px-4 text-[0.7rem] font-semibold uppercase text-center ${option.badgeColor} ${option.textColor}`}
                  >
                    {option.badge}
                  </span>
                  <div className="flex flex-1 flex-col items-center justify-center gap-1 p-4 text-center">
                    <p className="text-base font-bold text-[#1b1b1b] sm:text-[18px]">
                      {option.servings}
                    </p>
                    <p className="text-[12px] text-[#707070] sm:text-base">
                      {option.pricePerServing}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Pricing Options */}
        <section>
          <p className="text-base font-semibold text-[#0c3d3d]">
            CHOOSE YOUR PRICE:
          </p>

          <RadioGroup
            value={selectedPricing}
            onValueChange={handlePricingChange}
            className="mt-4 space-y-6"
          >
            {/* Subscribe & Save Option */}
            <label
              htmlFor="pricing-subscribe"
              className={`block cursor-pointer rounded-[8px] border transition-shadow duration-200 focus-within:ring-2 focus-within:ring-[#0c3d3d] focus-within:ring-offset-2 focus-within:ring-offset-white ${
                selectedPricing === "subscribe"
                  ? "border-[#0c3d3d] shadow-[0px_16px_36px_rgba(0,0,0,0.14)]"
                  : "border-[#e5e5e5] hover:border-[#FFF]/70"
              }`}
            >
              <div className="rounded-3xl p-4">
                <div className="flex gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <RadioGroupItem
                      value="subscribe"
                      id="pricing-subscribe"
                      className="mt-1 h-7 w-7 shrink-0 rounded-full border-[3px] border-[#c9d7cf] bg-white transition-colors focus-visible:ring-[#00a651] data-[state=checked]:border-[#00a651] data-[state=checked]:bg-white [&_[data-slot=radio-group-indicator]_svg]:size-[14px] [&_[data-slot=radio-group-indicator]_svg]:fill-[#00a651] [&_[data-slot=radio-group-indicator]_svg]:text-[#00a651]"
                    />
                    <span className="text-lg font-bold uppercase text-[#008b0e] sm:text-xl">
                      Subscribe & Save
                    </span>
                  </div>

                  <div className="text-left sm:text-right">
                    <p className="text-2xl font-bold text-[#008b0e] sm:text-[24px]">
                      {selectedQuantityOption.subscribePrice}
                      {selectedQuantityOption.subscribeSuffix ? (
                        <span className="ml-1 text-base sm:text-lg">
                          {selectedQuantityOption.subscribeSuffix}
                        </span>
                      ) : null}
                    </p>
                  </div>
                </div>

                <div className="mt-4 border-t border-[#d9dddb] pt-4">
                  <ul className="space-y-3">
                    {benefitList.map((benefit) => {
                      const iconType = benefit.icon ?? "check";

                      let IconComponent = CheckIcon;
                      let iconWrapperClasses = "bg-[#00a651]/10";
                      let iconClasses = "text-[#00a651]";
                      let wrapperExtraClasses = "";
                      let duplicateIconCount = 1;

                      if (iconType === "x") {
                        IconComponent = X;
                        iconWrapperClasses = "bg-[#ff4b2a]/10";
                        iconClasses = "text-[#ff4b2a]";
                      } else if (iconType === "star") {
                        IconComponent = Star;
                        iconWrapperClasses = "";
                        iconClasses = "fill-[#f59e0b] text-[#f59e0b]";
                        if (selectedQuantity === "90") {
                          duplicateIconCount = 2;
                          wrapperExtraClasses = "";
                        }
                      }

                      return (
                        <li
                          key={benefit.text}
                          className="flex items-start gap-2 text-sm text-[#0a2626] sm:text-base"
                        >
                          <span
                            className={`mt-0.5 flex min-h-5 min-w-5 items-center justify-center rounded-full ${iconWrapperClasses} ${wrapperExtraClasses}`}
                          >
                            {Array.from({ length: duplicateIconCount }).map(
                              (_, index) => (
                                <IconComponent
                                  key={`${benefit.text}-icon-${index}`}
                                  className={`h-5 w-5 ${iconClasses}`}
                                />
                              )
                            )}
                          </span>
                          <span>{benefit.text}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </label>

            {/* Divider */}
            <div className="flex items-center gap-3 text-xs font-semibold uppercase text-[#0c3d3d]/70 sm:justify-center sm:text-sm">
              <span className="h-px flex-1 bg-[#d9d9d9]" />
              <span>OR</span>
              <span className="h-px flex-1 bg-[#d9d9d9]" />
            </div>

            {/* One-time Purchase Option */}
            <label
              htmlFor="pricing-onetime"
              className={`block cursor-pointer border rounded-[6px] transition-shadow duration-200 focus-within:ring-2 focus-within:ring-[#0c3d3d] focus-within:ring-offset-2 focus-within:ring-offset-white ${
                selectedPricing === "onetime"
                  ? "border-[#0c3d3d] shadow-[0px_16px_36px_rgba(0,0,0,0.14)]"
                  : "border-[#e5e5e5] hover:border-[#0c3d3d]/70"
              }`}
            >
              <div className="flex gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <RadioGroupItem
                    value="onetime"
                    id="pricing-onetime"
                    className="mt-1 h-7 w-7 shrink-0 border-[3px] rounded-full border-[#c9d7cf] bg-white transition-colors focus-visible:ring-[#00a651] data-[state=checked]:border-[#00a651] data-[state=checked]:bg-white [&_[data-slot=radio-group-indicator]_svg]:size-[14px] [&_[data-slot=radio-group-indicator]_svg]:fill-[#00a651] [&_[data-slot=radio-group-indicator]_svg]:text-[#00a651]"
                  />
                  <div>
                    <span className="text-lg font-bold uppercase text-[#008b0e] sm:text-xl">
                      Buy One Time
                    </span>
                    <p className="mt-1 text-sm italic text-gray-600 sm:text-base">
                      Only includes free shipping
                    </p>
                  </div>
                </div>

                <p className="text-2xl font-bold text-[#008b0e] sm:text-[24px]">
                  $84
                </p>
              </div>
            </label>
          </RadioGroup>
        </section>

        {/* Add to Cart Button */}
        <Button
          asChild
          className="flex h-auto w-full items-center justify-center gap-3 rounded-full bg-[#00ad21] py-5 text-lg font-semibold text-white transition-colors hover:bg-[#009a1e]/90 sm:text-xl"
        >
          <a href={checkoutHref}>
            <span>Add to Cart</span>
            <ArrowRight className="h-5 w-5" />
          </a>
        </Button>

        {/* Placeholder for additional sections */}
        {/* <Accordion
          type="single"
          collapsible
          className="mt-4 border-b border[#d9dddb]"
        >
          {accordionItems.map((item) => (
            <AccordionItem
              key={item.id}
              value={item.id}
              className="border-t border-[#d9dddb]"
            >
              <AccordionTrigger className="py-5 text-left text-lg font-semibold text-[#0c3d3d] sm:text-xl">
                {item.title}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-sm text-[#506060] sm:text-base">
                Conteúdo disponível em breve.
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion> */}
      </div>
    </div>
  );
};
