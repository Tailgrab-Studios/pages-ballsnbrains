import BfCountdown from './shared/BfCountdown';
import { BLACK_FRIDAY } from '@/data/constants';

/** Hero card shown at the top of the buy box while the sale is active. */
export default function BlackFridayBanner({ bf }) {
  return (
    <div
      className="bf-shimmer rounded-2xl p-4 mb-5 flex items-center justify-between gap-4 flex-wrap"
      style={{
        background:
          'radial-gradient(120% 140% at 0% 0%, rgba(207,153,71,0.25) 0%, transparent 55%), #0d0a07',
        boxShadow: '0 0 0 1.5px #c49b43, 0 12px 40px rgba(207,153,71,0.12)',
      }}
    >
      <div className="relative z-[2]">
        <p className="text-white/55 text-[0.625rem] font-bold uppercase tracking-[0.3em] mb-0.5">
          Biggest sale of the year
        </p>
        <p
          className="text-[1.75rem] md:text-[2rem] font-black uppercase leading-none tracking-tight"
          style={{ fontFamily: "'Mona Sans', system-ui, sans-serif" }}
        >
          <span className="text-white">Black </span>
          <span className="bf-gold-text">Friday</span>
        </p>
        <p className="text-white/80 text-[0.8125rem] mt-1.5">
          Up to <strong className="text-bb-green-light">{BLACK_FRIDAY.maxDiscount} off</strong> +
          up to <strong className="text-white">3 free pouches</strong>
        </p>
      </div>
      <div className="relative z-[2]">
        <p className="text-bb-gold text-[0.625rem] font-bold uppercase tracking-[0.25em] mb-1.5">
          Sale ends in
        </p>
        <BfCountdown bf={bf} />
      </div>
    </div>
  );
}
