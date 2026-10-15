// ADV13 V1 — clone de layout de primalviking.com/pages/natural-t-booster-40 com a copy da B&B.
// Port do HTML do pacote DEV (ref/ADV13/ADV13 l HTML l DEV l 28.09.26/ADV13-V1.html): mesmo markup e CSS
// (adv13.css, escopado em .a13). Onde o HTML tinha marcador de foto de cliente, entra o que o doc pede:
// fotos do pouch no mosaico e na linha do tempo (mos1/mos4/mos5) e a imagem larga ao nascer do sol.
import { useEffect, useRef } from 'react';
import { pad, useCountdown } from '../Pv/countdown';
import { useCheckoutHref } from '../Pv/ui';
import './adv13.css';
import { stripIcons } from './stripIcons';
import {
  chart,
  cta,
  fail,
  footer,
  hero,
  images,
  intro,
  marquee,
  mech1,
  mech2,
  mech3,
  mosaic,
  news,
  offer,
  press,
  quoteTitle,
  strip,
  table,
  timeline,
  topbar,
  why,
} from './data';

const Img = ({ img, className, sizes, eager = false }) => (
  <img
    src={img.src}
    srcSet={img.srcSet}
    sizes={sizes}
    width={img.w}
    height={img.h}
    alt={img.alt}
    className={className}
    loading={eager ? 'eager' : 'lazy'}
    fetchPriority={eager ? 'high' : undefined}
    decoding="async"
  />
);

const useClock = () => {
  const { hrs, min, sec } = useCountdown();
  return { hrs: pad(hrs), min: pad(min), sec: pad(sec), text: `${pad(hrs)}:${pad(min)}:${pad(sec)}` };
};

const Deal = ({ className = 'cta-timer' }) => {
  const { text } = useClock();
  return (
    <p className={className}>
      DEAL ENDING IN: <span className="red">{text}</span>
    </p>
  );
};

const TopBar = () => {
  const { hrs, min, sec } = useClock();
  return (
    <div className="topbar">
      <span className="topbar-txt">
        <span>{topbar.line1}</span>
        <span>{topbar.line2}</span>
      </span>
      <span className="cd-wrap">
        <span className="cd-unit">
          <b>{hrs}</b>
          <small>HRS</small>
        </span>
        <span className="cd-sep">:</span>
        <span className="cd-unit">
          <b>{min}</b>
          <small>MIN</small>
        </span>
        <span className="cd-sep">:</span>
        <span className="cd-unit">
          <b>{sec}</b>
          <small>SEC</small>
        </span>
      </span>
    </div>
  );
};

const CtaStack = () => {
  const href = useCheckoutHref();
  return (
    <div className="cta-stack">
      <p className="cta-kicker">
        {cta.product} <span className="red">{cta.tag}</span>
      </p>
      <a className="cta-btn" href={href}>
        {cta.label}
      </a>
      <Deal />
    </div>
  );
};

const Hero = () => {
  const href = useCheckoutHref();
  return (
    <section className="hero">
      <div className="hero-in">
        <div>
          <div className="hero-stars">
            <b>★★★★★</b> {hero.stars}
          </div>
          <h1>{hero.h1}</h1>
          <p className="hero-sub">{hero.sub}</p>
          <div className="cta-stack hero-cta">
            <a className="cta-btn" href={href}>
              {hero.cta}
            </a>
            <Deal />
          </div>
        </div>
      </div>
      {/* Fundo do hero inteiro no desktop; no mobile, recorte 4:5 no pouch abaixo do botão (adv13.css). */}
      <picture className="hero-bg">
        <source media="(max-width: 900px)" srcSet={images.heroMobile.srcSet} sizes="100vw" width={images.heroMobile.w} height={images.heroMobile.h} />
        <img
          src={images.hero.src}
          srcSet={images.hero.srcSet}
          sizes="100vw"
          width={images.hero.w}
          height={images.hero.h}
          alt={images.hero.alt}
          fetchPriority="high"
          decoding="async"
        />
      </picture>
      <div className="press">
        {press.map(([logo, q]) => (
          <div key={logo}>
            <div className="press-logo">{logo}</div>
            <p className="press-q">{q}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

const Chart = () => (
  <div className="chart">
    <div className="chart-t">
      <span className="b">{chart.ours}</span> <span className="v">vs</span> {chart.theirs}
    </div>
    <div className="chart-leg">
      <span>
        <i className="lb" />
        {chart.ours}
      </span>
      <span>
        <i className="lc" />
        {chart.theirs}
      </span>
    </div>
    <div className="chart-grid">
      {chart.cells.map(([title, bars]) => (
        <div className="chart-cell" key={title}>
          <h5>{title}</h5>
          <div className="bars">
            {bars.map(([x, ours, theirs, label]) => (
              <div className="bar" key={label}>
                <div className="x">{x}</div>
                <div className="col">
                  <i style={{ height: ours }} />
                  <i className="s" style={{ height: theirs }} />
                </div>
                <div className="l">{label}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
);

const Bubble = ({ q }) => (
  <div className="tl-bub">
    <div className="bubble">
      <div className="bubble-av">{q.initials}</div>
      <div className="bubble-card">
        <b>{q.name}</b>
        {q.text}
      </div>
    </div>
    <Img img={q.img} className="bubble-img" sizes="196px" />
  </div>
);

// Animação da linha do tempo no scroll. A linha (segmentos de bolinha a bolinha, no CSS) preenche em
// dourado conforme o ponto a 55% da tela passa por ela (--p), a bolinha acende quando é alcançada
// (data-on) e cada etapa sobe ao entrar na tela (data-seen). Sem JS ou com "reduzir movimento",
// fica tudo aceso como no HTML.
const useTimelineScroll = (ref) => {
  useEffect(() => {
    const tl = ref.current;
    if (!tl || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const rows = [...tl.querySelectorAll('.tl-row')];
    const dots = rows.map((row) => row.querySelector('.tl-dot'));
    let frame = 0;
    const update = () => {
      frame = 0;
      const anchor = window.innerHeight * 0.55;
      const reveal = window.innerHeight * 0.88;
      const ys = dots.map((dot) => {
        const r = dot.getBoundingClientRect();
        return r.top + r.height / 2;
      });
      rows.forEach((row, i) => {
        row.toggleAttribute('data-on', ys[i] <= anchor);
        if (row.getBoundingClientRect().top <= reveal) row.setAttribute('data-seen', '');
        if (i < rows.length - 1) {
          const p = Math.min(1, Math.max(0, (anchor - ys[i]) / (ys[i + 1] - ys[i])));
          row.style.setProperty('--p', p.toFixed(3));
        }
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    tl.setAttribute('data-anim', '');
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      tl.removeAttribute('data-anim');
    };
  }, [ref]);
};

const Timeline = () => {
  const ref = useRef(null);
  useTimelineScroll(ref);
  return (
    <div className="tl" ref={ref}>
      {timeline.stages.map((s, i) => {
        const items = (
          <div className="tl-items">
            <div className="tl-stage">{s.stage}</div>
            {s.items.map(([h, p]) => (
              <div className="tl-item" key={h}>
                <h4>{h}</h4>
                <p>{p}</p>
              </div>
            ))}
          </div>
        );
        // Igual ao HTML: depoimento alterna de lado (esquerda, direita, esquerda).
        return (
          <div className="tl-row" key={s.stage}>
            <span className="tl-dot" />
            {i % 2 === 0 ? (
              <>
                <Bubble q={s.quote} />
                {items}
              </>
            ) : (
              <>
                {items}
                <Bubble q={s.quote} />
              </>
            )}
          </div>
        );
      })}
    </div>
  );
};

const Table = () => (
  <div className="tbl">
    <div className="tbl-head">
      {table.head.map((h) => (
        <div key={h}>{h}</div>
      ))}
    </div>
    {table.rows.map(([ico, name, how, result]) => (
      <div className="tbl-row" key={name}>
        <div className="tbl-name">
          <span className="tbl-ico">{ico}</span>
          {name}
        </div>
        <div>{how}</div>
        <div>{result}</div>
      </div>
    ))}
    <div className="tbl-hi">
      <div className="tbl-name">
        <Img img={{ ...images.pouch, alt: '' }} sizes="80px" />
        {table.hi[0]}
      </div>
      <div>{table.hi[1]}</div>
      <div>{table.hi[2]}</div>
    </div>
  </div>
);

const Offer = () => {
  const href = useCheckoutHref();
  return (
    <div className="offer">
      <div className="offer-media">
        <div className="offer-banner">
          <u>{offer.banner.reviews}</u> men · <u>{offer.banner.rating}</u> average rating
          <small>{offer.banner.small}</small>
        </div>
        {/* só o pouch, centralizado; os selos ficam à esquerda sem encostar nele */}
        <div className="offer-stage">
          <img
            className="offer-pouch"
            src={images.offerPouch.src}
            width={images.offerPouch.w}
            height={images.offerPouch.h}
            alt={images.offerPouch.alt}
            loading="lazy"
            decoding="async"
          />
          <div className="offer-badges">
            {offer.badges.map((b) => (
              <span key={b}>{b}</span>
            ))}
          </div>
        </div>
        <div className="offer-review">
          <span className="rev-av">{offer.review.initials}</span>
          <div>
            <b>{offer.review.name}</b>
            {offer.review.text}
          </div>
        </div>
      </div>
      <div className="offer-right">
        <span className="pill">{offer.pill}</span>
        <p className="offer-h">
          {offer.h[0]}
          <br />
          {offer.h[1]}
        </p>
        <p className="offer-sub">{offer.sub}</p>
        <a className="offer-cta" href={href}>
          {offer.cta}
        </a>
        <Deal className="offer-line" />
        <p className="offer-line">
          PRICE: {offer.price.now} <s>{offer.price.was}</s>
        </p>
        <p className="offer-note">{offer.note}</p>
        <p className="offer-g">{offer.guarantee}</p>
      </div>
    </div>
  );
};

const Footer = () => (
  <footer>
    <div className="foot">
      <div>
        <h5>{footer.h}</h5>
        {footer.p.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      <div>
        <h6>Menu</h6>
        {footer.menu.map((m) => (
          <a href="#" key={m}>
            {m}
          </a>
        ))}
      </div>
      <div>
        <h6>Contact</h6>
        <p>
          Customer Support
          <br />
          {footer.support}
        </p>
        <p>
          {footer.copyright[0]}
          <br />
          {footer.copyright[1]}
        </p>
      </div>
      <div>
        <h6>Follow Us</h6>
        <div className="social">
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
    <div className="foot-bar">
      <div className="pay">
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} />
        ))}
      </div>
      <div className="disc">{footer.disclaimer}</div>
      <p className="fda">{footer.fda}</p>
    </div>
  </footer>
);

export default function Adv13V1() {
  return (
    <div className="a13">
      <TopBar />
      <Hero />
      <div className="strip">
        {strip.map((s, i) => {
          const Icon = stripIcons[i];
          return (
            <div key={s}>
              <Icon />
              {s}
            </div>
          );
        })}
      </div>

      <section className="section">
        <div className="wrap">
          <h2 className="sec">{intro.h2}</h2>
          <p className="caps">{intro.caps}</p>
          <p className="lead">{intro.lead}</p>
          <div className="mech">
            <h3>{mech1.h}</h3>
            <div className="mech-media">
              <Img img={images.mech1} sizes="(max-width: 900px) 92vw, 496px" />
            </div>
            <div className="mech-body">
              {mech1.p.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
          <div className="mech rev">
            <h3>{mech2.h}</h3>
            <div className="mech-media">
              <Chart />
            </div>
            <div className="mech-body">
              {mech2.p.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
          <div className="mech">
            <h3>{mech3.h}</h3>
            <div className="mech-media">
              <Img img={images.mech3} sizes="(max-width: 900px) 92vw, 496px" />
            </div>
            <div className="mech-body">
              <p>{mech3.p}</p>
              <ul className="chain">
                {mech3.chain.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <p>{mech3.close}</p>
            </div>
          </div>
          <CtaStack />
        </div>
      </section>

      <div className="marquee" aria-label={marquee}>
        <div className="marquee-track" aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i}>{marquee}</span>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="wrap">
          <h2 className="sec">{timeline.h2}</h2>
          <p className="caps">{timeline.caps}</p>
          <Timeline />
          <CtaStack />
          <h2 className="sec" style={{ marginTop: 70 }}>
            {quoteTitle.h2}
          </h2>
          <p className="caps" style={{ fontWeight: 400 }}>
            {quoteTitle.caps}
          </p>
        </div>
        <div className="mosaic">
          {mosaic.map((m, i) => (
            <Img key={i} img={m} sizes="(max-width: 900px) 20vw, 7.2vw" />
          ))}
        </div>
        <div className="wrap">
          <CtaStack />
          <h2 className="sec" style={{ marginTop: 70 }}>
            {why.h2}
          </h2>
          <p className="caps">{why.caps}</p>
          <div className="why">
            <div className="prose">
              {why.p.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <Img img={images.wide} className="wide-img" sizes="(max-width: 900px) 92vw, 1206px" />
          </div>
          <h2 className="sec">{fail.h2}</h2>
          <div className="prose" style={{ marginTop: 40 }}>
            {fail.p1.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <ol>
              {fail.ol.map((li) => (
                <li key={li}>{li}</li>
              ))}
            </ol>
            {fail.p2.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <Table />
          <CtaStack />
          <p className="last">
            {offer.last[0]}
            <br />
            {offer.last[1]}
          </p>
          <Offer />
        </div>
      </section>

      <section className="news">
        <h2>{news.h}</h2>
        <p>{news.p}</p>
        <form onSubmit={(e) => e.preventDefault()}>
          <input type="email" placeholder="Enter your email here" aria-label="Email" />
          <button type="submit">Subscribe</button>
        </form>
      </section>

      <Footer />
    </div>
  );
}
