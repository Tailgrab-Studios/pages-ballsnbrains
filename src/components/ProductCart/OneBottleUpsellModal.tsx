import { useEffect, useCallback } from "react";
import { X } from "lucide-react";
import ProductImage from "../../assets/images/bottle/2plus2-us-mockup.png?fit=inside&format=webp&quality=80&withoutEnlargement&imagetools";

interface OneBottleUpsellModalProps {
  isOpen: boolean;
  onClose: () => void;
  acceptUrl: string;
  declineUrl: string;
}

const OneBottleUpsellModal = ({
  isOpen,
  onClose,
  acceptUrl,
  declineUrl,
}: OneBottleUpsellModalProps) => {
  // Handle ESC key to close modal
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="upsell-modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Content */}
      <div className="relative w-full max-w-md mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 p-1.5 rounded-full bg-white/80 hover:bg-white transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5 text-gray-500" />
        </button>

        {/* Header with Brand Color */}
        <div className="bg-[#C49A43] px-6 py-5 text-center">
          {/* Title */}
          <h2
            id="upsell-modal-title"
            className="text-2xl md:text-3xl font-bold text-white mb-2"
          >
            FLASH OFFER
          </h2>

          {/* Subtitle */}
          <p className="text-white/90 text-sm md:text-base">
            You qualify to get{" "}
            <span className="font-semibold text-white">2 FREE</span> bottles
            when you purchase just two bottle of{" "}
            <span className="font-semibold text-white">
              Balls and Brains Ultimate Stack
            </span>
          </p>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Product Image with Badge */}
          <div className="relative flex justify-center items-center mb-6 ">
            <div className="relative">
              <img
                src={ProductImage}
                alt="Buy 1 Get 1 Free - Balls and Brains"
                className="max-w-[320px] mt-8 object-contain"
              />
              {/* Sticker Badge */}
              <div className="absolute -top-1 -right-1 md:-right-2 bg-gradient-to-br from-[#C49A43] to-[#C49A43] text-white rounded-full w-16 h-16 md:w-18 md:h-18 flex flex-col items-center justify-center transform rotate-12 shadow-lg border-3 border-white">
                <span className="text-[10px] font-bold leading-tight">
                  BUY 2
                </span>
                <span className="text-xs md:text-sm font-black leading-tight">
                  GET 2
                </span>
                <span className="text-[10px] font-bold leading-tight">
                  FREE!
                </span>
              </div>
            </div>
          </div>

          {/* Price */}
          <div className="text-center mb-5">
            <span className="text-3xl md:text-4xl font-black text-[#C49A43]">
              $24.75
            </span>
            <span className="text-gray-500 text-sm ml-1">per bottle</span>
          </div>

          {/* Doctor Recommendation */}
          <p className="text-xs text-gray-500 italic text-center mb-6 px-2">
            *In order to see real lasting testosterone optimization results,
            based on +50,000 customers experiences, Dr. James Mitchell highly
            recommends you grab at least 4 bottles.
          </p>

          {/* CTA Buttons */}
          <div className="space-y-3">
            {/* Accept Button */}
            <a
              href={acceptUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="block w-full py-4 px-6 bg-[#C49A43] hover:bg-[#b38a3a] text-white font-bold text-base rounded-lg shadow-md transform transition-all duration-200 hover:shadow-lg active:scale-[0.98] text-center"
            >
              Yes, Unlock My Savings Now
            </a>

            {/* Decline Button */}
            <a
              href={declineUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="block w-full py-3 px-6 bg-gray-200 hover:bg-gray-300 text-gray-600 font-medium text-sm rounded-lg transition-colors duration-200 text-center"
            >
              No, Thanks. I Don't Want This Upgrade
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OneBottleUpsellModal;
