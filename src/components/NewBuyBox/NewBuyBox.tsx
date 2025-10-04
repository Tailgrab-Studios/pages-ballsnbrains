import {
  ArrowRight,
  CheckIcon,
  Star,
  CircleCheck,
  Plus,
  Minus,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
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
import sevings30OneBottle from "@/assets/images/carrossel/30-servings-one-time.png";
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
import guaranteeSeal from "@/assets/images/money-back.png";
import { NutritionFacts } from "@/components/NutritionFacts/NutritionFacts";

type PlanId = "subscribe" | "onetime";

type PlanBenefitIcon = "check" | "star";

type PlanBenefit = {
  text: string;
  icon?: PlanBenefitIcon;
};

type PlanOption = {
  id: PlanId;
  label: string;
  headline: string;
  description: string;
  price: string;
  priceSuffix?: string;
  badge?: {
    label: string;
    className: string;
  };
  savingsLabel?: string;
  frequencyNote: string;
  highlights: PlanBenefit[];
};

type FaqItem = {
  id: string;
  title: string;
  content: ReactNode;
};

const heroImageByPlan: Record<PlanId, ProductGalleryImage> = {
  subscribe: {
    id: "hero-subscribe",
    src: sevings90,
    alt: "Hello Ipanema Subscribe & Save packaging",
  },
  onetime: {
    id: "hero-onetime",
    src: sevings30OneBottle,
    alt: "Hello Ipanema one-time purchase packaging",
  },
};

const planBenefitsById: Record<PlanId, PlanBenefit[]> = {
  subscribe: [
    { text: "30% OFF for life", icon: "star" },
    { text: "$10 cashback on your next purchase", icon: "star" },
    { text: "Fresh 30-day supply delivered every Month", icon: "check" },
    { text: "Free E-book Brazilian Recipes to Loose Weight", icon: "check" },
    { text: "Free Bottle", icon: "check" },
    { text: "Free Scoop", icon: "check" },
    { text: "Free Mystery Gift", icon: "check" },
    { text: "Free Shipping", icon: "check" },
    { text: "Skip, pause or cancel anytime", icon: "check" },
    { text: "365 day money-back guarantee", icon: "check" },
  ],
  onetime: [
    { text: "30-day supply", icon: "check" },
    { text: "Free Shipping", icon: "check" },
    { text: "365 day money-back guarantee", icon: "check" },
  ],
};

const planOptions: PlanOption[] = [
  {
    id: "subscribe",
    label: "Subscribe & Save",
    headline: "Unlock 30% OFF + 4 Bonus Gifts",
    description: "Delivered every 90 days. Change, skip or cancel anytime.",
    price: "$54",
    priceSuffix: "/month",
    badge: { label: "Best Deal", className: "bg-[#008b0e] text-white" },
    savingsLabel: "Save 30% today",
    frequencyNote: "Ships every Month • Cancel anytime",
    highlights: planBenefitsById.subscribe.slice(0, 3),
  },
  {
    id: "onetime",
    label: "Buy One Time",
    headline: "One time Buy 30-day supply",
    description: "Perfect if you want to try Hello Ipanema once.",
    price: "$74",
    frequencyNote: "One delivery • No commitment",
    highlights: planBenefitsById.onetime.slice(0, 3),
  },
];

const FAQ_VISIBLE_COUNT = 5;

const faqItems: FaqItem[] = [
  {
    id: "who",
    title: "Who Needs Bom Dia GLP-1?",
    content: (
      <div className="space-y-3">
        <p>
          Studies show that{" "}
          <strong>
            3 out of 4 women struggle with uncontrolled food cravings
          </strong>
          . Many of the symptoms of craving-driven weight gain look like
          side-effects of a busy life—constant food thoughts, afternoon crashes,
          feeling out of control around food.
        </p>
        <p>
          If you relate to these signs, it’s likely your appetite hormones are
          dysregulated (even if you think you simply have “no willpower”).
          Adding Bom Dia GLP-1 to your routine helps{" "}
          <strong>boost your body’s natural GLP-1 production</strong>, keeping
          cravings in check so you feel your best.
        </p>
      </div>
    ),
  },
  {
    id: "ingredients",
    title: "Ingredients & Nutrition",
    content: (
      <div className="space-y-4">
        <p>
          Clean, clinical-grade nutrition in every scoop—zero sugar, low
          calories, and a full spectrum of Brazilian superfoods formulated for
          daily GLP-1 support.
        </p>
        <NutritionFacts />
      </div>
    ),
  },
  {
    id: "directions",
    title: "Directions For Use",
    content: (
      <div className="space-y-3">
        <p>To enjoy Bom Dia GLP-1, simply:</p>
        <ol className="list-decimal space-y-2 pl-5">
          <li>
            Add <strong>1 scoop</strong> of the tropical powder into a glass of
            cold water — your daily taste of Ipanema mornings.
          </li>
          <li>
            Mix until fully dissolved. It’s smooth, refreshing, and ready in
            seconds.
          </li>
          <li>Drink and let your natural GLP-1 do the work.</li>
        </ol>
        <p>
          Our customers get the best results when they drink Bom Dia GLP-1 first
          thing in the morning for all-day craving control.
        </p>
      </div>
    ),
  },
  {
    id: "taste",
    title: "What Does It Taste Like?",
    content: (
      <div className="space-y-3">
        <p>
          Imagine a{" "}
          <strong>
            refreshing tropical juice with hints of açai and citrus
          </strong>
          . It isn’t overly sweet like diet shakes, and it’s far from bland like
          most supplements.
        </p>
        <p>
          In 12,000+ reviews, the “mini-vacation” flavor keeps getting mentioned
          as a top reason customers love making it part of their mornings.
        </p>
      </div>
    ),
  },
  {
    id: "subscribe",
    title: "Why Subscribe?",
    content: (
      <div className="space-y-3">
        <p>
          Habits stick after roughly <strong>66 days</strong>. Subscribing keeps
          Bom Dia GLP-1 stocked, so craving control becomes effortless.
        </p>
        <p>
          You’ll also unlock up to <strong>30% off monthly</strong>, free
          expedited delivery, a 365-day money-back guarantee, exclusive gifts
          with your first order, and complete flexibility to pause or cancel
          anytime.
        </p>
      </div>
    ),
  },
  {
    id: "why-bom-dia",
    title: "Why Bom Dia GLP-1?",
    content: (
      <div className="space-y-3">
        <p>
          Unlike quick-fix weight-loss products, Bom Dia GLP-1 is engineered for{" "}
          <strong>daily, natural GLP-1 support</strong> that helps curb cravings
          sustainably.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Clean ingredients</strong> – Brazilian superfoods, real
            botanicals, zero sugar, no artificial stimulants.
          </li>
          <li>
            <strong>Delicious taste</strong> – A crave-worthy tropical flavor
            you’ll actually look forward to.
          </li>
          <li>
            <strong>Real results</strong> – Reduced food noise, steady energy,
            and natural GLP-1 activation within minutes.
          </li>
          <li>
            <strong>Convenient ritual</strong> – Under $1.80 per day, faster
            (and cheaper) than your morning coffee run.
          </li>
        </ul>
      </div>
    ),
  },
  {
    id: "key-benefits",
    title: "What Are The Key Benefits?",
    content: (
      <div className="space-y-3">
        <p>
          Customers share consistent wins when Bom Dia GLP-1 becomes a daily
          ritual:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>More control</strong> over food choices instead of cravings
            calling the shots.
          </li>
          <li>
            <strong>Natural GLP-1 support</strong> for steady appetite
            regulation.
          </li>
          <li>
            <strong>Stable energy</strong> without the afternoon crash-and-snack
            cycle.
          </li>
          <li>
            <strong>Food freedom</strong> and improved mental clarity.
          </li>
          <li>
            <strong>Confidence boost</strong> as results compound week after
            week.
          </li>
          <li>
            <strong>Better sleep</strong> once all-day cravings no longer drain
            you.
          </li>
        </ul>
      </div>
    ),
  },
  {
    id: "results-timeline",
    title: "How Long Does It Take To See A Difference?",
    content: (
      <div className="space-y-3">
        <p>
          Many women notice a quieter mind around food within the first few
          days. For full appetite-regulating benefits, stay consistent for{" "}
          <strong>3–4 weeks</strong>—your body needs time to elevate GLP-1 and
          reset hunger signals.
        </p>
        <p>
          Think of it as building a compounding habit rather than chasing an
          overnight fix.
        </p>
      </div>
    ),
  },
  {
    id: "cravings",
    title: "What Are Cravings And Why Are They So Hard To Control?",
    content: (
      <div className="space-y-3">
        <p>
          Cravings are powerful biological signals triggered by hormone
          fluctuations, nutrient gaps, stress, blood sugar swings, or gut
          imbalance. That’s why “willpower” fails—your body is pushing you
          toward relief.
        </p>
        <p>
          Bom Dia GLP-1 works by{" "}
          <strong>naturally enhancing your GLP-1 hormone</strong>, targeting the
          root causes of cravings (the same pathway expensive injections use)
          without needles or side-effects.
        </p>
      </div>
    ),
  },
];
export const NewBuyBox = () => {
  const [selectedPlan, setSelectedPlan] = useState<PlanId>("subscribe");
  const [purchaseLinks, setPurchaseLinks] = useState<Record<PlanId, string>>({
    subscribe: "#",
    onetime: "#",
  });
  const [openFaqItem, setOpenFaqItem] = useState<string | null>(null);
  const [showAllFaq, setShowAllFaq] = useState(false);

  useEffect(() => {
    if (typeof document === "undefined") {
      return;
    }

    const subscribeMeta = document.querySelector<HTMLMetaElement>(
      'meta[name="buy-link-subscribe"]'
    );
    const onetimeMeta = document.querySelector<HTMLMetaElement>(
      'meta[name="buy-link-onetime"]'
    );

    setPurchaseLinks({
      subscribe: subscribeMeta?.content ?? "#",
      onetime: onetimeMeta?.content ?? "#",
    });
  }, []);

  const handlePlanChange = (value: string) => {
    if (value === "onetime" || value === "subscribe") {
      setSelectedPlan(value);
      return;
    }

    setSelectedPlan("subscribe");
  };

  const selectedPlanBenefits = useMemo(
    () => planBenefitsById[selectedPlan] ?? planBenefitsById.subscribe,
    [selectedPlan]
  );

  const handleFaqToggle = (id: string) => {
    setOpenFaqItem((current) => (current === id ? null : id));
  };

  const itemsToRender = showAllFaq
    ? faqItems
    : faqItems.slice(0, FAQ_VISIBLE_COUNT);
  const remainingFaqCount = Math.max(faqItems.length - FAQ_VISIBLE_COUNT, 0);

  const checkoutHref = purchaseLinks[selectedPlan] ?? "#";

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

  const galleryImages = useMemo(() => {
    const heroImage = heroImageByPlan[selectedPlan];
    if (!heroImage) {
      return baseGalleryImages;
    }

    const otherImages = baseGalleryImages.filter(
      (image) => image.id !== heroImage.id
    );

    return [heroImage, ...otherImages];
  }, [baseGalleryImages, selectedPlan]);

  return (
    <div
      className="flex w-full h-full flex-col items-start md:gap-8 px-0 py-12 lg:flex-row max-w-[1110px] mx-auto"
      id="buy"
    >
      {/* Left side - Product Image */}
      <div className="max-w-[540px] lg:max-w-full flex w-full lg:w-[48%] h-full lg:h-fit mx-auto lg:sticky lg:top-6 lg:self-start">
        <ProductGallery key={selectedPlan} images={galleryImages} />
      </div>

      {/* Right side - Product Details */}
      <div className="mx-auto">
        <div className="flex w-full max-w-[720px] flex-col gap-10 lg:flex-1 mx-auto p-4">
          {/* Plan Selection */}
          <section>
            <div className="text-center mb-12 mx-auto">
              <div className="flex flex-col items-center justify-center lg:items-start lg:justify-start gap-4 mb-6">
                <div className="flex flex-col sm:flex-row items-start gap-2">
                  {/* Repeat star five times */}
                  <div className="flex items-center gap-1 justify-center mx-auto">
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
                <h2 className="text-3xl md:text-3xl font-bold text-black text-start">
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
              SELECT YOUR PLAN:
            </p>

            <RadioGroup
              value={selectedPlan}
              onValueChange={handlePlanChange}
              className="mt-4 space-y-4"
            >
              {planOptions.map((option) => {
                const isSelected = option.id === selectedPlan;

                return (
                  <label
                    key={option.id}
                    htmlFor={`plan-${option.id}`}
                    className={`hover:cursor-pointer relative block rounded-2xl border transition-all duration-200 focus-within:ring-2 focus-within:ring-[#0c3d3d] focus-within:ring-offset-2 focus-within:ring-offset-white ${
                      isSelected
                        ? "border-[#0c3d3d] shadow-[0px_18px_36px_rgba(12,61,61,0.14)]"
                        : "border-[#e5e5e5] hover:border-[#0c3d3d]/60 hover:shadow-[0px_14px_28px_rgba(12,61,61,0.08)]"
                    }`}
                  >
                    {option.badge ? (
                      <span
                        className={`absolute right-4 -top-3 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${option.badge.className}`}
                      >
                        {option.badge.label}
                      </span>
                    ) : null}

                    <div className="flex flex-col gap-5 p-6 sm:py-4 px-5">
                      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                        <div className="flex items-start gap-3">
                          <RadioGroupItem
                            value={option.id}
                            id={`plan-${option.id}`}
                            className="mt-1 h-7 w-7 shrink-0 rounded-full border-[3px] border-[#c9d7cf] bg-white transition-colors focus-visible:ring-[#00a651] data-[state=checked]:border-[#00a651] data-[state=checked]:bg-white [&_[data-slot=radio-group-indicator]_svg]:size-[14px] [&_[data-slot=radio-group-indicator]_svg]:fill-[#00a651] [&_[data-slot=radio-group-indicator]_svg]:text-[#00a651]"
                          />
                          <div>
                            <p className="text-lg font-bold uppercase text-[#0c3d3d] sm:text-xl">
                              {option.label}
                            </p>
                            <p className="mt-1 text-sm font-semibold text-[#0c3d3d]/70 sm:text-base">
                              {option.headline}
                            </p>
                          </div>
                        </div>

                        <div className="text-left md:text-right">
                          <p className="text-2xl font-bold text-[#008b0e] sm:text-[26px]">
                            {option.price}
                            {option.priceSuffix ? (
                              <span className="ml-1 text-base sm:text-lg">
                                {option.priceSuffix}
                              </span>
                            ) : null}
                          </p>
                          {option.savingsLabel ? (
                            <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#008b0e] sm:text-sm">
                              {option.savingsLabel}
                            </p>
                          ) : null}
                        </div>
                      </div>

                      {option.frequencyNote ? (
                        <p className="text-xs font-semibold text-[#0c3d3d]/70 sm:text-sm">
                          {option.frequencyNote}
                        </p>
                      ) : null}
                    </div>
                  </label>
                );
              })}
            </RadioGroup>

            {selectedPlan === "onetime" && (
              <div className="mt-6 rounded-2xl border border-[#0c3d3d]/15 bg-[#f2fbf3] p-5 shadow-[0_12px_30px_rgba(12,61,61,0.08)]">
                <p className="text-sm text-[#0c3d3d] sm:text-base">
                  Want 30% off and 4 free gifts? Switch to{" "}
                  <button
                    type="button"
                    className="hover:cursor-pointer ml-1 font-semibold text-[#008b0e] underline decoration-[#008b0e]/40 decoration-2 underline-offset-4 transition-colors hover:text-[#006f0b]"
                    onClick={() => setSelectedPlan("subscribe")}
                  >
                    Subscribe &amp; Save
                  </button>{" "}
                  to lock in the full offer.
                </p>
              </div>
            )}

            <div className="mt-6 rounded-2xl border border-[#d9dddb] bg-white p-6 shadow-[0_10px_28px_rgba(12,61,61,0.08)]">
              <p className="text-base font-semibold text-[#0c3d3d] sm:text-lg">
                {selectedPlan === "subscribe"
                  ? "Everything included with Subscribe & Save"
                  : "What you get with a one-time purchase"}
              </p>
              <ul className="mt-4 space-y-3">
                {selectedPlanBenefits.map((benefit) => {
                  const iconType = benefit.icon ?? "check";
                  const IconComponent = iconType === "star" ? Star : CheckIcon;
                  const iconClasses =
                    iconType === "star"
                      ? "fill-[#f59e0b] text-[#f59e0b]"
                      : "text-[#00a651]";
                  const badgeBg =
                    iconType === "star" ? "bg-[#fef3c7]" : "bg-[#eaf7ef]";

                  return (
                    <li
                      key={`${selectedPlan}-benefit-${benefit.text}`}
                      className="flex items-start gap-3 text-sm text-[#0a2626] sm:text-base"
                    >
                      <span
                        className={`mt-0.5 flex h-6 w-6 items-center justify-center rounded-full ${badgeBg}`}
                      >
                        <IconComponent className={`h-4 w-4 ${iconClasses}`} />
                      </span>
                      <span>{benefit.text}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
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
        </div>
        <section className="flex flex-col gap-6 p-4">
          <div className="rounded-3xl border border-[#f0d77a] bg-[#fff9eb] py-2 px-4 shadow-[0_12px_24px_rgba(255,183,0,0.15)]">
            <div className="flex items-center gap-2">
              <img
                src={guaranteeSeal}
                alt="365-day money-back guarantee seal"
                className="max-w-[72px] w-full h-auto shrink-0"
                loading="lazy"
              />
              <p className="text-[12px] leading-relaxed text-[#0c3d3d] sm:text-base">
                <strong>Less than 1%</strong> of customers claim our{" "}
                <strong>365 day Money Back Guarantee*</strong>
              </p>
            </div>
          </div>

          <div className="overflow-hidden">
            {itemsToRender.map((item) => {
              const isOpen = openFaqItem === item.id;

              return (
                <div
                  key={item.id}
                  className="border-b border-[#eef1f1] last:border-b-0"
                >
                  <button
                    type="button"
                    onClick={() => handleFaqToggle(item.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#f5fafa] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c3d3d] focus-visible:ring-offset-2"
                  >
                    <span className="text-sm font-semibold uppercase tracking-wide text-[#0c3d3d] sm:text-base">
                      {item.title}
                    </span>
                    {isOpen ? (
                      <Minus className="h-5 w-5 text-[#0c3d3d]" />
                    ) : (
                      <Plus className="h-5 w-5 text-[#0c3d3d]" />
                    )}
                  </button>
                  {isOpen ? (
                    <div className="px-5 pb-5 text-sm leading-relaxed text-[#506060] sm:text-base">
                      {item.content}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          {remainingFaqCount > 0 && (
            <button
              type="button"
              onClick={() => setShowAllFaq((prev) => !prev)}
              className="hover:cursor-pointer mx-auto mt-3 w-full rounded-full border-none bg-transparent text-sm font-semibold underline text-[#0c3d3d] transition-colors sm:w-auto"
            >
              {showAllFaq
                ? "Hide additional FAQ's"
                : `See more ${remainingFaqCount} FAQ's`}
            </button>
          )}
        </section>
      </div>
    </div>
  );
};
