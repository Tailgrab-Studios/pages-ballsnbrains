// Checklist "Sound familiar?" interativo (ADV11 V2/V3): cada sinal marcado acende um segmento da barra
// de progresso; com todos marcados abre o pop-up de compra (uma vez por visita). O visual da caixa e dos
// títulos vem de cada versão (boxClass, textClass, titleClass).
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import pouch from '../../assets/adv11/pouch.webp';
import { Icon } from './icons';
import { Icon3D } from './icons3d';
import { CtaButton } from './ui';

const statusFor = (count, total) => {
  if (count === 0) return 'Tap the ones that apply to you.';
  if (count === 1) return '1 sign. Keep going.';
  if (count < total) return `${count} signs — you're reading the right article.`;
  return `All ${total}. It's not you — it's the bag.`;
};

const BuyPopup = ({ total, titleClass, onClose }) => {
  const titleId = useId();
  const ctaRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    ctaRef.current?.querySelector('a')?.focus();
    return () => {
      root.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  // Vai pro <body> por portal: as seções .cv-auto (content-visibility) prendem o `fixed` dentro delas.
  return createPortal(
    <div className="fixed inset-0 z-[70] overflow-y-auto bg-black/60" onClick={onClose}>
      <div className="flex min-h-full items-center justify-center p-4">
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className="relative w-full max-w-[26rem] rounded-2xl bg-white px-5 pt-9 pb-6 text-center font-sans text-gray-900 shadow-2xl sm:px-6"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute top-3 right-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 hover:text-gray-900"
          >
            <Icon name="plus" size={20} className="rotate-45" />
          </button>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-bb-gold-mid">All {total} signs</p>
          <h2 id={titleId} className={`mt-2 text-[1.625rem] leading-tight ${titleClass}`}>
            It&apos;s not you. It&apos;s the bag.
          </h2>
          <img src={pouch} alt="Balls N'Brains Mushroom Coffee For Men" width={546} height={681} className="mx-auto mt-4 h-40 w-auto" />
          <p className="mt-4 text-[0.9375rem] leading-relaxed text-gray-700">
            Swap the cup. Balls N&apos;Brains is <strong className="text-gray-900">44% off for life</strong> today, with free
            shipping, one-click cancel and a 365-day money-back guarantee.
          </p>
          {/* botão numa linha só: no celular sem o ícone e com menos respiro lateral */}
          <div ref={ctaRef} className="mt-5">
            <CtaButton className="whitespace-nowrap px-5 sm:px-8">
              <Icon3D name="percent" size={24} className="-my-1 max-sm:hidden" />
              Claim Your 44% Discount Now
            </CtaButton>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="mt-3 cursor-pointer text-sm text-gray-500 underline underline-offset-2 hover:text-gray-800"
          >
            Keep reading
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default function SignsChecklist({
  items,
  boxClass = 'mb-4 rounded-xl border border-gray-200 bg-gray-50 p-5',
  textClass = 'text-base text-gray-800',
  titleClass = 'font-black',
}) {
  const total = items.length;
  const [checked, setChecked] = useState(() => items.map(() => false));
  const [open, setOpen] = useState(false);
  const shown = useRef(false);
  const lastInput = useRef(null);
  const count = checked.filter(Boolean).length;

  // Pop-up uma vez só, um instante depois do último marcado (dá pra ver a barra cheia antes).
  useEffect(() => {
    if (count !== total || shown.current) return undefined;
    shown.current = true;
    const t = setTimeout(() => setOpen(true), 500);
    return () => clearTimeout(t);
  }, [count, total]);

  const close = useCallback(() => {
    setOpen(false);
    lastInput.current?.focus();
  }, []);

  const toggle = (i, input) => {
    lastInput.current = input;
    setChecked((c) => c.map((v, j) => (j === i ? !v : v)));
  };

  return (
    <>
      <div className={boxClass}>
        <ul className="space-y-1">
          {items.map((item, i) => (
            <li key={item}>
              <label
                className={`flex cursor-pointer items-start gap-3 rounded-lg px-2 py-1.5 transition-colors ${
                  checked[i] ? 'bg-[#f3e3c4]' : 'hover:bg-black/[0.04]'
                }`}
              >
                <input
                  type="checkbox"
                  className="peer sr-only"
                  checked={checked[i]}
                  onChange={(e) => toggle(i, e.currentTarget)}
                />
                <span
                  aria-hidden
                  className={`mt-[0.2rem] flex h-[1.125rem] w-[1.125rem] shrink-0 items-center justify-center rounded-[4px] border-2 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-bb-gold-mid peer-focus-visible:ring-offset-2 ${
                    checked[i] ? 'border-bb-gold-mid bg-bb-gold-mid text-white' : 'border-gray-800 bg-white'
                  }`}
                >
                  {checked[i] && <Icon name="check" size={12} strokeWidth={3.4} />}
                </span>
                <span className={textClass}>{item}</span>
              </label>
            </li>
          ))}
        </ul>

        {/* barra de progresso: um segmento por sinal */}
        <div className="mt-4 border-t border-black/10 px-2 pt-4 font-sans">
          <div className="flex items-baseline justify-between">
            <span className="text-xs font-bold uppercase tracking-[0.12em] text-gray-600">Your signs</span>
            <span className="text-sm font-bold text-gray-900">
              {count} of {total}
            </span>
          </div>
          <div
            role="progressbar"
            aria-label="Signs checked"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={count}
            className="mt-2 grid gap-1.5"
            style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}
          >
            {items.map((item, i) => (
              <span
                key={item}
                className={`h-2 rounded-full transition-colors duration-300 ${i < count ? 'bg-bb-gold-mid' : 'bg-black/10'}`}
              />
            ))}
          </div>
          <p className="mt-2 text-sm text-gray-600" aria-live="polite">
            {statusFor(count, total)}
          </p>
        </div>
      </div>

      {open && <BuyPopup total={total} titleClass={titleClass} onClose={close} />}
    </>
  );
}
