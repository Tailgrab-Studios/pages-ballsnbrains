import { useEffect, useState } from 'react';
import { BLACK_FRIDAY } from '@/data/constants';

const END = new Date(BLACK_FRIDAY.endsAt).getTime();
const DAY = 86400000;

/* Evergreen: the sale never turns off. Once endsAt passes, the countdown
   rolls over to the same time on the next day (end of day, US Eastern). */
function getRemaining() {
  const now = Date.now();
  if (now < END) return END - now;
  const target = END + Math.ceil((now - END + 1) / DAY) * DAY;
  return target - now;
}

/** Returns { active, days, hours, minutes, seconds } and ticks every second while active. */
export default function useBlackFriday() {
  const [ms, setMs] = useState(getRemaining);
  const active = BLACK_FRIDAY.enabled;

  useEffect(() => {
    if (!active) return undefined;
    const id = setInterval(() => setMs(getRemaining()), 1000);
    return () => clearInterval(id);
  }, [active]);

  const s = Math.floor(ms / 1000);
  return {
    active,
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

export const pad = n => String(n).padStart(2, '0');
