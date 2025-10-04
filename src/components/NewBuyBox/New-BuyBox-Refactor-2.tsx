import {
  ArrowRight,
  CheckIcon,
  CircleCheck,
  ShieldCheck,
  Star,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ProductGallery } from "./ProductGallery";
import type { ProductGalleryImage } from "./ProductGallery";
import { getShippingDate } from "@/lib/dateUtils";

import subscribeHero from "@/assets/images/carrossel/90-servings.png?fit=inside&w=1080&h=1080&format=webp&quality=100&withoutEnlargement&imagetools";
import onetimeHero from "@/assets/images/carrossel/30-servings.png?fit=inside&w=1080&h=1080&format=webp&quality=100&withoutEnlargement&imagetools";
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

type PlanOption = {
  id: "subscribe" | "onetime";
  badge?: { text: string; tone: "primary" | "muted" };
  title: string;
  headline: string;
  headlineSuffix?: string;
  description: string;
  subcopy?: string;
  benefits: string[];
  cta: string;
  supporting?: string;
};

const planOptions: PlanOption[] = [
  {
    id: "subscribe",
    badge: { text: "Save 30% + 4 Free Gifts", tone: "primary" },
    title: "Subscribe & Save",
    headline: "$59",
    headlineSuffix: "per bag",
    description: "Delivered every 30 days • Pause, skip or cancel anytime",
    subcopy: "First shipment unlocks $140+ in exclusive bonuses",
    benefits: [
      "Lifetime 30% discount locked in",
      "Free expedited USPS shipping on every order",
      "Instant access to the Hello Ipanema recipe vault",
      "Bonus shaker bottle + mystery gift with first delivery",
    ],
    cta: "Start My Subscription",
    supporting: "Edit or cancel online in 2 clicks. No commitments.",
  },
  {
    id: "onetime",
    badge: { text: "New customer favorite", tone: "muted" },
    title: "Buy One Time",
    headline: "$84",
    headlineSuffix: "per bag",
    description: "Perfect if you're trying Hello Ipanema for the first time",
    subcopy: "Includes free expedited USPS shipping",
    benefits: [
      "Ships within 24 hours from our USA facility",
      "No subscription or future billing",
      "365-day money-back guarantee",
      "VIP support from our nutrition specialists",
    ],
    cta: "Buy It Once",
    supporting: "Upgrade to Subscribe later and keep your savings for life.",
  },
];

const planIds = planOptions.map((plan) => plan.id);

const productHighlights = [
  "Naturally supports your body's GLP-1 response",
  "Tropical flavor powered by real Brazilian superfoods",
  "Sugar-free, low calorie and free from artificial junk",
  "Doctor-formulated to calm daily cravings",
];

export const NewBuyBox = () => {
  const [selectedPlan, setSelectedPlan] =
    useState<PlanOption["id"]>("subscribe");
  const [purchaseLinks, setPurchaseLinks] = useState<
    Partial<Record<PlanOption["id"], string>>
  >({});

  useEffect(() => {
    if (typeof document === "undefined") {
      return;
    }

    const nextLinks = planIds.reduce<Partial<Record<PlanOption["id"], string>>>(
      (acc, planId) => {
        const directMeta = document.querySelector<HTMLMetaElement>(
          `meta[name="buy-link-${planId}"]`
        );

        if (directMeta?.content) {
          acc[planId] = directMeta.content;
          return acc;
        }

        if (planId === "subscribe") {
          const legacyMeta = document.querySelector<HTMLMetaElement>(
            'meta[name="buy-link-90"]'
          );
          if (legacyMeta?.content) {
            acc[planId] = legacyMeta.content;
          }
        }

        if (planId === "onetime") {
          const oneTimeMeta = document.querySelector<HTMLMetaElement>(
            'meta[name="buy-link-onetime"]'
          );
          if (oneTimeMeta?.content) {
            acc[planId] = oneTimeMeta.content;
          }
        }

        return acc;
      },
      {}
    );

    setPurchaseLinks(nextLinks);
  }, []);

  const handlePlanChange = (value: string) => {
    if (planIds.includes(value as PlanOption["id"])) {
      setSelectedPlan(value as PlanOption["id"]);
    }
  };

  const selectedPlanData =
    planOptions.find((plan) => plan.id === selectedPlan) ?? planOptions[0];

  const checkoutHref = purchaseLinks[selectedPlan] ?? "#";

  const baseGalleryImages = useMemo<ProductGalleryImage[]>(
    () => [
      { id: "img-2", src: ImageBottle, alt: "Hello Ipanema lifestyle image" },
      { id: "img-3", src: Image2, alt: "Hello Ipanema lifestyle image" },
      { id: "img-4", src: Image3, alt: "Hello Ipanema lifestyle image" },
      { id: "img-5", src: Image4, alt: "Hello Ipanema lifestyle image" },
      { id: "img-6", src: Image5, alt: "Hello Ipanema lifestyle image" },
      { id: "img-7", src: Image6, alt: "Hello Ipanema lifestyle image" },
      { id: "img-8", src: Image7, alt: "Hello Ipanema lifestyle image" },
      { id: "img-9", src: Image8, alt: "Hello Ipanema lifestyle image" },
    ],
    []
  );

  const heroImageByPlan = useMemo<
    Record<PlanOption["id"], ProductGalleryImage>
  >(
    () => ({
      subscribe: {
        id: "hero-subscribe",
        src: subscribeHero,
        alt: "Hello Ipanema Subscribe & Save bundle packaging",
      },
      onetime: {
        id: "hero-onetime",
        src: onetimeHero,
        alt: "Hello Ipanema one-time purchase packaging",
      },
    }),
    []
  );

  const galleryImages = useMemo(() => {
    const heroImage = heroImageByPlan[selectedPlan];
    if (!heroImage) {
      return baseGalleryImages;
    }

    const otherImages = baseGalleryImages.filter(
      (image) => image.id !== heroImage.id
    );

    return [heroImage, ...otherImages];
  }, [baseGalleryImages, heroImageByPlan, selectedPlan]);

  return (
    <div
      className="mx-auto flex h-full w-full max-w-[1140px] flex-col gap-10 px-0 py-12 lg:flex-row lg:items-start lg:gap-12"
      id="buy"
    >
      <div className="mx-auto flex w-full max-w-[540px] flex-col gap-6 rounded-[24px] bg-white/60 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.08)] backdrop-blur-sm lg:sticky lg:top-8">
        <ProductGallery key={selectedPlan} images={galleryImages} />
        <div className="flex flex-col gap-3 rounded-[18px] border border-[#e2e8f0] bg-[#f8fafc] px-4 py-3 text-sm text-[#0f172a]">
          <p className="font-semibold">What you get with every bag:</p>
          <ul className="grid gap-2 text-sm text-[#1e293b] sm:grid-cols-2">
            {productHighlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-2">
                <CircleCheck className="mt-0.5 h-4 w-4 text-[#059669]" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex w-full max-w-[640px] flex-col gap-8 px-4 lg:px-0">
        <header className="flex flex-col gap-4 rounded-[24px] border border-[#e2e8f0] bg-white p-6 shadow-[0_12px_28px_rgba(15,23,42,0.08)]">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-2 text-sm text-[#1e293b]">
              <div className="flex items-center gap-1 text-[#f59e0b]">
                {[...Array(5)].map((_, index) => (
                  <Star
                    key={index}
                    className="h-4 w-4 fill-[#f59e0b] text-[#f59e0b]"
                  />
                ))}
              </div>
              <span>
                Excellent <strong>4.8/5</strong> • <strong>12,000+</strong>{" "}
                trusted reviews
              </span>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-[#ecfdf5] px-4 py-1 text-xs font-semibold uppercase tracking-wide text-[#047857]">
              <ShieldCheck className="h-4 w-4" />
              365-day money-back guarantee
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-3xl font-black leading-tight text-[#0f172a]">
              Choose the plan that keeps cravings in check
            </h2>
            <p className="text-base text-[#475569]">
              Each scoop blends clinically-backed Brazilian superfoods that help
              you feel satisfied, energized and in control of food decisions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 rounded-[18px] bg-[#0f172a] px-4 py-3 text-sm text-white">
            <div className="flex items-center gap-2 font-semibold">
              <img src={shippingIcon} alt="Shipping Icon" className="h-7 w-7" />
              <span>
                Order today — ships by <strong>{getShippingDate()}</strong>
              </span>
            </div>
            <span
              className="hidden h-4 w-px bg-white/40 md:block"
              aria-hidden
            />
            <div className="flex items-center gap-2 font-semibold">
              <img
                src={unitedStatesOfAmericaFlag}
                alt="United States of America Flag"
                className="h-6 w-6"
              />
              <span>Free expedited USPS shipping</span>
            </div>
          </div>
        </header>

        <section className="space-y-4">
          <h3 className="text-lg font-semibold tracking-tight text-[#0f172a]">
            Pick the offer that fits your routine
          </h3>
          <RadioGroup
            value={selectedPlan}
            onValueChange={handlePlanChange}
            className="space-y-4"
          >
            {planOptions.map((plan) => {
              const isSelected = selectedPlan === plan.id;
              return (
                <label
                  key={plan.id}
                  htmlFor={`plan-${plan.id}`}
                  className={`group block rounded-[24px] border bg-white p-6 transition-all duration-200 focus-within:ring-2 focus-within:ring-[#0ea5e9] focus-within:ring-offset-2 focus-within:ring-offset-white ${
                    isSelected
                      ? "border-[#0f172a] shadow-[0_20px_40px_rgba(15,23,42,0.14)]"
                      : "border-[#e2e8f0] hover:border-[#0f172a]/50 hover:shadow-[0_18px_36px_rgba(15,23,42,0.1)]"
                  }`}
                >
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex flex-1 gap-4">
                      <RadioGroupItem
                        value={plan.id}
                        id={`plan-${plan.id}`}
                        className="mt-1 h-7 w-7 rounded-full border-[3px] border-[#94a3b8] bg-white transition-colors focus-visible:ring-[#0ea5e9] data-[state=checked]:border-[#0f172a] data-[state=checked]:bg-white [&_[data-slot=radio-group-indicator]_svg]:size-[14px] [&_[data-slot=radio-group-indicator]_svg]:fill-[#0f172a] [&_[data-slot=radio-group-indicator]_svg]:text-[#0f172a]"
                      />
                      <div className="flex flex-1 flex-col gap-2">
                        <div className="flex items-center gap-3">
                          {plan.badge ? (
                            <span
                              className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${
                                plan.badge.tone === "primary"
                                  ? "bg-[#dcfce7] text-[#047857]"
                                  : "bg-[#e0f2fe] text-[#0369a1]"
                              }`}
                            >
                              {plan.badge.text}
                            </span>
                          ) : null}
                          <span className="text-base font-semibold text-[#475569]">
                            {isSelected ? "Selected" : "Tap to choose"}
                          </span>
                        </div>
                        <h4 className="text-2xl font-extrabold text-[#0f172a]">
                          {plan.title}
                        </h4>
                        <p className="text-sm text-[#475569]">
                          {plan.description}
                        </p>
                        {plan.subcopy ? (
                          <p className="text-sm font-semibold text-[#0f172a]">
                            {plan.subcopy}
                          </p>
                        ) : null}
                      </div>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-4xl font-black text-[#0f172a]">
                        {plan.headline}
                      </p>
                      {plan.headlineSuffix ? (
                        <p className="text-sm font-semibold text-[#475569]">
                          {plan.headlineSuffix}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {plan.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-2 text-sm text-[#1e293b]"
                      >
                        <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#dcfce7]">
                          <CheckIcon className="h-4 w-4 text-[#047857]" />
                        </span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  {plan.supporting ? (
                    <p className="mt-5 rounded-[18px] bg-[#f1f5f9] px-4 py-3 text-sm text-[#334155]">
                      {plan.supporting}
                    </p>
                  ) : null}
                </label>
              );
            })}
          </RadioGroup>
        </section>

        <section className="space-y-4">
          <Button
            asChild
            className="flex h-auto w-full items-center justify-center gap-3 rounded-full bg-[#0f172a] py-5 text-lg font-semibold text-white transition-colors duration-150 hover:bg-[#1e293b] focus-visible:ring-2 focus-visible:ring-offset-2"
          >
            <a href={checkoutHref}>
              <span>{selectedPlanData.cta}</span>
              <ArrowRight className="h-5 w-5" />
            </a>
          </Button>

          <div className="flex flex-col gap-2 rounded-[18px] border border-[#e2e8f0] bg-white px-4 py-3 text-sm text-[#475569]">
            <div className="flex items-center gap-2 font-semibold text-[#0f172a]">
              <ShieldCheck className="h-5 w-5 text-[#0ea5e9]" />
              Secure checkout powered by Stripe & PayPal
            </div>
            <p>
              You'll receive an instant confirmation email with tracking the
              moment your order ships from our Florida fulfillment center.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};
