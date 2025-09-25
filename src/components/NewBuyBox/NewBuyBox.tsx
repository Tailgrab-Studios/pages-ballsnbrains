import { ArrowRight, CheckIcon } from "lucide-react";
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

import Image1 from "@/assets/images/carrossel/carrossel01.webp";
import Image2 from "@/assets/images/carrossel/carrossel02.webp";
import Image3 from "@/assets/images/carrossel/carrossel03.webp";
import Image4 from "@/assets/images/carrossel/carrossel04.webp";
import Image5 from "@/assets/images/carrossel/carrossel05.webp";
import Image6 from "@/assets/images/carrossel/carrossel06.webp";

type QuantityOption = {
  id: string;
  servings: string;
  pricePerServing: string;
  badge: string;
  badgeColor: string;
  textColor: string;
  subscribePrice: string;
  subscribeSuffix?: string;
};

const quantityOptions: QuantityOption[] = [
  {
    id: "30",
    servings: "30 Servings",
    pricePerServing: "$2.23/serving",
    badge: "MOST POPULAR",
    badgeColor: "bg-[#023d3d]",
    textColor: "text-white",
    subscribePrice: "$67",
    subscribeSuffix: "/mo",
  },
  {
    id: "60",
    servings: "60 Servings",
    pricePerServing: "$2.13/serving",
    badge: "BEST VALUE",
    badgeColor: "bg-[#46de46]",
    textColor: "text-black",
    subscribePrice: "$64",
    subscribeSuffix: "/Bottle",
  },
  {
    id: "90",
    servings: "90 Servings",
    pricePerServing: "$1.97/serving",
    badge: "BEST RESULTS",
    badgeColor: "bg-[#806b47]",
    textColor: "text-white",
    subscribePrice: "$59",
    subscribeSuffix: "/Bottle",
  },
];

const subscriptionBenefitsByQuantity: Record<string, string[]> = {
  "30": [
    "20% OFF for life",
    "$2 cashback on your next purchase",
    "Free E-book Brazilian Recipes to Loose Weight",
    "Free Scoop",
    "Free USA shipping",
    "365 Money Back Guarantee",
    "30 day supply delivered monthly",
  ],
  "60": [
    "24% OFF for life",
    "$5 cashback on your next purchase",
    "Free E-book Brazilian Recipes to Loose Weight",
    "Free Scoop",
    "Free USA shipping",
    "365 Money Back Guarantee",
    "Deliveries every 60 days",
  ],
  "90": [
    "28% OFF for life",
    "$8 cashback on your next purchase",
    "Free E-book Brazilian Recipes to Loose Weight",
    "Free Scoop",
    "Free USA shipping",
    "365 Money Back Guarantee",
    "Deliveries every 90 days",
  ],
};

/* const accordionItems = [
  { id: "who", title: "Who's it for" },
  { id: "benefits", title: "Benefits" },
  { id: "how-to-use", title: "How to use" },
  { id: "quality", title: "Quality & Certifications" },
]; */

export const NewBuyBox = () => {
  const [selectedQuantity, setSelectedQuantity] = useState("30");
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

  const galleryImages: ProductGalleryImage[] = [
    { id: "img-1", src: Image1, alt: "Hello Ipanema product image 1" },
    { id: "img-2", src: Image2, alt: "Hello Ipanema product image 2" },
    { id: "img-3", src: Image3, alt: "Hello Ipanema product image 3" },
    { id: "img-4", src: Image4, alt: "Hello Ipanema product image 4" },
    { id: "img-5", src: Image5, alt: "Hello Ipanema product image 5" },
    { id: "img-6", src: Image6, alt: "Hello Ipanema product image 6" },
  ];

  return (
    <div
      className="flex w-full flex-col items-start gap-10 px-0 py-12 lg:flex-row lg:gap-16 max-w-[1440px] mx-auto"
      id="buy"
    >
      {/* Left side - Product Image */}
      {/* <div className="w-full lg:w-[48%]">
        <div className="relative mx-auto flex w-full max-w-[540px] items-center justify-center overflow-hidden rounded-[32px] bg-white shadow-[0_20px_45px_rgba(0,0,0,0.08)] transition-transform duration-500 animate-fade-in">
          <img
            className="w-full object-contain"
            alt="Group media carousel"
            src="https://c.animaapp.com/mfxibsnayTUziy/img/group---media-carousel.svg"
          />
        </div>
      </div> */}

      <div className="w-full lg:w-[48%]">
        <ProductGallery images={galleryImages} />
      </div>

      {/* Right side - Product Details */}
      <div className="flex w-full max-w-[720px] flex-col gap-10 lg:flex-1 mx-auto p-4">
        {/* Quantity Selection */}
        <section>
          <p className="text-xs font-semibold text-[#0c3d3d] sm:text-sm">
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
                  className={`group flex h-full min-h-[128px] flex-col overflow-hidden rounded-[12px] border bg-white text-left transition-all duration-200 focus-visible:ring-2 focus-visible:ring-[#0c3d3d] focus-visible:ring-offset-2 focus-visible:ring-offset-white ${
                    isSelected
                      ? "border-black shadow-[0_8px_18px_rgba(0,0,0,0.12)]"
                      : "border-[#d9d9d9] hover:border-black/70 hover:shadow-[0_8px_18px_rgba(0,0,0,0.08)]"
                  }`}
                  onClick={() => setSelectedQuantity(option.id)}
                >
                  <span
                    className={`flex h-10 items-center justify-center px-4 text-[0.7rem] font-semibold uppercase text-center ${option.badgeColor} ${option.textColor}`}
                  >
                    {option.badge}
                  </span>
                  <div className="flex flex-1 flex-col items-center justify-center gap-1 p-4 md:px-6 md:py-5 text-center">
                    <p className="text-base font-bold text-[#1b1b1b] sm:text-2xl">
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
          <p className="text-xs font-semibold text-[#0c3d3d] sm:text-sm">
            CHOOSE YOUR PRICE:
          </p>

          <RadioGroup
            value={selectedPricing}
            onValueChange={setSelectedPricing}
            className="mt-4 space-y-6"
          >
            {/* Subscribe & Save Option */}
            <label
              htmlFor="pricing-subscribe"
              className={`block cursor-pointer rounded-3xl border transition-shadow duration-200 focus-within:ring-2 focus-within:ring-[#0c3d3d] focus-within:ring-offset-2 focus-within:ring-offset-white ${
                selectedPricing === "subscribe"
                  ? "border-[#0c3d3d] shadow-[0px_16px_36px_rgba(0,0,0,0.14)]"
                  : "border-[#e5e5e5] hover:border-[#0c3d3d]/70"
              }`}
            >
              <div className="rounded-3xl p-6 sm:p-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-3">
                    <RadioGroupItem
                      value="subscribe"
                      id="pricing-subscribe"
                      className="mt-1 h-7 w-7 shrink-0 rounded-full border-[3px] border-[#c9d7cf] bg-white transition-colors focus-visible:ring-[#00a651] data-[state=checked]:border-[#00a651] data-[state=checked]:bg-white [&_[data-slot=radio-group-indicator]_svg]:size-[14px] [&_[data-slot=radio-group-indicator]_svg]:fill-[#00a651]"
                    />
                    <span className="text-lg font-bold uppercase text-[#0c3d3d] sm:text-xl">
                      Subscribe & Save
                    </span>
                  </div>

                  <div className="text-left sm:text-right">
                    <p className="text-2xl font-bold text-black sm:text-3xl">
                      {selectedQuantityOption.subscribePrice}
                      {selectedQuantityOption.subscribeSuffix ? (
                        <span className="ml-1 text-base sm:text-lg">
                          {selectedQuantityOption.subscribeSuffix}
                        </span>
                      ) : null}
                    </p>
                  </div>
                </div>

                <div className="mt-4 border-t border-[#d9dddb] pt-4 sm:mt-6 sm:pt-6">
                  <ul className="space-y-3">
                    {benefitList.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-3 text-sm text-[#0a2626] sm:text-base"
                      >
                        <span className="mt-0.5 flex min-h-5 min-w-5 items-center justify-center rounded-full bg-[#00a651]/10">
                          <CheckIcon className="h-3.5 w-3.5 text-[#00a651]" />
                        </span>
                        <span>{benefit}</span>
                      </li>
                    ))}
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
              className={`block cursor-pointer rounded-3xl border transition-shadow duration-200 focus-within:ring-2 focus-within:ring-[#0c3d3d] focus-within:ring-offset-2 focus-within:ring-offset-white ${
                selectedPricing === "onetime"
                  ? "border-[#0c3d3d] shadow-[0px_16px_36px_rgba(0,0,0,0.14)]"
                  : "border-[#e5e5e5] hover:border-[#0c3d3d]/70"
              }`}
            >
              <div className="flex flex-col gap-4 rounded-3xl p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                <div className="flex items-start gap-3">
                  <RadioGroupItem
                    value="onetime"
                    id="pricing-onetime"
                    className="mt-1 h-7 w-7 shrink-0 rounded-full border-[3px] border-[#c9d7cf] bg-white transition-colors focus-visible:ring-[#00a651] data-[state=checked]:border-[#00a651] data-[state=checked]:bg-white [&_[data-slot=radio-group-indicator]_svg]:size-[14px] [&_[data-slot=radio-group-indicator]_svg]:fill-[#00a651]"
                  />
                  <div>
                    <span className="text-lg font-bold uppercase text-[#0c3d3d] sm:text-xl">
                      Buy One Time
                    </span>
                    <p className="mt-1 text-sm italic text-[#0c3d3d]/80 sm:text-base">
                      Only includes free shipping
                    </p>
                  </div>
                </div>

                <p className="text-2xl font-bold text-black sm:text-3xl">$84</p>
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
