import { useState, useEffect, useCallback } from "react";

interface UseExitIntentOptions {
  enabled?: boolean;
  delay?: number;
  onExitIntent?: () => void;
}

export const useExitIntent = ({
  enabled = true,
  delay = 0,
  onExitIntent,
}: UseExitIntentOptions = {}) => {
  const [hasTriggered, setHasTriggered] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const triggerExitIntent = useCallback(() => {
    if (!enabled || hasTriggered) return;

    setHasTriggered(true);

    if (delay > 0) {
      setTimeout(() => {
        setIsModalOpen(true);
        onExitIntent?.();
      }, delay);
    } else {
      setIsModalOpen(true);
      onExitIntent?.();
    }
  }, [enabled, hasTriggered, delay, onExitIntent]);

  useEffect(() => {
    if (!enabled || hasTriggered) return;

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) {
        triggerExitIntent();
      }
    };

    const handleScroll = () => {
      const pricingSection = document.getElementById("pricing-section");
      if (!pricingSection) return;

      const rect = pricingSection.getBoundingClientRect();

      if (rect.bottom < 0) {
        triggerExitIntent();
      }
    };

    const isMobile = window.innerWidth <= 768;

    if (isMobile) {
      window.addEventListener("scroll", handleScroll, { passive: true });
    } else {
      document.addEventListener("mouseleave", handleMouseLeave);
    }

    return () => {
      if (isMobile) {
        window.removeEventListener("scroll", handleScroll);
      } else {
        document.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, [enabled, hasTriggered, triggerExitIntent]);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  const resetExitIntent = useCallback(() => {
    setHasTriggered(false);
    setIsModalOpen(false);
  }, []);

  return {
    isModalOpen,
    hasTriggered,
    closeModal,
    resetExitIntent,
    triggerExitIntent,
  };
};
