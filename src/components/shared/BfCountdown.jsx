import { pad } from '@/utils/useBlackFriday';

/** Boxed countdown: DD : HH : MM : SS. `bf` comes from useBlackFriday(). */
export default function BfCountdown({ bf, size = 'md' }) {
  const units = [
    [bf.days, 'Days'],
    [bf.hours, 'Hrs'],
    [bf.minutes, 'Min'],
    [bf.seconds, 'Sec'],
  ];
  const box =
    size === 'sm'
      ? 'min-w-[1.75rem] px-1 py-0.5 text-[0.75rem]'
      : 'min-w-[2.75rem] px-1.5 py-1.5 text-[1.25rem]';

  return (
    <div className="flex items-start gap-1" role="timer" aria-label="Cyber Monday sale ends in">
      {units.map(([v, label], i) => (
        <div key={label} className="flex items-start gap-1">
          <div className="flex flex-col items-center">
            <span
              className={`${box} rounded-md bg-[#1a140d] border border-bb-gold-dark/70 text-white font-black tabular-nums text-center leading-none`}
            >
              {pad(v)}
            </span>
            {size !== 'sm' && (
              <span className="text-white/45 text-[0.5625rem] font-bold uppercase tracking-widest mt-1">
                {label}
              </span>
            )}
          </div>
          {i < units.length - 1 && (
            <span
              className={`text-bb-gold-mid font-black ${size === 'sm' ? 'text-[0.75rem] leading-[1.4]' : 'text-[1.25rem] leading-[1.6]'}`}
            >
              :
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
