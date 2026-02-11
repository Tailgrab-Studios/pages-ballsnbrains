import { useState, useEffect } from "react";

/**
 * Hook to manage a countdown timer.
 * Prioritizes the date from <meta name="countdown-date" content="...">
 * @param defaultTargetDate Optional fallback date if meta tag is missing
 * @returns Formatted time string "00h : 00m : 00s"
 */
export const useCountdown = (defaultTargetDate?: Date) => {
  const [targetDate] = useState(() => {
    const metaTag = document.querySelector('meta[name="countdown-date"]');
    const metaValue = metaTag?.getAttribute("content");
    if (metaValue) {
      const date = new Date(metaValue);
      if (!isNaN(date.getTime())) return date;
    }
    return defaultTargetDate || new Date();
  });

  const [timeLeft, setTimeLeft] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +targetDate - +new Date();
      let newTimeLeft = { hours: 0, minutes: 0, seconds: 0 };

      if (difference > 0) {
        newTimeLeft = {
          hours: Math.floor(difference / (1000 * 60 * 60)),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      }

      return newTimeLeft;
    };

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    // Initial calculation
    setTimeLeft(calculateTimeLeft());

    return () => clearInterval(timer);
  }, [targetDate]);

  const formatNumber = (num: number) => String(num).padStart(2, "0");

  return `${formatNumber(timeLeft.hours)}h : ${formatNumber(timeLeft.minutes)}m : ${formatNumber(timeLeft.seconds)}s`;
};
