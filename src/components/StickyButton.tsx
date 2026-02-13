import { useEffect, useState } from "react";

const VISIBILITY_THRESHOLD_MULTIPLIER = 1.2;

export const StickyButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleVisibility = () => {
      const threshold = window.innerHeight * VISIBILITY_THRESHOLD_MULTIPLIER;
      setIsVisible(window.scrollY > threshold);
    };

    handleVisibility();
    window.addEventListener("scroll", handleVisibility, { passive: true });
    window.addEventListener("resize", handleVisibility);

    return () => {
      window.removeEventListener("scroll", handleVisibility);
      window.removeEventListener("resize", handleVisibility);
    };
  }, []);

  return (
    <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
      <div
        className={`fixed text-[15px] bg-white bg-no-repeat shadow-[rgba(0,0,0,0.19)_1px_0px_10px_1px] box-border caret-transparent leading-[27px] text-center w-full z-10 p-[15px] left-0 bottom-0 transition-all duration-300 md:text-base md:leading-[28.8px] md:pt-[19px] md:px-0 ${
          isVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-full pointer-events-none"
        }`}
      >
        <a
          href="https://lp.ballsnbrains.com/preclick"
          className="text-white text-base font-bold bg-green-600 shadow-[rgba(0,0,0,0)_0px_0px_0px_0px] box-border caret-transparent block leading-[20.8px] max-w-max w-full z-[9999] m-auto px-6 py-3 rounded-bl rounded-br rounded-tl rounded-tr md:text-xl md:inline md:leading-[26px] md:max-w-none md:w-max"
        >
          APPLY DISCOUNT &amp; CHECK AVAILABILITY
        </a>
      </div>
    </div>
  );
};
