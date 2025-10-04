import { Check, CircleCheck, Star } from "lucide-react";
import React, { useState, useEffect } from "react";
import LazyImage from "./LazyImage/LazyImage";
import LazyBackground from "./LazyBackground/LazyBackground";
import crossGreen from "./../assets/images/icons/point-cross.webp";
import oneBottleWithUsFlag from "./../assets/images/bottle/made-in-usa.png?fit=inside&w=700&h=700&format=webp&quality=50&withoutEnlargement&imagetools";
import iconCart from "./../assets/images/icons/cart-button.webp";
import iconArrow from "./../assets/images/icons/arrow-button.webp";
import bgPricing from "./../assets/images/backgrounds/bg-pricing.webp";
import unitedStatesOfAmericaFlag from "@/assets/images/icons/united-states-of-america.svg";
import shippingIcon from "@/assets/images/icons/delivery.svg";

import carrossel01 from "./../assets/images/carrossel/carrossel01.png?fit=inside&format=webp&quality=50&withoutEnlargement&imagetools";
import carrossel02 from "./../assets/images/carrossel/carrossel02.webp";
import carrossel03 from "./../assets/images/carrossel/carrossel03.webp";
import carrossel04 from "./../assets/images/carrossel/carrossel04.webp";
import carrossel05 from "./../assets/images/carrossel/carrossel05.webp";
import carrossel06 from "./../assets/images/carrossel/carrossel06.webp";
import carrossel07 from "./../assets/images/carrossel/carrossel07.webp";
import carrossel08 from "./../assets/images/carrossel/carrossel08.webp";

interface BuyBoxItem {
  text: string;
  price: string;
  secondPrice?: string;
  isStrikethrough?: boolean;
  isSecondPriceStrikethrough?: boolean;
  isIncluded?: boolean;
}

interface BuyBoxData {
  id: number;
  title: string;
  images: string[];
  items: BuyBoxItem[];
  comparePrice: string;
  originalPrice?: string;
  actualPrice: string;
  productId: string;
  purchaseUrl?: string;
}

// Mock data for buy boxes
const buyBoxes: BuyBoxData[] = [
  {
    id: 1,
    title: "1 Month Subscribe & Save",
    images: [
      carrossel01,
      carrossel02,
      carrossel03,
      carrossel04,
      carrossel05,
      carrossel06,
      carrossel07,
      carrossel08,
    ],
    items: [
      {
        text: "30 day supply delivered monthly",
        price: "$74",
        secondPrice: "$54",
        isStrikethrough: true,
        isSecondPriceStrikethrough: false,
        isIncluded: true,
      },
      {
        text: "30% OFF for life",
        price: "$20",
        isStrikethrough: true,
        isIncluded: true,
      },
      {
        text: "$10 cashback on your next purchase",
        price: "$10",
        isStrikethrough: true,
        isIncluded: true,
      },
      {
        text: "Free E-book Brazilian Recipes to Loose Weight",
        price: "$20",
        isStrikethrough: true,
        isIncluded: true,
      },
      {
        text: "Free Bottle",
        price: "$14",
        isStrikethrough: true,
        isIncluded: true,
      },
      {
        text: "Free Scoop",
        price: "$20",
        isStrikethrough: true,
        isIncluded: true,
      },
      {
        text: "Free Mystery Gift",
        price: "$20",
        isStrikethrough: true,
        isIncluded: true,
      },
    ],
    comparePrice: "$76",
    actualPrice: "$54",
    originalPrice: "$178",
    productId: "46296750096661",
    purchaseUrl: "#",
  },
  {
    id: 2,
    title: "1 Month Supply One Time Purchase",
    images: [oneBottleWithUsFlag],
    items: [
      {
        text: "30-day supply",
        price: "$74",
        isIncluded: true,
      },
      {
        text: "30% OFF for life",
        price: "$10",
        isStrikethrough: true,
      },
      {
        text: "$10 cashback on your next purchase",
        price: "$10",
        isStrikethrough: true,
      },
      {
        text: "Free E-book Brazilian Recipes to Loose Weight",
        price: "$20",
        isStrikethrough: true,
      },
      {
        text: "Free Bottle",
        price: "$20",
        isStrikethrough: true,
      },
      {
        text: "Free Scoop",
        price: "$20",
        isStrikethrough: true,
      },
      {
        text: "Free Mystery Gift",
        price: "$20",
        isStrikethrough: true,
      },
    ],
    comparePrice: "$74",
    actualPrice: "$74",
    productId: "46296750096662",
    purchaseUrl: "#",
  },
];

const BuyBoxesSection: React.FC = () => {
  const [currentSlides, setCurrentSlides] = useState<{ [key: string]: number }>(
    {}
  );
  const [quantities, setQuantities] = useState<{ [key: string]: number }>({});
  /* const [randomSales, setRandomSales] = useState<string>(""); */
  const [shippingDate, setShippingDate] = useState<string>("");
  const [remainingTime, setRemainingTime] = useState<string>("");
  const [touchStart, setTouchStart] = useState<{ [key: string]: number }>({});
  const [isDragging, setIsDragging] = useState<{ [key: string]: boolean }>({});
  const [dragOffset, setDragOffset] = useState<{ [key: string]: number }>({});
  const [isTransitioning, setIsTransitioning] = useState<{
    [key: string]: boolean;
  }>({});
  const [thumbnailScrollOffset, setThumbnailScrollOffset] = useState<{
    [key: string]: number;
  }>({});
  const [purchaseUrlOverrides, setPurchaseUrlOverrides] = useState<
    Record<number, string>
  >({});

  const getMetaContent = (name: string): string | null => {
    if (typeof document === "undefined") return null;
    const el = document.querySelector(
      `meta[name="${name}"]`
    ) as HTMLMetaElement | null;
    const content = el?.getAttribute("content")?.trim();
    return content ? content : null;
  };

  // Initialize quantities and slides
  useEffect(() => {
    const initialQuantities: { [key: string]: number } = {};
    const initialSlides: { [key: string]: number } = {};
    const initialTouchStart: { [key: string]: number } = {};
    const initialIsDragging: { [key: string]: boolean } = {};
    const initialDragOffset: { [key: string]: number } = {};
    const initialIsTransitioning: { [key: string]: boolean } = {};
    const initialThumbnailScrollOffset: { [key: string]: number } = {};

    buyBoxes.forEach((_, index) => {
      initialQuantities[index] = 1;
      initialSlides[index] = 0;
      initialTouchStart[index] = 0;
      initialIsDragging[index] = false;
      initialDragOffset[index] = 0;
      initialIsTransitioning[index] = false;
      initialThumbnailScrollOffset[index] = 0;
    });

    setQuantities(initialQuantities);
    setCurrentSlides(initialSlides);
    setTouchStart(initialTouchStart);
    setIsDragging(initialIsDragging);
    setDragOffset(initialDragOffset);
    setIsTransitioning(initialIsTransitioning);
    setThumbnailScrollOffset(initialThumbnailScrollOffset);
  }, []);

  // Load per-box purchase URL overrides from meta tags
  useEffect(() => {
    const overrides: Record<number, string> = {};
    buyBoxes.forEach((b) => {
      const meta = getMetaContent(`buybox-${b.id}-url`);
      if (meta) overrides[b.id] = meta;
    });
    setPurchaseUrlOverrides(overrides);
  }, []);

  // Generate random sales number
  /* useEffect(() => {
    const randomNum = Math.floor(Math.random() * (4200 - 3800 + 1)) + 3800;
    setRandomSales(randomNum.toLocaleString());
  }, []); */

  // Set shipping date
  useEffect(() => {
    const today = new Date();
    const options: Intl.DateTimeFormatOptions = {
      month: "long",
      day: "numeric",
    };
    const formatted = today.toLocaleDateString("en-US", options);
    setShippingDate(`Ships today, ${formatted}`);
  }, []);

  // Countdown timer
  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const today = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate(),
        14,
        0
      );
      const currentHour = now.getHours();

      let targetTime = today;
      if (currentHour > 14) {
        targetTime = new Date(today.getTime() + 86400000); // Next day
      }

      const distance = Math.abs(now.getTime() - targetTime.getTime());
      const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setRemainingTime(`${hours}hr ${minutes}mins ${seconds}sec`);
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  // Enhanced smooth navigation with velocity control
  const nextSlide = (boxIndex: number) => {
    const newIndex =
      (currentSlides[boxIndex] + 1) % buyBoxes[boxIndex].images.length;
    setCurrentSlides((prev) => ({
      ...prev,
      [boxIndex]: newIndex,
    }));
    // Smooth continuous thumbnail centering
    setTimeout(() => centerThumbnail(boxIndex, newIndex), 50);
  };

  const prevSlide = (boxIndex: number) => {
    const newIndex =
      currentSlides[boxIndex] === 0
        ? buyBoxes[boxIndex].images.length - 1
        : currentSlides[boxIndex] - 1;
    setCurrentSlides((prev) => ({
      ...prev,
      [boxIndex]: newIndex,
    }));
    // Smooth continuous thumbnail centering
    setTimeout(() => centerThumbnail(boxIndex, newIndex), 50);
  };

  const goToSlide = (boxIndex: number, slideIndex: number) => {
    setCurrentSlides((prev) => ({
      ...prev,
      [boxIndex]: slideIndex,
    }));
    // Immediate smooth centering for direct navigation
    setTimeout(() => centerThumbnail(boxIndex, slideIndex), 30);
  };

  // Function to smoothly scroll thumbnail carousel with continuous flow
  const centerThumbnail = (boxIndex: number, slideIndex: number) => {
    const thumbnailWidth = window.innerWidth >= 768 ? 90 + 8 : 64 + 8; // thumbnail width + gap
    const containerWidth = window.innerWidth >= 768 ? 300 : 250; // approximate visible width
    const totalThumbnails = buyBoxes[boxIndex].images.length;

    // Calculate smooth continuous scroll position
    const centerOffset = containerWidth / 2 - thumbnailWidth / 2;
    const thumbnailOffset = slideIndex * thumbnailWidth;

    // Create smooth interpolation for continuous flow
    const targetOffset = thumbnailOffset - centerOffset;
    const maxScroll = Math.max(
      0,
      totalThumbnails * thumbnailWidth - containerWidth
    );

    // Use smooth easing for continuous movement
    const smoothOffset = Math.max(0, Math.min(targetOffset, maxScroll));

    // Apply smooth transition with custom easing
    setThumbnailScrollOffset((prev) => ({
      ...prev,
      [boxIndex]: -smoothOffset,
    }));
  };

  // Touch handlers for swipe navigation
  const handleTouchStart = (boxIndex: number, e: React.TouchEvent) => {
    const touch = e.touches[0];
    setTouchStart((prev) => ({ ...prev, [boxIndex]: touch.clientX }));
    setIsDragging((prev) => ({ ...prev, [boxIndex]: true }));
    setIsTransitioning((prev) => ({ ...prev, [boxIndex]: false }));
  };

  const handleTouchMove = (boxIndex: number, e: React.TouchEvent) => {
    if (!isDragging[boxIndex]) return;

    const touch = e.touches[0];
    const currentX = touch.clientX;
    const startX = touchStart[boxIndex];
    const diff = currentX - startX;

    // Update drag offset for smooth movement
    setDragOffset((prev) => ({ ...prev, [boxIndex]: diff }));
  };

  const handleTouchEnd = (boxIndex: number) => {
    if (!isDragging[boxIndex]) return;

    const diff = dragOffset[boxIndex];
    const threshold = 50; // Minimum swipe distance

    setIsDragging((prev) => ({ ...prev, [boxIndex]: false }));
    setIsTransitioning((prev) => ({ ...prev, [boxIndex]: true }));

    if (Math.abs(diff) > threshold) {
      if (diff > 0) {
        prevSlide(boxIndex);
      } else {
        nextSlide(boxIndex);
      }
    }

    // Reset drag offset with smoother transition
    setTimeout(() => {
      setDragOffset((prev) => ({ ...prev, [boxIndex]: 0 }));
    }, 50);

    setTimeout(() => {
      setIsTransitioning((prev) => ({ ...prev, [boxIndex]: false }));
    }, 800);
  };

  // Mouse handlers for desktop drag
  const handleMouseDown = (boxIndex: number, e: React.MouseEvent) => {
    setTouchStart((prev) => ({ ...prev, [boxIndex]: e.clientX }));
    setIsDragging((prev) => ({ ...prev, [boxIndex]: true }));
    setIsTransitioning((prev) => ({ ...prev, [boxIndex]: false }));
  };

  const handleMouseMove = (boxIndex: number, e: React.MouseEvent) => {
    if (!isDragging[boxIndex]) return;

    const currentX = e.clientX;
    const startX = touchStart[boxIndex];
    const diff = currentX - startX;

    // Update drag offset for smooth movement
    setDragOffset((prev) => ({ ...prev, [boxIndex]: diff }));
  };

  const handleMouseUp = (boxIndex: number) => {
    if (!isDragging[boxIndex]) return;

    const diff = dragOffset[boxIndex];
    const threshold = 50; // Minimum drag distance

    setIsDragging((prev) => ({ ...prev, [boxIndex]: false }));
    setIsTransitioning((prev) => ({ ...prev, [boxIndex]: true }));

    if (Math.abs(diff) > threshold) {
      if (diff > 0) {
        prevSlide(boxIndex);
      } else {
        nextSlide(boxIndex);
      }
    }

    // Reset drag offset with smoother transition
    setTimeout(() => {
      setDragOffset((prev) => ({ ...prev, [boxIndex]: 0 }));
    }, 50);

    setTimeout(() => {
      setIsTransitioning((prev) => ({ ...prev, [boxIndex]: false }));
    }, 800);
  };

  /* const updateQuantity = (boxIndex: number, change: number) => {
    setQuantities((prev) => ({
      ...prev,
      [boxIndex]: Math.max(1, prev[boxIndex] + change),
    }));
  }; */

  const handleAddToCart = (boxIndex: number) => {
    // Handle add to cart functionality
    console.log(
      `Adding ${quantities[boxIndex]} of product ${buyBoxes[boxIndex].productId} to cart`
    );
  };

  return (
    <LazyBackground
      src={bgPricing}
      backgroundSize="75%"
      backgroundPosition="bottom"
      backgroundRepeat="no-repeat"
      className="buy-boxes-section relative py-16 px-4 overflow-hidden bg-[#F5FFE9]"
    >
      <div className="container mx-auto max-w-7xl relative z-10" id="buy">
        {/* Header */}
        <div className="text-center mb-12 max-w-[690px] mx-auto">
          <div className="flex flex-col items-center justify-center gap-4 mb-6">
            <div className="flex flex-row items-center gap-4">
              {/* Repeat star five times */}
              <div className="flex items-center gap-1">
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
            <h2 className="text-3xl md:text-4xl lg:text-[52px] font-bold text-black">
              Daily Food Craving Control
            </h2>
            <p className="font-semibold mb-8">
              Transform Your Relationship With Food Forever
            </p>
            <ul className="text-start space-y-2 md:text-center">
              <li className="flex items-center gap-2">
                <CircleCheck className="text-green-600 fill-green-300/50 min-w-[24px]" />{" "}
                The only daily blend formulated to naturally boost GLP-1
              </li>
              <li className="flex items-center gap-2">
                <CircleCheck className="text-green-600 fill-green-300/50 min-w-[24px]" />{" "}
                Delicious tropical taste from real Brazilian superfoods
              </li>
              <li className="flex items-center gap-2">
                <CircleCheck className="text-green-600 fill-green-300/50 min-w-[24px]" />{" "}
                Sugar Free, Low Calories & No Artificial Junk
              </li>
              <li className="flex items-center gap-2">
                <CircleCheck className="text-green-600 fill-green-300/50 min-w-[24px]" />{" "}
                Doctor-formulated to target the root cause of cravings
              </li>
              <li className="flex items-center gap-2">
                <CircleCheck className="text-green-600 fill-green-300/50 min-w-[24px]" />{" "}
                Costs a fraction of synthetic GLP-1 injections
              </li>
            </ul>
          </div>
          <div>
            <ul className="flex flex-row flex-wrap w-fit px-6 mx-auto gap-4 items-center justify-center bg-white rounded-full p-2 border border-[#000]/20">
              <li className="font-semibold flex items-center gap-2">
                <img
                  src={shippingIcon}
                  alt="Shipping Icon"
                  className="w-[32px] h-[32px]"
                />
                Ships by <strong className="text-green-700">Tue, Sep 30</strong>
              </li>
              <li className="flex font-semibold items-center gap-2">
                {/* Import EUA Flag Responsive Image */}
                <img
                  src={unitedStatesOfAmericaFlag}
                  alt="United States of America Flag"
                  className="w-[32px] h-[32px]"
                />
                Expedited{" "}
                <strong className="text-red-600">USPS Shipping</strong>
              </li>
            </ul>
          </div>
        </div>

        {/* Buy Boxes Grid */}
        <div className="flex flex-col sm:grid sm:grid-cols-2 gap-8 max-w-6xl justify-center mx-auto sm:w-fit">
          {buyBoxes.map((box, boxIndex) => (
            <div
              key={boxIndex}
              className="buy-box bg-white border-[3px] border-[#639d3d] rounded-lg overflow-hidden shadow-lg lg:max-w-[415px]"
            >
              {/* Special Offer Banner */}
              {box.id === 1 && (
                <div className="bg-[#ECD241] text-black text-center py-[14px] font-bold text-[20px]">
                  Special Offer
                </div>
              )}

              {/* Product Title */}
              <div className="p-4 text-center">
                <h3 className="text-[28px] font-extrabold text-black mb-4 md:text-[32px] text-wrap leading-[28px] md:leading-[32px]">
                  {box.title}
                </h3>

                {/* Image Slider */}
                {box.images.length > 1 ? (
                  <div className="relative mb-4">
                    <div
                      className="aspect-square bg-gray-100 rounded-lg overflow-hidden relative cursor-grab active:cursor-grabbing select-none"
                      onTouchStart={(e) => handleTouchStart(boxIndex, e)}
                      onTouchMove={(e) => handleTouchMove(boxIndex, e)}
                      onTouchEnd={() => handleTouchEnd(boxIndex)}
                      onMouseDown={(e) => handleMouseDown(boxIndex, e)}
                      onMouseMove={(e) => handleMouseMove(boxIndex, e)}
                      onMouseUp={() => handleMouseUp(boxIndex)}
                      onMouseLeave={() => handleMouseUp(boxIndex)}
                    >
                      {/* Container for all images with ultra-smooth sliding */}
                      <div
                        className="flex w-full h-full"
                        style={{
                          transform: `translateX(${
                            -((currentSlides[boxIndex] || 0) * 100) +
                            (dragOffset[boxIndex] || 0) /
                              (window.innerWidth * 0.3)
                          }%)`,
                          transition: isTransitioning[boxIndex]
                            ? "transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)"
                            : "none",
                        }}
                      >
                        {box.images.map((image, imageIndex) => (
                          <LazyImage
                            key={imageIndex}
                            src={image}
                            alt={`Product ${boxIndex + 1} - Image ${
                              imageIndex + 1
                            }`}
                            className="w-full h-full object-cover flex-shrink-0"
                            width={400}
                            height={400}
                          />
                        ))}
                      </div>

                      {/* Navigation Arrows with ultra-smooth transitions */}
                      <button
                        onClick={() => prevSlide(boxIndex)}
                        className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-md transition-all duration-300 ease-out hover:scale-105 active:scale-95 z-10 focus:outline-none focus:ring-2 focus:ring-[#639d3d] focus:ring-offset-2"
                        aria-label={`Previous image for ${box.title}`}
                      >
                        <svg
                          className="w-4 h-4 text-gray-600"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 19l-7-7 7-7"
                          />
                        </svg>
                      </button>

                      <button
                        onClick={() => nextSlide(boxIndex)}
                        className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-md transition-all duration-300 ease-out hover:scale-105 active:scale-95 z-10 focus:outline-none focus:ring-2 focus:ring-[#639d3d] focus:ring-offset-2"
                        aria-label={`Next image for ${box.title}`}
                      >
                        <svg
                          className="w-4 h-4 text-gray-600"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </button>
                    </div>

                    {/* Thumbnail Navigation */}
                    <div className="relative mt-3 overflow-hidden">
                      <div
                        className="flex gap-2 transition-all duration-700 ease-in-out"
                        style={{
                          transform: `translateX(${
                            thumbnailScrollOffset[boxIndex] || 0
                          }px)`,
                          width: `${
                            box.images.length *
                            (window.innerWidth >= 768 ? 98 : 72)
                          }px`,
                        }}
                      >
                        {box.images.map((_, slideIndex) => (
                          <button
                            key={slideIndex}
                            onClick={() => goToSlide(boxIndex, slideIndex)}
                            className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all duration-500 md:w-[90px] md:h-[90px] relative flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-[#639d3d] focus:ring-offset-2 ${
                              currentSlides[boxIndex] === slideIndex
                                ? "border-[#639d3d] scale-105 shadow-lg"
                                : "border-gray-200 hover:border-gray-300 hover:scale-102"
                            }`}
                            aria-label={`Go to image ${slideIndex + 1} of ${
                              box.title
                            }`}
                          >
                            <LazyImage
                              src={box.images[slideIndex]}
                              alt={`Thumbnail ${slideIndex + 1}`}
                              className="w-full h-full object-cover"
                              width={64}
                              height={64}
                            />
                            {/* Fade overlay for inactive thumbnails */}
                            {currentSlides[boxIndex] !== slideIndex && (
                              <div className="absolute inset-0 bg-white/30 transition-all duration-500 ease-in-out"></div>
                            )}
                            {/* Active indicator */}
                            {currentSlides[boxIndex] === slideIndex && (
                              <div className="absolute inset-0 ring-2 ring-[#639d3d] ring-opacity-60 rounded-lg transition-all duration-500 ease-in-out"></div>
                            )}
                          </button>
                        ))}
                      </div>

                      {/* Gradient overlays for scroll indication */}
                      {box.images.length > 3 && (
                        <>
                          <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-white to-transparent pointer-events-none z-10"></div>
                          <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-white to-transparent pointer-events-none z-10"></div>
                        </>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="relative mb-4">
                    <div className="aspect-square rounded-lg overflow-hidden relative">
                      <LazyImage
                        src={box.images[0]}
                        alt={`Product ${boxIndex + 1}`}
                        className="w-full h-full object-contain"
                        width={400}
                        height={400}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Features List */}
              <div className="px-4">
                <div className="mb-6">
                  {box.items.map((item, itemIndex) => (
                    <div
                      key={itemIndex}
                      className="flex items-center justify-between py-3 border-b border-[#639d3d]/20"
                    >
                      <div className="flex items-center gap-3">
                        {item.isIncluded ? (
                          <div>
                            <Check
                              className="w-5 h-5 text-[#639d3d]"
                              strokeWidth={3}
                            />
                          </div>
                        ) : (
                          <LazyImage
                            src={crossGreen}
                            alt="Feature icon"
                            className="w-4 h-4"
                            width={16}
                            height={16}
                          />
                        )}
                        <span
                          className={`font-bold text-sm md:text-base ${
                            item.isIncluded ? "text-black" : "text-gray-400"
                          }`}
                        >
                          {item.isIncluded && box.id === 1 ? (
                            <>
                              <span className="text-[#639D3D]">
                                {item.text.split(" ")[0]}
                              </span>
                              {" " + item.text.split(" ").slice(1).join(" ")}
                            </>
                          ) : (
                            item.text
                          )}
                        </span>
                      </div>
                      {item.price && (
                        <div className="flex items-center gap-2">
                          <span
                            className={`font-bold text-sm md:text-base ${
                              item.isStrikethrough
                                ? "text-gray-400 relative rotated-strikethrough"
                                : "text-gray-700"
                            }`}
                          >
                            {item.price}
                          </span>
                          {item.secondPrice && (
                            <span
                              className={`font-bold text-sm md:text-base ${
                                item.isSecondPriceStrikethrough
                                  ? "text-gray-400 relative rotated-strikethrough"
                                  : "text-gray-700"
                              }`}
                            >
                              {item.secondPrice}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  ))}

                  {/* Free USA Shipping */}
                  <div className="flex items-center justify-between py-3 border-b border-[#639d3d]/20">
                    <div className="flex items-center gap-3">
                      <div>
                        <Check
                          className="w-5 h-5 text-[#639d3d]"
                          strokeWidth={3}
                        />
                      </div>
                      <span className="font-semibold text-sm md:text-base text-black">
                        <span className="text-[#639D3D]">Free</span> USA
                        Shipping!
                      </span>
                    </div>
                    <span className="font-bold text-sm md:text-base text-black relative rotated-strikethrough">
                      $20
                    </span>
                  </div>
                  {box.id === 1 && (
                    <div className="flex items-center justify-between py-3 border-b border-[#639d3d]/20">
                      <div className="flex items-center gap-3">
                        <div>
                          <Check
                            className="w-5 h-5 text-[#639d3d]"
                            strokeWidth={3}
                          />
                        </div>
                        <span className="font-semibold text-sm md:text-base text-black">
                          <span className="text-[#639D3D]">365</span> Money Back
                          Guarantee
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Pricing */}
              <div className="px-4 mb-6">
                <div className="flex items-center justify-end">
                  {/* <div className="flex items-center border border-gray-300 rounded-lg">
                    <button
                      onClick={() => updateQuantity(boxIndex, -1)}
                      className="px-3 py-2 hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-[#639d3d] focus:ring-offset-2"
                      disabled={quantities[boxIndex] <= 1}
                      aria-label={`Decrease quantity for ${box.title}`}
                    >
                      -
                    </button>
                    <span className="px-4 py-2 font-semibold">
                      {quantities[boxIndex]}
                    </span>
                    <button
                      onClick={() => updateQuantity(boxIndex, 1)}
                      className="px-3 py-2 hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-[#639d3d] focus:ring-offset-2"
                      aria-label={`Increase quantity for ${box.title}`}
                    >
                      +
                    </button>
                  </div>

                  <div></div> */}

                  <div className="flex flex-row text-right gap-3.5">
                    {box.originalPrice && (
                      <div className="text-[24px] md:text-[36px] font-normal text-black line-through decoration-red-500">
                        {box.originalPrice}
                      </div>
                    )}
                    <div className="text-[24px] md:text-[36px] font-extrabold text-black">
                      {box.actualPrice}
                    </div>
                  </div>
                </div>
              </div>

              {/* Add to Cart / Buy Link */}
              <div className="px-4 mb-4">
                {purchaseUrlOverrides[box.id] || box.purchaseUrl ? (
                  <a
                    href={purchaseUrlOverrides[box.id] || box.purchaseUrl}
                    className="uppercase w-full bg-[#00ad21] hover:cursor-pointer hover:bg-[#009a1e] text-white font-bold py-4 px-6 rounded-lg flex items-center justify-center gap-3 text-lg transition-colors shadow-lg focus:outline-none focus:ring-2 focus:ring-[#639d3d] focus:ring-offset-2"
                    aria-label={`Buy ${box.title}`}
                  >
                    <LazyImage
                      src={iconCart}
                      alt="Shopping cart icon"
                      className="w-6 h-6"
                      width={27}
                      height={24}
                    />
                    Buy Now
                    <LazyImage
                      src={iconArrow}
                      alt="Arrow icon"
                      className="w-3 h-4"
                      width={12}
                      height={14}
                    />
                  </a>
                ) : (
                  <button
                    onClick={() => handleAddToCart(boxIndex)}
                    className="uppercase w-full bg-[#00ad21] hover:cursor-pointer hover:bg-[#009a1e] text-white font-bold py-4 px-6 rounded-lg flex items-center justify-center gap-3 text-lg transition-colors shadow-lg focus:outline-none focus:ring-2 focus:ring-[#639d3d] focus:ring-offset-2"
                    aria-label={`Add ${box.title} to cart`}
                  >
                    <LazyImage
                      src={iconCart}
                      alt="Shopping cart icon"
                      className="w-6 h-6"
                      width={27}
                      height={24}
                    />
                    Add to Cart
                    <LazyImage
                      src={iconArrow}
                      alt="Arrow icon"
                      className="w-3 h-4"
                      width={12}
                      height={14}
                    />
                  </button>
                )}
              </div>

              {/* Checklist */}
              <div className="px-4 mb-4">
                <div className="flex flex-col md:flex-row flex-wrap items-center justify-center gap-2 text-sm text-black font-medium">
                  {box.id === 1 ? (
                    <>
                      {" "}
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-[#32CD32] rounded-full flex items-center justify-center">
                          <svg
                            className="w-2.5 h-2 text-white"
                            viewBox="0 0 10 6"
                            fill="none"
                          >
                            <path
                              d="M2 3L4 5L8 1"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                        <span className="text-[12px]">Delivered monthly</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-[#32CD32] rounded-full flex items-center justify-center">
                          <svg
                            className="w-2.5 h-2 text-white"
                            viewBox="0 0 10 6"
                            fill="none"
                          >
                            <path
                              d="M2 3L4 5L8 1"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                        <span className="text-[12px]">365 Day Guarantee</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-[#32CD32] rounded-full flex items-center justify-center">
                          <svg
                            className="w-2.5 h-2 text-white"
                            viewBox="0 0 10 6"
                            fill="none"
                          >
                            <path
                              d="M2 3L4 5L8 1"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                        <span className="text-[12px]">
                          Online portal for easy cancel, skip, or pause.
                        </span>
                      </div>
                    </>
                  ) : (
                    <>
                      {" "}
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-[#32CD32] rounded-full flex items-center justify-center">
                          <svg
                            className="w-2.5 h-2 text-white"
                            viewBox="0 0 10 6"
                            fill="none"
                          >
                            <path
                              d="M2 3L4 5L8 1"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                        <span className="text-[12px]">
                          60-Day Money Back Guarantee
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-[#32CD32] rounded-full flex items-center justify-center">
                          <svg
                            className="w-2.5 h-2 text-white"
                            viewBox="0 0 10 6"
                            fill="none"
                          >
                            <path
                              d="M2 3L4 5L8 1"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                        <span className="text-[12px]">Free Shipping+</span>
                      </div>
                    </>
                  )}
                  {/*                   <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-[#32CD32] rounded-full flex items-center justify-center">
                      <svg
                        className="w-2.5 h-2 text-white"
                        viewBox="0 0 10 6"
                        fill="none"
                      >
                        <path
                          d="M2 3L4 5L8 1"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <span className="text-[12px]">
                      60-Day Money Back Guarantee
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-[#32CD32] rounded-full flex items-center justify-center">
                      <svg
                        className="w-2.5 h-2 text-white"
                        viewBox="0 0 10 6"
                        fill="none"
                      >
                        <path
                          d="M2 3L4 5L8 1"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <span className="text-[12px]">Free Shipping+</span>
                  </div> */}
                </div>
              </div>

              {/* Divider */}
              <hr className="bg-[#639d3d] h-px border-none mx-4" />

              {/* Shipping Calculator */}
              <div className="flex justify-center p-4 text-center text-sm text-[#2f0147] max-w-[284px] mx-auto">
                <div className="flex flex-col items-center justify-center gap-1">
                  <p className="text-black">
                    <strong className="text-black">{shippingDate}</strong> if
                    ordered within{" "}
                    <span className="text-[#00ad21] font-semibold">
                      {remainingTime}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </LazyBackground>
  );
};

export default BuyBoxesSection;
