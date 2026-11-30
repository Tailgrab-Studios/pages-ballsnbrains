import kit1 from '@assets/products/1kit.webp';
import kit2 from '@assets/products/2kits.webp';
import kit3 from '@assets/products/3kits.webp';
import checkGold from '@assets/icons/check-gold.svg';
import { PRODUCT_BENEFITS, BLACK_FRIDAY } from '@/data/constants';
import useBlackFriday from '@/utils/useBlackFriday';

const KIT_IMAGES = [kit1, kit2, kit3];

export default function ProductGallery({ qty = 0, mode = 'sub' }) {
  const bf = useBlackFriday();
  const bfPlan = bf.active && mode === 'sub' ? BLACK_FRIDAY.plans[qty] : null;

  return (
    <div className="flex flex-col gap-4">
      <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-black border border-bb-separator">
        {bfPlan && (
          <div className="absolute top-4 left-4 z-10 flex flex-col items-start gap-1.5">
            <span
              className="text-bb-text-dark text-[0.6875rem] font-black uppercase tracking-[0.2em] px-2.5 py-1 rounded-sm"
              style={{ background: 'linear-gradient(90deg, #FED9A5 0%, #D09439 100%)' }}
            >
              Black Friday
            </span>
            <span className="bg-black/80 border border-bb-gold-mid text-white text-[0.8125rem] font-extrabold px-2.5 py-1 rounded-sm">
              {bfPlan.save}
            </span>
            {bfPlan.free && (
              <span className="bg-[#008236] text-white text-[0.8125rem] font-extrabold px-2.5 py-1 rounded-sm">
                {bfPlan.free.replace('+', '+ ')} {bfPlan.free === '+1 FREE' ? 'POUCH' : 'POUCHES'}
              </span>
            )}
          </div>
        )}
        <img
          src={KIT_IMAGES[qty]}
          alt="Balls & Brains Testosterone Coffee"
          width={400}
          height={400}
          fetchpriority="high"
          decoding="async"
          className="w-full h-full object-contain"
        />
      </div>

      <ul className="rounded-2xl border border-bb-separator bg-[#14100c] p-5 space-y-3">
        {PRODUCT_BENEFITS.map(b => (
          <li key={b} className="flex items-center gap-3">
            <img
              src={checkGold}
              alt=""
              aria-hidden="true"
              className="shrink-0 w-5 h-5"
            />
            <span className="text-white/90 text-[0.875rem]">{b}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
