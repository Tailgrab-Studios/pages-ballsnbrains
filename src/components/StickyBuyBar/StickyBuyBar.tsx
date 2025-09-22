import { useState, useEffect } from "react";

type StickyBuyBarProps = {
  productName?: string;
  price?: string;
  originalPrice?: string;
  discount?: string;
  pricingSectionIds?: string[];
  buyTargetId?: string;
  onBuyClick?: () => void;
};

const StickyBuyBar = ({
  productName = "Produto Especial",
  price = "R$ 97,00",
  originalPrice = "R$ 197,00",
  discount = "50% OFF",
  pricingSectionIds = ["pricing-section", "pricing"],
  buyTargetId = "pricing",
  onBuyClick = () => window.scrollTo({ top: 0, behavior: "smooth" }),
}: StickyBuyBarProps) => {
  const [isVisible, setIsVisible] = useState(true);

  const handleBuyClick = () => {
    if (buyTargetId) {
      const target = document.getElementById(buyTargetId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    onBuyClick();
  };

  useEffect(() => {
    const sections = pricingSectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as Element[];

    if (sections.length === 0) return;

    const intersecting = new Set<Element>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            intersecting.add(entry.target);
          } else {
            intersecting.delete(entry.target);
          }
        });
        setIsVisible(intersecting.size === 0);
      },
      {
        threshold: 0.1, // Considera visível quando 10% da seção está na tela
        rootMargin: "0px 0px -50px 0px", // Adiciona margem para melhor UX
      }
    );

    sections.forEach((el) => observer.observe(el));

    return () => {
      sections.forEach((el) => observer.unobserve(el));
      observer.disconnect();
    };
  }, [pricingSectionIds]);
  if (!isVisible) return null;

  return (
    <>
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t-2 border-primary shadow-lg">
        <div className="px-4 py-3">
          <div className="max-w-full flex flex-col md:flex-row items-center justify-between">
            <div className="flex-1 mb-2 md:mb-0">
              <div className="text-sm font-medium text-gray-800 truncate">
                {productName}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-primary">{price}</span>
                {originalPrice && (
                  <span className="text-sm text-gray-500 line-through">
                    {originalPrice}
                  </span>
                )}
                {discount && (
                  <span className="text-xs bg-red-500 text-white px-2 py-1 rounded-full font-bold">
                    {discount}
                  </span>
                )}
              </div>
            </div>
            <button
              onClick={handleBuyClick}
              className="bg-primary hover:bg-primary-dark text-white font-bold text-sm md:text-base py-3 px-6 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg w-full"
            >
              ADD TO CART ▶
            </button>
          </div>
        </div>
      </div>

      <div className="hidden md:block fixed bottom-6 right-6 z-50">
        <div className="bg-white rounded-xl shadow-2xl border border-gray-200 p-4 max-w-sm">
          <div className="text-center">
            <div className="text-sm font-medium text-gray-800 mb-2">
              {productName}
            </div>
            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="text-xl font-bold text-primary">{price}</span>
              {originalPrice && (
                <span className="text-sm text-gray-500 line-through">
                  {originalPrice}
                </span>
              )}
            </div>
            {discount && (
              <div className="mb-3">
                <span className="text-sm bg-red-500 text-white px-3 py-1 rounded-full font-bold">
                  {discount}
                </span>
              </div>
            )}
            <button
              onClick={handleBuyClick}
              className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3 px-4 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg hover:scale-105"
            >
              TRY BOM DIA GLP-1 TODAY
            </button>
          </div>
        </div>
      </div>

      <div className="md:hidden h-20"></div>
    </>
  );
};

export default StickyBuyBar;
