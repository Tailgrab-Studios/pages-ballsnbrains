import React, { useEffect, useRef, useState } from "react";
import { Badge } from "../ui/badge";
import sun from "@/assets/images/icons/sun.svg";
import Logo from "@/assets/images/logo-balls.svg";

type TimeLeft = {
  hours: string;
  minutes: string;
  seconds: string;
};

const RESET_DURATION_MS = 8 * 60 * 60 * 1000; // 8 hours
const COUNTDOWN_STORAGE_KEY = "headerSaleCountdownExpiresAt";

const formatTimeLeft = (milliseconds: number): TimeLeft => {
  const totalSeconds = Math.max(0, Math.floor(milliseconds / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    hours: hours.toString().padStart(2, "0"),
    minutes: minutes.toString().padStart(2, "0"),
    seconds: seconds.toString().padStart(2, "0"),
  };
};

const Header = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    formatTimeLeft(RESET_DURATION_MS)
  );
  const expiryRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const persistExpiry = (expiry: number) => {
      try {
        window.localStorage.setItem(COUNTDOWN_STORAGE_KEY, expiry.toString());
      } catch {
        // Storage might be unavailable (e.g. privacy mode); fail silently.
      }
    };

    const readStoredExpiry = (): number | null => {
      try {
        const storedValue = window.localStorage.getItem(COUNTDOWN_STORAGE_KEY);
        if (!storedValue) {
          return null;
        }

        const parsed = Number.parseInt(storedValue, 10);
        return Number.isFinite(parsed) ? parsed : null;
      } catch {
        return null;
      }
    };

    const initializeExpiry = (): number => {
      const now = Date.now();
      const storedExpiry = readStoredExpiry();

      if (storedExpiry && storedExpiry > now) {
        return storedExpiry;
      }

      const newExpiry = now + RESET_DURATION_MS;
      persistExpiry(newExpiry);
      return newExpiry;
    };

    const initialNow = Date.now();
    const initialExpiry = initializeExpiry();
    expiryRef.current = initialExpiry;
    setTimeLeft(formatTimeLeft(initialExpiry - initialNow));

    const intervalId = window.setInterval(() => {
      const now = Date.now();
      let expiry = expiryRef.current;

      if (!expiry) {
        expiry = initializeExpiry();
        expiryRef.current = expiry;
      }

      if (expiry <= now) {
        expiry = now + RESET_DURATION_MS;
        expiryRef.current = expiry;
        persistExpiry(expiry);
      }

      setTimeLeft(formatTimeLeft(expiry - now));
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  const countdownItems = [
    { value: timeLeft.hours, label: "Hrs" },
    { value: timeLeft.minutes, label: "Min" },
    { value: timeLeft.seconds, label: "Sec" },
  ];

  return (
    <header className="w-full min-h-10 relative bg-[#242424] animate-fade-in [--animation-delay:0ms] items-center">
      <div className="flex flex-col md:flex-row items-center justify-center h-full gap-2 px-4 py-2 sm:py-1">
        <div className="flex flex-row items-center gap-2">
          <img className="w-[21px] h-5" alt="Svg" src={sun} />

          <span className="font-bold text-white text-[14px] items-center">
            Black Friday SALE
          </span>

          <Badge
            className="bg-[#e30000] hover:bg-[#e30000] text-white h-7 px-2 rounded-md hover:cursor-pointer"
            onClick={() => {
              window.location.href = "/#buy";
            }}
          >
            <span className="font-bold text-[11.1px] tracking-[0] leading-[27px] whitespace-nowrap">
              UP TO 34% OFF
            </span>
          </Badge>
        </div>

        <div className="flex items-center gap-1">
          {countdownItems.map((item, index) => (
            <React.Fragment key={index}>
              <div className="w-7 h-7 flex flex-col bg-white rounded">
                <div className="flex items-center justify-center h-3 mt-[4.5px] font-bold text-[#0d3063] text-[12px] tracking-[0] leading-3 whitespace-nowrap">
                  {item.value}
                </div>
                <div className="flex items-center justify-center h-[7px] font-normal text-[#0d3063] text-[10px] tracking-[0] leading-[7px] whitespace-nowrap">
                  {item.label}
                </div>
              </div>
              {index < countdownItems.length - 1 && (
                <div className="flex flex-col gap-[9px]">
                  <div className="w-[5px] h-[5px] bg-white rounded-[5px]" />
                  <div className="w-[5px] h-[5px] bg-white rounded-[5px]" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
      <div className="bg-[#141414]">
        <nav
          className={`flex items-center justify-center transition-all duration-300`}
        >
          <div
            className={`flex items-center justify-center w-full max-w-[132px] py-4`}
          >
            <img src={Logo} alt="Logo" />
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
