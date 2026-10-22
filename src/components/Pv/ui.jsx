// Layout Primal Viking (ref: primalviking.com/pages/cortisol), seção 2 da spec dos docs ADV12.
// Peças compartilhadas pela V1 (copy do ADV8) e V3 (copy nova). O texto vem sempre do data.js
// de cada versão; aqui só tem rótulo de UI.
import { Fragment, useEffect, useState } from 'react';
import footerLogo from '../../assets/adv11/footer-logo.svg';
import pouch from '../../assets/adv11/pouch.webp';
import { Icon, IconThumb } from '../Adv11/icons';
import { withCurrentParams } from '../../utils/withCurrentParams';
import { useInView } from '../Adv11/ui';
import { pad, useCountdown } from './countdown';
import { NegIcon } from './negIcons';

export const CHECKOUT_URL = 'https://lp.vitavaulthealth.com/preclick';
export const PRICE = { was: '$105', now: '$59' };
export const RATING = '4.9';

// HTML pré-renderizado sai com a URL crua; utm/fbclid entram depois do mount (sem divergir no hydrate).
export const useCheckoutHref = () => {
  const [href, setHref] = useState(CHECKOUT_URL);
  useEffect(() => setHref(withCurrentParams(CHECKOUT_URL)), []);
  return href;
};

// "**negrito**" → <strong>. Copy verbatim com as ênfases do doc.
export const rich = (text) =>
  text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') ? (
      <strong key={i} className="font-bold">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );

// Container: coluna útil de ~1120px como no original; blocos de texto corrido em ~1000px (2.5).
export const Wrap = ({ children, className = '' }) => (
  <div className={`mx-auto w-full max-w-[78rem] px-4 sm:px-6 ${className}`}>{children}</div>
);

export const Prose = ({ children, className = '' }) => (
  <div className={`mx-auto max-w-none ${className}`}>{children}</div>
);

export const P = ({ children, className = '' }) => (
  <p className={`mb-5 text-[1.125rem] leading-[1.45] desk:text-[1.25rem] desk:leading-[1.3] ${className}`}>
    {typeof children === 'string' ? rich(children) : children}
  </p>
);

export const Bullets = ({ items }) => (
  <ul className="mb-5 space-y-2.5">
    {items.map((item) => (
      <li key={item} className="flex gap-3 text-[1.125rem] leading-[1.45] desk:text-[1.25rem] desk:leading-[1.3]">
        <span className="mt-[0.6em] h-[0.4375rem] w-[0.4375rem] shrink-0 rounded-full bg-pv-orange" aria-hidden />
        <span>{rich(item)}</span>
      </li>
    ))}
  </ul>
);

// Parágrafo, lista ({ list: [...] }) ou nada.
export const Blocks = ({ items }) =>
  items.map((b, i) => (b.list ? <Bullets key={i} items={b.list} /> : <P key={i}>{b}</P>));

// 2.5 — H2 centralizado, branco, grande, capitalize. `mark` pinta um trecho com o marca-texto azul.
export const SectionTitle = ({ children, mark, id, className = '' }) => {
  const [before, after] = mark ? children.split(mark) : [children, null];
  return (
    <h2
      id={id}
      className={`mx-auto mt-11 mb-4 max-w-none text-center text-[1.75rem] leading-[1.28] capitalize text-balance desk:mt-14 desk:text-[2.8125rem] desk:leading-[1.3] ${className}`}
    >
      {before}
      {mark && (
        <>
          <mark className="rounded-[2px] bg-pv-marquee px-2 text-[#111] [box-decoration-break:clone]">{mark}</mark>
          {after}
        </>
      )}
    </h2>
  );
};

// Kicker em versalete pequena acima do parágrafo, com a parte importante em negrito.
export const Kicker = ({ children, className = '' }) => (
  <p
    className={`mb-4 text-center text-[0.875rem] uppercase tracking-[0.06em] text-[#b9b9b9] desk:text-[0.9375rem] [&_strong]:text-white ${className}`}
  >
    {rich(children)}
  </p>
);

// ── Imagens ────────────────────────────────────────────────────────────────
export const Img = ({ img, className = '', sizes = '(min-width: 900px) 480px, 92vw', eager = false }) => (
  <img
    src={img.src}
    srcSet={img.srcSet}
    sizes={sizes}
    alt={img.alt}
    width={img.w}
    height={img.h}
    loading={eager ? 'eager' : 'lazy'}
    decoding="async"
    className={className}
  />
);

// Print (exame, página do NAD): inteiro, sem corte nem moldura, na largura em que dá pra ler (até 46rem).
// O do NAD troca, no celular, pela captura da versão mobile da página.
export const Print = ({ img }) => {
  const width = Math.min(img.w, 736);
  return (
    <picture className="block">
      {img.mobile && <source media="(max-width: 767px)" srcSet={img.mobile.srcSet} sizes="92vw" width={img.mobile.w} height={img.mobile.h} />}
      <img
        src={img.src}
        srcSet={img.srcSet}
        sizes={`(min-width: 800px) ${width}px, 92vw`}
        alt={img.alt}
        width={img.w}
        height={img.h}
        loading="lazy"
        decoding="async"
        className="mx-auto my-6 block h-auto w-full rounded-[0.625rem]"
        style={{ maxWidth: width }}
      />
    </picture>
  );
};

// 2.5/2.7 — bloco alternado: texto de um lado, imagem quadrada do outro (inverte a cada bloco).
// Ao lado da imagem só o texto que cabe na altura dela (~700 caracteres); o resto segue em
// largura total embaixo. No mobile a imagem vai pra cima do texto (2.16).
const SIDE_CHARS = 700;
const splitForSide = (items) => {
  let used = 0;
  let cut = items.length;
  for (let i = 0; i < items.length; i++) {
    const len = items[i].list ? items[i].list.join(' ').length : items[i].length;
    if (i > 0 && used + len > SIDE_CHARS) {
      cut = i;
      break;
    }
    used += len;
  }
  return [items.slice(0, cut), items.slice(cut)];
};

// `print`: em vez da imagem ao lado, um print em largura total entre o título e o texto (pra ser lido).
export const AltBlock = ({ num, title, id, items, img, print, flip = false }) => {
  const heading = title && (
    <h2 id={id} className="mb-4 text-[1.5rem] leading-[1.25] capitalize text-balance desk:text-[1.875rem]">
      {num && <span className="text-pv-orange">{num}. </span>}
      {title}
    </h2>
  );
  if (!img) {
    return (
      <section className={`mx-auto max-w-none ${title ? 'mt-10 desk:mt-12' : 'mt-6'}`}>
        {heading}
        {print && <Print img={print} />}
        <Blocks items={items} />
      </section>
    );
  }
  const [side, rest] = splitForSide(items);
  return (
    <section className={title ? 'mt-10 desk:mt-12' : 'mt-6'}>
      {/* imagem em 40% da largura, texto em 60% */}
      <div className={`grid items-center gap-6 desk:gap-12 ${flip ? 'desk:grid-cols-[3fr_2fr]' : 'desk:grid-cols-[2fr_3fr]'}`}>
        <div className={flip ? 'desk:order-2' : ''}>
          {/* imagens paisagem (PV novas, 4:3) aparecem inteiras; o resto segue no corte quadrado */}
          <Img img={img} className={`${img.w > img.h ? 'aspect-[4/3]' : 'aspect-square'} w-full rounded-[0.625rem] object-cover`} />
        </div>
        <div className={flip ? 'desk:order-1' : ''}>
          {heading}
          <Blocks items={side} />
        </div>
      </div>
      {rest.length > 0 && (
        <div className="mt-6 desk:mt-8">
          <Blocks items={rest} />
        </div>
      )}
    </section>
  );
};

// ── 2.2 Barra fixa do topo ─────────────────────────────────────────────────
const TimeUnit = ({ value, unit }) => (
  <span className="flex min-w-[1.75rem] flex-col items-center desk:min-w-[1.875rem]">
    <b className="text-[1.0625rem] font-bold leading-[1.1] text-[#111] tabular-nums desk:text-[1.1875rem]">{value}</b>
    <small className="text-[0.5rem] font-medium tracking-[0.1em] text-[#777]">{unit}</small>
  </span>
);

export const TopBar = ({ line1, line2 }) => {
  const { hrs, min, sec } = useCountdown();
  return (
    <header className="sticky top-0 z-50 flex h-[4.25rem] items-center justify-center gap-3 bg-black px-3 desk:gap-4">
      <p className="text-center leading-[1.3]">
        <span className="block text-[0.8125rem] font-bold uppercase tracking-[0.12em] text-white desk:text-[1rem]">
          {line1}
        </span>
        <span className="block text-[0.8125rem] uppercase tracking-[0.06em] text-pv-hot desk:text-[1rem]">{line2}</span>
      </p>
      <span
        className="flex items-center gap-1 rounded-[5px] bg-white px-2.5 py-[5px] desk:px-3"
        role="timer"
        aria-label={`${line1} ${line2}: ${hrs} hours ${min} minutes ${sec} seconds left`}
      >
        <TimeUnit value={pad(hrs)} unit="HRS" />
        <span className="font-bold text-[#111]" aria-hidden>:</span>
        <TimeUnit value={pad(min)} unit="MIN" />
        <span className="font-bold text-[#111]" aria-hidden>:</span>
        <TimeUnit value={pad(sec)} unit="SEC" />
      </span>
    </header>
  );
};

// ── 2.3 Cabeçalho do artigo ────────────────────────────────────────────────
export const ArticleHeader = ({ eyebrow, h1, stamp, dek, author, pull }) => (
  <header id="top" className="pt-7 desk:pt-9">
    {eyebrow && (
      <p className="mb-3 text-center text-[0.75rem] font-medium uppercase tracking-[0.14em] text-[#9a9a9a] desk:text-[0.8125rem]">
        {eyebrow}
      </p>
    )}
    <h1 className="mx-auto mb-4 max-w-none text-center text-[1.875rem] leading-[1.25] capitalize text-balance desk:text-[2.8125rem] desk:leading-[1.3]">
      {h1}
    </h1>
    <div className="mx-auto max-w-none">
      <p className="mb-4 text-[1rem] text-pv-muted desk:text-[1.125rem]">{stamp}</p>
      {dek.map((d) => (
        <P key={d}>{d}</P>
      ))}
      <div className="mb-5 flex items-center gap-3">
        {author.photo ? (
          <img
            src={author.photo}
            alt={author.name.replace(/^By /, '')}
            width={44}
            height={44}
            className="h-11 w-11 shrink-0 rounded-full object-cover ring-2 ring-bb-gold ring-offset-2 ring-offset-pv-bg"
          />
        ) : (
          // TODO: avatar IA do autor (regra da casa) — sem foto no data.js, ficam as iniciais
          <span
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[0.875rem] font-black text-bb-dark ring-2 ring-bb-gold ring-offset-2 ring-offset-pv-bg"
            style={{ background: 'radial-gradient(143% 71% at 38% -10%, #FED9A5 0%, #D09439 100%)' }}
            aria-hidden
          >
            {author.initials}
          </span>
        )}
        <div className="leading-[1.3]">
          <p className="text-[1rem] font-bold">{author.name}</p>
          <p className="text-[0.875rem] text-pv-muted">{author.beat}</p>
        </div>
      </div>
      <blockquote className="mb-6 border-l-[3px] border-pv-orange pl-[1.125rem] text-[1.125rem] italic leading-[1.45] desk:text-[1.25rem] desk:leading-[1.3]">
        {pull}
      </blockquote>
    </div>
  </header>
);

// 2.4 — painel claro que ocupa a largura da coluna.
export const LightPanel = ({ children, className = '' }) => (
  <figure className={`my-6 rounded-2xl bg-pv-panel p-4 sm:p-5 text-[#1a1a1a] desk:p-8 ${className}`}>{children}</figure>
);

// ── 2.6 Faixa rolante de garantia (borda a borda) ──────────────────────────
export const Marquee = ({ text }) => (
  <div className="my-10 overflow-hidden bg-pv-marquee py-3.5 text-black [margin-inline:calc(50%-50vw)]" aria-label={text}>
    <div className="flex w-max animate-marquee" aria-hidden>
      {Array.from({ length: 12 }, (_, i) => (
        <span key={i} className="px-8 text-[0.9375rem] font-bold uppercase tracking-[0.2em] whitespace-nowrap">
          {text}
        </span>
      ))}
    </div>
  </div>
);

// ── 2.8 Bloco de CTA: linha pequena + botão laranja largo + "DEAL ENDING IN" ───
// Botão da V2 (.btn-cta dourado, borda animada, glow), largo como no Primal Viking.
export const CtaButton = ({ children, className = '' }) => {
  const href = useCheckoutHref();
  const [ref, anim] = useInView();
  return (
    <a
      ref={ref}
      data-anim={anim}
      href={href}
      className={`btn-cta inline-flex w-full max-w-[34rem] items-center justify-center gap-2.5 px-6 py-4 text-[1.125rem] font-bold leading-tight desk:py-[1.125rem] desk:text-[1.3125rem] ${className}`}
    >
      {children}
    </a>
  );
};

export const DealTimer = () => {
  const { hrs, min, sec } = useCountdown();
  return (
    <p className="mt-3 text-[1.125rem] font-bold desk:text-[1.25rem]">
      DEAL ENDING IN: <span className="text-pv-hot tabular-nums">{`${pad(hrs)}:${pad(min)}:${pad(sec)}`}</span>
    </p>
  );
};

export const CtaStack = ({ product, tag, label }) => (
  <aside className="my-10 text-center">
    <p className="mb-3 text-[1.125rem] desk:text-[1.25rem]">
      {product} <span className="font-bold text-pv-hot">{tag}</span>
    </p>
    <CtaButton>{label}</CtaButton>
    <DealTimer />
  </aside>
);

// ── 2.11 Tabela comparativa: nossa coluna em caixa marrom, pílula de multiplicador ───
export const CompareTable = ({ ours, theirs, rows }) => (
  <div className="my-8 grid grid-cols-[0.85fr_1.1fr_1fr] text-[0.875rem] leading-[1.35] desk:grid-cols-[0.8fr_1.2fr_1fr] desk:text-[1.0625rem]">
    <span />
    <span className="rounded-t-[0.625rem] border-x border-t border-pv-orange/60 bg-pv-brown px-3 pt-4 pb-3 text-center text-[0.75rem] font-bold uppercase tracking-[0.08em] desk:text-[0.875rem]">
      {ours}
    </span>
    <span className="self-end px-3 pb-3 text-center text-[0.75rem] font-bold uppercase tracking-[0.08em] text-[#9a9a9a] desk:text-[0.875rem]">
      {theirs}
    </span>
    {rows.map((r, i) => {
      const last = i === rows.length - 1;
      return (
        <Fragment key={r.label}>
          <span className="flex items-center border-t border-white/10 py-3 pr-2 font-bold uppercase tracking-[0.04em] text-[#cfcfcf] text-[0.75rem] desk:text-[0.8125rem]">
            {r.label}
          </span>
          <span
            className={`flex flex-col items-center justify-center gap-1.5 border-x border-t border-x-pv-orange/60 border-t-white/10 bg-pv-brown px-2.5 py-3 text-center desk:flex-row desk:gap-2.5 desk:px-4 ${
              last ? 'rounded-b-[0.625rem] border-b border-b-pv-orange/60' : ''
            }`}
          >
            {r.pill && (
              <span className="shrink-0 rounded-full bg-pv-orange px-2.5 py-0.5 text-[0.75rem] font-bold text-pv-btn desk:text-[0.875rem]">
                {r.pill}
              </span>
            )}
            <span className="font-medium">{rich(r.ours)}</span>
          </span>
          <span className="flex items-center justify-center border-t border-white/10 px-2.5 py-3 text-center text-[#a5a5a5] desk:px-4">
            {r.theirs}
          </span>
        </Fragment>
      );
    })}
  </div>
);

// Tabela 👍👎 (3 colunas de produto) pra dentro do painel claro.
export const ThumbsTable = ({ columns, rows }) => (
  <div className="overflow-x-auto">
    <table className="w-full border-collapse text-[0.8125rem] desk:text-[1.0625rem]">
      <thead>
        <tr>
          <th className="w-[34%]" />
          {columns.map((c, i) => (
            <th
              key={c}
              scope="col"
              className={`px-1.5 py-3 text-[0.6875rem] font-bold uppercase leading-tight tracking-[0.06em] desk:px-3 desk:text-[0.875rem] ${
                i === 0 ? 'rounded-t-lg bg-pv-orange text-pv-btn' : 'text-[#1a1a1a]'
              }`}
            >
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([label, ...cells]) => (
          <tr key={label} className="border-t border-[#e6d9cf]">
            <th scope="row" className="py-3 pr-2 text-left font-bold">
              {label}
            </th>
            {cells.map((ok, i) => (
              <td key={i} className={`py-3 text-center ${i === 0 ? 'bg-pv-orange/10' : ''}`}>
                <span className={`inline-flex ${ok ? 'text-[#2f9e44]' : 'text-[#d63a2f]'}`} role="img" aria-label={ok ? 'Yes' : 'No'}>
                  <IconThumb up={ok} size={20} />
                </span>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

// ── 2.12 Linha de ícones negativos ─────────────────────────────────────────
export const NegRow = ({ items }) => (
  <ul className="my-10 grid grid-cols-4 gap-x-2 gap-y-6 rounded-xl bg-pv-brown px-3 py-6 text-center desk:grid-cols-8 desk:gap-3 desk:px-5 desk:py-7">
    {items.map(([icon, label]) => (
      <li key={label} className="flex flex-col items-center gap-2.5 text-[#d9c9bf]">
        <NegIcon name={icon} />
        <span className="text-[0.625rem] font-bold uppercase leading-[1.4] tracking-[0.08em] desk:text-[0.6875rem]">
          NO
          <br />
          {label}
        </span>
      </li>
    ))}
  </ul>
);

// ── 2.9 Card de depoimento (sem foto de antes/depois) ──────────────────────
export const Stars = ({ className = '' }) => (
  <span className={`tracking-[0.2em] text-pv-orange ${className}`} role="img" aria-label="5 out of 5 stars">
    ★★★★★
  </span>
);

export const ReviewCard = ({ title, text, name, place }) => (
  <article className="rounded-2xl bg-pv-card p-5 desk:p-7">
    <Stars className="text-[1.375rem]" />
    <h3 className="mt-2.5 mb-3 text-[1.25rem] uppercase leading-[1.3] desk:text-[1.5rem]">“{title}”</h3>
    <p className="mb-4 text-[1.0625rem] leading-[1.5] text-[#e2e2e2] desk:text-[1.125rem]">{text}</p>
    <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[1rem] text-[#b9b9b9]">
      <span>
        <strong className="text-white">{name}</strong>
        {place && ` · ${place}`}
      </span>
      <span className="rounded-full border border-pv-orange px-3 py-0.5 text-[0.6875rem] font-bold uppercase tracking-[0.08em] text-pv-orange">
        Verified Buyer
      </span>
    </p>
  </article>
);

// 2.14 — foto real fechando a prova social, inteira em 4:3. Sem o label "ONE SCOOP. ONE COFFEE."
// por cima (PDF de correções).
export const Photo = ({ img }) => (
  <figure className="mx-auto my-8 max-w-[46rem] overflow-hidden rounded-[0.625rem]">
    <Img img={img} sizes="(min-width: 800px) 736px, 92vw" className="aspect-[4/3] w-full object-cover" />
  </figure>
);

// ── Oferta ─────────────────────────────────────────────────────────────────
export const OfferBox = ({ tag, title, sub, save, perksTitle, perks, cta, note, children }) => (
  <section id="offer" className="mx-auto my-10 max-w-[46rem] rounded-2xl border border-bb-gold/30 bg-black px-5 py-8 text-center desk:px-10 desk:py-11">
    {tag && <p className="mb-4 text-[0.875rem] font-bold uppercase tracking-[0.18em] text-pv-orange desk:text-[0.9375rem]">{tag}</p>}
    <img src={pouch} alt="Balls N'Brains Mushroom Coffee For Men" width={546} height={681} loading="lazy" className="mx-auto mb-4 h-auto w-[10rem] desk:w-[11.25rem]" />
    <h2 className="mb-2 text-[1.5rem] leading-[1.25] text-balance desk:text-[1.875rem]">{title}</h2>
    {sub && <p className="mb-6 text-[1.0625rem] text-[#aaa] desk:text-[1.125rem]">{sub}</p>}
    <p className="flex items-baseline justify-center gap-3.5">
      <s className="text-[1.375rem] text-[#666]">{PRICE.was}</s>
      <span className="text-[3rem] font-bold leading-none text-pv-orange desk:text-[3.875rem]">{PRICE.now}</span>
    </p>
    {save && <p className="mt-3 text-[1rem] font-bold text-[#2ecc71] desk:text-[1.0625rem]">{rich(save)}</p>}
    {perks && (
      <div className="mx-auto my-6 max-w-[28rem] text-left">
        {perksTitle && <p className="mb-3 text-[1.0625rem] font-bold">{perksTitle}</p>}
        <ul className="space-y-3">
          {perks.map((p) => {
            const [icon, text] = Array.isArray(p) ? p : ['check', p];
            return (
              <li key={text} className="flex gap-3 text-[1.0625rem] leading-[1.45] text-[#ddd]">
                <Icon name={icon} size={20} className={`mt-0.5 shrink-0 ${icon === 'check' ? 'text-[#2ecc71]' : 'text-pv-orange'}`} />
                <span>{rich(text)}</span>
              </li>
            );
          })}
        </ul>
      </div>
    )}
    {children}
    <CtaButton className="mt-2">{cta}</CtaButton>
    {note && <p className="mt-3 text-[0.9375rem] text-[#8a8a8a]">{note}</p>}
  </section>
);

// ── 2.15 Rodapé (sem captura de e-mail) ────────────────────────────────────
export const Footer = ({ children }) => (
  <footer className="mt-14 bg-black px-4 pt-11 pb-28 text-center text-[0.875rem] text-[#8a8a8a] desk:pb-11">
    <img src={footerLogo} alt="Balls N'Brains" loading="lazy" className="mx-auto mb-4 h-9 w-auto" />
    <div className="mx-auto max-w-[51rem] space-y-3.5 leading-[1.6]">{children}</div>
  </footer>
);

// ── 2.16 Barra fixa no rodapé do mobile (o Primal Viking não tem; o doc sugere) ───
// Visível desde a primeira tela, como no ADV11.
export const MobileBar = ({ label }) => {
  const href = useCheckoutHref();
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 flex items-center justify-between gap-3 border-t border-[#262626] bg-black px-4 py-2.5 desk:hidden"
      style={{ paddingBottom: 'max(0.625rem, env(safe-area-inset-bottom))' }}
    >
      <p className="flex items-center gap-2 text-[0.9375rem] text-[#cfcfcf]">
        <span className="text-pv-orange">★</span> {RATING}
        <span aria-hidden>·</span>
        <strong className="text-[1.125rem] text-white">{PRICE.now}</strong>
      </p>
      <a href={href} data-anim="on" className="btn-cta btn-cta-sm whitespace-nowrap">
        {label}
      </a>
    </div>
  );
};

// Casca da página: fundo escuro, sem scroll lateral (faixa rolante é borda a borda).
export const Page = ({ topbar, children, footer, mobileBar }) => (
  <div className="pv min-h-screen overflow-x-clip">
    {topbar}
    <Wrap>
      <main>{children}</main>
    </Wrap>
    {footer}
    {mobileBar}
  </div>
);
