import useBlackFriday from '@/utils/useBlackFriday';
import BfCountdown from './shared/BfCountdown';
import { BLACK_FRIDAY } from '@/data/constants';

/* Sticky wrapper: keeps the bar pinned to the top while scrolling (below popups, z-60+). */
export default function AnnouncementBar() {
  return (
    <div className="sticky top-0 z-50">
      <AnnouncementBarContent />
    </div>
  );
}

function AnnouncementBarContent() {
  const bf = useBlackFriday();

  if (bf.active) {
    return (
      <div
        className="bf-shimmer w-full py-2 px-4 bg-black"
        style={{
          borderBottom: '1px solid #8A6A1E',
          backgroundImage:
            'radial-gradient(60% 140% at 50% 0%, rgba(207,153,71,0.22) 0%, transparent 70%)',
        }}
      >
        <div className="relative z-[2] flex items-center justify-center gap-x-4 gap-y-1.5 flex-wrap">
          <span
            className="text-bb-text-dark text-[0.6875rem] font-black uppercase tracking-[0.2em] px-2.5 py-0.5 rounded-sm"
            style={{ background: 'linear-gradient(90deg, #FED9A5 0%, #D09439 100%)' }}
          >
            Cyber Monday
          </span>
          <span className="text-white text-[0.75rem] font-bold uppercase tracking-[0.18em]">
            Up to <span className="bf-gold-text">{BLACK_FRIDAY.maxDiscount} Off</span> + Free
            Pouches
          </span>
          <span className="hidden sm:inline-flex items-center gap-2 text-white/55 text-[0.6875rem] font-bold uppercase tracking-[0.18em]">
            Ends in <BfCountdown bf={bf} size="sm" />
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className="w-full text-center py-2.5 px-4"
      style={{
        background: 'radial-gradient(143.34% 70.77% at 37.69% -10.12%, #FED9A5 0%, #D09439 100%)',
        borderBottom: '1px solid #8A6A1E',
      }}
    >
      <p className="text-bb-text-dark text-[0.75rem] font-bold tracking-[0.2em] uppercase">
        ★ Limited Time Offer — 34% Off ★
      </p>
    </div>
  );
}
