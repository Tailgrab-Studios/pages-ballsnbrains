import { ArrowRight, CheckIcon, Star, CircleCheck, Lock } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ProductGallery } from "./ProductGallery";
import type { ProductGalleryImage } from "./ProductGallery";
import { getShippingDate } from "@/lib/dateUtils";

import productImage from "@/assets/images/carrossel/30-servings.png?fit=inside&w=1080&h=1080&format=webp&quality=100&withoutEnlargement&imagetools";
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

type Benefit = {
  text: string;
  highlight?: boolean;
};

const subscribeBenefits: Benefit[] = [
  { text: "30% OFF for life", highlight: true },
  { text: "Free E-book Brazilian Recipes to Lose Weight" },
  { text: "Free Scoop" },
  { text: "Free Hello Ipanema Bottle" },
  { text: "Free Mystery Gift" },
  { text: "Free USA shipping" },
  { text: "Easily edit, skip or cancel anytime" },
  { text: "365 Money Back Guarantee" },
  { text: "30 day supply delivered monthly" },
];

const galleryImages: ProductGalleryImage[] = [
  { id: "img-1", src: productImage, alt: "Hello Ipanema 30 servings" },
  { id: "img-2", src: ImageBottle, alt: "Hello Ipanema lifestyle image 2" },
  { id: "img-3", src: Image2, alt: "Hello Ipanema lifestyle image 3" },
  { id: "img-4", src: Image3, alt: "Hello Ipanema lifestyle image 4" },
  { id: "img-5", src: Image4, alt: "Hello Ipanema lifestyle image 5" },
  { id: "img-6", src: Image5, alt: "Hello Ipanema lifestyle image 6" },
  { id: "img-7", src: Image6, alt: "Hello Ipanema lifestyle image 7" },
  { id: "img-8", src: Image7, alt: "Hello Ipanema lifestyle image 8" },
  { id: "img-9", src: Image8, alt: "Hello Ipanema lifestyle image 9" },
];

export const NewBuyBoxRefactored = () => {
  const [selectedPricing, setSelectedPricing] = useState<
    "subscribe" | "onetime"
  >("subscribe");
  const [purchaseLinks, setPurchaseLinks] = useState<{
    subscribe?: string;
    onetime?: string;
  }>({});

  useEffect(() => {
    if (typeof document === "undefined") {
      return;
    }

    const subscribeMeta = document.querySelector<HTMLMetaElement>(
      'meta[name="buy-link-30"]'
    );
    const onetimeMeta = document.querySelector<HTMLMetaElement>(
      'meta[name="buy-link-onetime"]'
    );

    setPurchaseLinks({
      subscribe: subscribeMeta?.content ?? undefined,
      onetime: onetimeMeta?.content ?? undefined,
    });
  }, []);

  const checkoutHref =
    selectedPricing === "subscribe"
      ? purchaseLinks.subscribe ?? "#"
      : purchaseLinks.onetime ?? "#";

  return (
    <div
      className="flex w-full h-full flex-col items-start gap-8 px-4 py-12 lg:flex-row lg:gap-12 max-w-[1200px] mx-auto"
      id="buy"
    >
      {/* Left side - Product Image */}
      <div className="w-full lg:w-[45%] flex-shrink-0">
        <ProductGallery images={galleryImages} />
      </div>

      {/* Right side - Product Details */}
      <div className="flex w-full flex-col gap-8 lg:flex-1">
        {/* Header */}
        <div className="space-y-6">
          {/* Reviews */}
          <div className="flex items-center gap-2 justify-center lg:justify-start">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, index) => (
                <Star
                  className="text-yellow-400 fill-yellow-400 w-5 h-5"
                  key={index}
                />
              ))}
            </div>
            <span className="text-sm text-gray-700">
              <strong>4.8</strong> | <strong>12,000+</strong> Reviews
            </span>
          </div>

          {/* Title */}
          <div className="text-center lg:text-left space-y-3">
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900">
              Daily Food Craving Control
            </h1>
            <p className="text-lg text-gray-700 font-medium">
              Transform Your Relationship With Food Forever
            </p>
          </div>

          {/* Key Benefits */}
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <CircleCheck className="text-green-600 fill-green-100 min-w-6 w-6 h-6 mt-0.5" />
              <span className="text-gray-800">
                The only daily blend formulated to naturally boost GLP-1
              </span>
            </li>
            <li className="flex items-start gap-3">
              <CircleCheck className="text-green-600 fill-green-100 min-w-6 w-6 h-6 mt-0.5" />
              <span className="text-gray-800">
                Delicious tropical taste from real Brazilian superfoods
              </span>
            </li>
            <li className="flex items-start gap-3">
              <CircleCheck className="text-green-600 fill-green-100 min-w-6 w-6 h-6 mt-0.5" />
              <span className="text-gray-800">
                Sugar Free, Low Calories & No Artificial Junk
              </span>
            </li>
            <li className="flex items-start gap-3">
              <CircleCheck className="text-green-600 fill-green-100 min-w-6 w-6 h-6 mt-0.5" />
              <span className="text-gray-800">
                Doctor-formulated to target the root cause of cravings
              </span>
            </li>
            <li className="flex items-start gap-3">
              <CircleCheck className="text-green-600 fill-green-100 min-w-6 w-6 h-6 mt-0.5" />
              <span className="text-gray-800">
                Costs a fraction of synthetic GLP-1 injections
              </span>
            </li>
          </ul>

          {/* Shipping Info */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center lg:justify-start bg-gray-50 rounded-2xl p-4 border border-gray-200">
            <div className="flex items-center gap-2">
              <img src={shippingIcon} alt="Shipping Icon" className="w-8 h-8" />
              <p className="text-sm">
                Ships by{" "}
                <strong className="text-green-700">{getShippingDate()}</strong>
              </p>
            </div>
            <div className="hidden sm:block w-px h-6 bg-gray-300" />
            <div className="flex items-center gap-2">
              <img
                src={unitedStatesOfAmericaFlag}
                alt="USA Flag"
                className="w-7 h-7"
              />
              <p className="text-sm">
                Expedited{" "}
                <strong className="text-red-600">USPS Shipping</strong>
              </p>
            </div>
          </div>
        </div>

        {/* Pricing Options */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-gray-900 text-center lg:text-left">
            Choose Your Option
          </h3>

          <RadioGroup
            value={selectedPricing}
            onValueChange={(value) =>
              setSelectedPricing(value as "subscribe" | "onetime")
            }
            className="space-y-4"
          >
            {/* Subscribe Option - RECOMMENDED */}
            <label
              htmlFor="pricing-subscribe"
              className={`block cursor-pointer rounded-2xl border-2 transition-all duration-200 ${
                selectedPricing === "subscribe"
                  ? "border-green-600 bg-green-50 shadow-lg shadow-green-100"
                  : "border-gray-300 bg-white hover:border-green-400 hover:shadow-md"
              }`}
            >
              <div className="p-6 space-y-5">
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1">
                    <RadioGroupItem
                      value="subscribe"
                      id="pricing-subscribe"
                      className="mt-1 h-6 w-6 shrink-0 border-2 border-green-600 data-[state=checked]:bg-green-600 data-[state=checked]:border-green-600"
                    />
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="text-xl font-bold text-gray-900">
                          Subscribe & Save
                        </h4>
                        <span className="inline-block bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                          Recommended
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">
                        30 servings delivered monthly
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-green-600">$59</div>
                    <div className="text-sm text-gray-500 line-through">
                      $84
                    </div>
                    <div className="text-xs font-semibold text-green-700 mt-1">
                      Save 30%
                    </div>
                  </div>
                </div>

                {/* Benefits */}
                <div className="border-t border-gray-200 pt-4">
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {subscribeBenefits.map((benefit) => (
                      <li
                        key={benefit.text}
                        className="flex items-start gap-2 text-sm"
                      >
                        <CheckIcon
                          className={`min-w-5 w-5 h-5 mt-0.5 ${
                            benefit.highlight
                              ? "text-green-600"
                              : "text-gray-600"
                          }`}
                        />
                        <span
                          className={
                            benefit.highlight
                              ? "font-semibold text-green-700"
                              : "text-gray-700"
                          }
                        >
                          {benefit.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </label>

            {/* One-time Purchase */}
            <label
              htmlFor="pricing-onetime"
              className={`block cursor-pointer rounded-2xl border-2 transition-all duration-200 ${
                selectedPricing === "onetime"
                  ? "border-gray-900 bg-gray-50 shadow-lg"
                  : "border-gray-300 bg-white hover:border-gray-400 hover:shadow-md"
              }`}
            >
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1">
                    <RadioGroupItem
                      value="onetime"
                      id="pricing-onetime"
                      className="mt-1 h-6 w-6 shrink-0 border-2 border-gray-400 data-[state=checked]:bg-gray-900 data-[state=checked]:border-gray-900"
                    />
                    <div className="space-y-1">
                      <h4 className="text-xl font-bold text-gray-900">
                        One-Time Purchase
                      </h4>
                      <p className="text-sm text-gray-600">
                        30 servings • One-time delivery
                      </p>
                      <p className="text-xs text-gray-500 italic mt-2">
                        Includes free shipping only
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-gray-900">$84</div>
                    <div className="text-xs text-gray-500 mt-1">
                      Regular price
                    </div>
                  </div>
                </div>
              </div>
            </label>
          </RadioGroup>
        </div>

        {/* CTA Button */}
        <div className="space-y-4">
          <Button
            asChild
            className="w-full h-14 rounded-full bg-green-600 hover:bg-green-700 text-white text-lg font-bold shadow-lg shadow-green-200 transition-all hover:shadow-xl hover:shadow-green-300 hover:scale-[1.02]"
          >
            <a href={checkoutHref}>
              <span>Add to Cart</span>
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>

          {/* Trust Badges */}
          <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
            <Lock className="w-4 h-4" />
            <span>Secure checkout • 365-Day Money-Back Guarantee</span>
          </div>
        </div>
      </div>
    </div>
  );
};
