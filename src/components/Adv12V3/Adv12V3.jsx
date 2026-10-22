// ADV12 V3 — copy nova × layout Primal Viking (clone da fórmula inteira).
// Doc: "ADV12 l V3 l copy NOVA x layout PRIMAL VIKING l 23.09.26". Mesmo layout da V1 (src/components/Pv),
// com os blocos que a copy nova pede: infográfico herói, seção de mecanismo numerada com marca-texto,
// autoridade (NAD) com o print real da página do NAD, tabela de multiplicadores, semana a semana, FAQ, P.S. e comentários.
import { Icon } from '../Adv11/icons';
import {
  AltBlock,
  ArticleHeader,
  Blocks,
  CompareTable,
  CtaButton,
  CtaStack,
  Footer,
  Img,
  Kicker,
  LightPanel,
  Marquee,
  MobileBar,
  NegRow,
  OfferBox,
  P,
  Page,
  Photo,
  Prose,
  RATING,
  ReviewCard,
  SectionTitle,
  Stars,
  TopBar,
  rich,
} from '../Pv/ui';
import {
  body,
  closing,
  comments,
  compare,
  cta,
  faq,
  footer,
  header,
  hero,
  marquee,
  negatives,
  offer,
  social,
  topbar,
  weeks,
} from './data';

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// 2.4 — painel claro: curva de cortisol "Spiked" × "Steady" + coluna "Conclusion:".
// TODO: trocar pela arte final (com os dois corpos masculinos) quando chegar — o pacote avisa que falta.
const HeroInfographic = () => (
  <LightPanel className="grid items-center gap-6 desk:grid-cols-[1.55fr_1fr] desk:gap-8">
    <div>
      <svg viewBox="0 0 560 290" className="h-auto w-full" role="img" aria-label={`${hero.axis}: ${hero.legend[0]} (${hero.spiked}) vs ${hero.legend[1]} (${hero.steady})`}>
        <text x="16" y="140" transform="rotate(-90 16 140)" textAnchor="middle" className="fill-[#111] text-[15px] font-bold">
          {hero.axis}
        </text>
        <path d="M40 18 V262 H548" fill="none" stroke="#111" strokeWidth="2" />
        <path
          d="M40 222 C60 208 72 96 96 84 S132 108 152 102 S186 70 206 72 S242 104 262 98 S300 60 322 64 S358 100 380 94 S416 66 438 70 S472 98 492 92 S528 76 546 80"
          fill="none"
          stroke="#c08a3c"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M40 238 C80 230 112 222 152 224 S232 214 282 219 S372 212 422 217 S504 221 546 216"
          fill="none"
          stroke="#111"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <text x="214" y="50" className="fill-[#c08a3c] text-[22px] font-bold">
          {hero.spiked}
        </text>
        <text x="420" y="250" className="fill-[#111] text-[20px] font-bold">
          {hero.steady}
        </text>
      </svg>
      <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[0.8125rem] text-[#555]">
        <span className="flex items-center gap-2">
          <span className="h-[3px] w-4 bg-pv-orange" aria-hidden /> {hero.legend[0]}
        </span>
        <span className="flex items-center gap-2">
          <span className="h-[3px] w-4 bg-[#111]" aria-hidden /> {hero.legend[1]}
        </span>
      </p>
    </div>
    <figcaption className="text-[1.125rem] leading-[1.5] desk:text-[1.25rem]">
      <strong className="mb-2 block text-[1.375rem] font-bold text-pv-orange desk:text-[1.5rem]">Conclusion:</strong>
      {hero.conclusion}
    </figcaption>
  </LightPanel>
);

// H2 centralizado + kicker + texto; com imagem, o texto vai pro bloco alternado.
const Section = ({ b, flip }) => (
  <section>
    <SectionTitle id={slug(b.title)}>{b.title}</SectionTitle>
    {b.kicker && <Kicker>{b.kicker}</Kicker>}
    {b.img ? (
      <AltBlock items={b.items} img={b.img} flip={flip} />
    ) : (
      <Prose className="mt-6">
        <Blocks items={b.items} />
      </Prose>
    )}
  </section>
);

// 2.10 — autoridade: H2 + print real da página do NAD (inteiro e em cor, pra ser lido como print)
// + parágrafos curtos.
const Authority = ({ b }) => (
  <section>
    <SectionTitle id={slug(b.title)}>{b.title}</SectionTitle>
    <Img
      img={b.img}
      sizes="(min-width: 800px) 736px, 92vw"
      className="mx-auto my-6 block h-auto w-full max-w-[46rem] rounded-[0.625rem] border border-[#2a2a2a]"
    />
    <Prose>
      <Blocks items={b.items} />
    </Prose>
  </section>
);

const Weeks = () => (
  <section>
    <SectionTitle id={slug(weeks.title)}>{weeks.title}</SectionTitle>
    <Prose className="mt-8">
      <ol className="space-y-4">
        {weeks.steps.map((s) => (
          <li key={s.day} className="rounded-[0.625rem] border-l-[3px] border-pv-orange bg-pv-card px-5 py-5 desk:px-7">
            <P className="!mb-0">
              <strong className="mr-1 font-bold text-pv-orange">{s.day}</strong> {s.text}
            </P>
          </li>
        ))}
      </ol>
      <P className="mt-6 text-center font-bold">{weeks.outro}</P>
    </Prose>
  </section>
);

const Social = () => (
  <section id="reviews">
    <SectionTitle>{social.title}</SectionTitle>
    <Kicker>{social.kicker}</Kicker>
    <div className="mt-8 grid gap-4 desk:grid-cols-2 desk:gap-5">
      {social.reviews.map((r) => (
        <ReviewCard key={r.name} {...r} />
      ))}
    </div>
    <p className="mt-5 rounded-[0.625rem] bg-pv-card p-6 text-[1.0625rem] leading-[1.55] text-[#e8ded8] desk:p-[2.1875rem] desk:text-[1.125rem] [&_strong]:text-white">
      {rich(social.caseStudy)}
    </p>
    <Photo img={social.photo} />
  </section>
);

const Offer = () => (
  <OfferBox
    title={offer.title}
    sub={offer.sub}
    save={offer.save}
    perksTitle={offer.perksTitle}
    perks={offer.perks}
    cta={
      <>
        {offer.cta} <Icon name="arrow" size={26} className="shrink-0" />
      </>
    }
    note={offer.note}
  >
    <ul className="mx-auto mb-6 flex max-w-[36rem] flex-wrap justify-center gap-x-6 gap-y-2 border-y border-[#222] py-4 text-[0.875rem] font-bold uppercase tracking-[0.04em] text-[#ccc]">
      {offer.badges.map(([icon, label]) => (
        <li key={label} className="flex items-center gap-2">
          <Icon name={icon} size={17} className="text-pv-orange" /> {label}
        </li>
      ))}
    </ul>
  </OfferBox>
);

// FAQ em <details>: abre sem JS e o texto já sai no HTML pré-renderizado.
const Faq = () => (
  <section id="faq">
    <SectionTitle>{faq.title}</SectionTitle>
    <Prose className="mt-6">
      {faq.items.map((f) => (
        <details key={f.q} className="group border-b border-[#242424] py-5">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-[1.125rem] font-bold leading-[1.4] desk:text-[1.25rem] [&::-webkit-details-marker]:hidden">
            {f.q}
            <Icon name="plus" size={22} className="mt-0.5 shrink-0 text-pv-orange transition-transform group-open:rotate-45" />
          </summary>
          <p className="mt-3 text-[1.0625rem] leading-[1.55] text-[#b4b4b4] desk:text-[1.125rem]">{f.a}</p>
        </details>
      ))}
      <div className="mt-10 text-center">
        <CtaButton>
          {faq.cta} <Icon name="arrow" size={26} className="shrink-0" />
        </CtaButton>
      </div>
      <p className="mt-6 mb-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[0.9375rem] text-[#9a9a9a]">
        <span className="flex items-center gap-1.5">
          <Stars /> <strong className="text-white">{RATING}</strong>
        </span>
        <span>2,847 Reviews</span>
        {faq.stats.map(([icon, label]) => (
          <span key={label} className="flex items-center gap-1.5">
            <Icon name={icon} size={16} className="text-pv-orange" /> {label}
          </span>
        ))}
      </p>
    </Prose>
  </section>
);

const Closing = () => (
  <section>
    <SectionTitle id={slug(closing.title)}>{closing.title}</SectionTitle>
    <Prose className="mt-6">
      <Blocks items={closing.items} />
      <div className="my-10 text-center">
        <CtaButton>
          {closing.cta} <Icon name="arrow" size={26} className="shrink-0" />
        </CtaButton>
      </div>
      {closing.ps.map((ps) => (
        <P key={ps} className="text-[#bbb] [&_strong]:text-white">
          {ps}
        </P>
      ))}
    </Prose>
  </section>
);

const Comment = ({ c, reply = false }) => (
  <div className={`flex gap-3.5 border-b border-[#1f1f1f] py-5 ${reply ? 'pl-12 desk:pl-14' : ''}`}>
    <img src={c.avatar} alt="" width={40} height={40} loading="lazy" className="h-10 w-10 shrink-0 rounded-full object-cover" />
    <div>
      <p className="text-[1rem] font-bold">{c.name}</p>
      <p className="mt-1 mb-2 text-[1.0625rem] leading-[1.5] text-[#c4c4c4]">{c.text}</p>
      <p className="flex gap-4 text-[0.875rem] text-[#666]">
        <span className="font-bold text-[#5b8fd6]">Like</span>
        <span>Reply</span>
        <span>{c.time}</span>
      </p>
    </div>
  </div>
);

const Comments = () => (
  <section id="comments">
    <Prose className="mt-14">
      <h2 className="border-b border-[#242424] pb-3 text-[1.125rem] text-[#8f8f8f]">Comments</h2>
      {comments.map((c) => (
        <div key={c.name}>
          <Comment c={c} />
          {c.replies?.map((r) => (
            <Comment key={r.name} c={r} reply />
          ))}
        </div>
      ))}
    </Prose>
  </section>
);

const ctaLabel = (
  <>
    {cta.label} <Icon name="arrow" size={26} className="shrink-0" />
  </>
);

const Body = () => {
  let imageCount = 0;
  const nextFlip = () => imageCount++ % 2 === 1;
  return body.map((b, i) => {
    switch (b.t) {
      case 'section':
        return <Section key={i} b={b} flip={b.img ? nextFlip() : false} />;
      case 'marquee':
        return <Marquee key={i} text={marquee} />;
      case 'mechTitle':
        return (
          <SectionTitle key={i} id="how-it-works" mark={b.mark}>
            {b.title}
          </SectionTitle>
        );
      case 'mech':
        return <AltBlock key={i} num={b.num} id={`mechanism-${b.num}`} title={b.title} items={b.items} img={b.img} flip={nextFlip()} />;
      case 'cta':
        return <CtaStack key={i} product={cta.product} tag={cta.tag} label={ctaLabel} />;
      case 'negatives':
        return <NegRow key={i} items={negatives} />;
      case 'authority':
        return <Authority key={i} b={b} />;
      case 'compare':
        return (
          <section key={i}>
            <SectionTitle id={slug(b.title)}>{b.title}</SectionTitle>
            <CompareTable {...compare} />
          </section>
        );
      case 'weeks':
        return <Weeks key={i} />;
      case 'social':
        return <Social key={i} />;
      case 'offer':
        return <Offer key={i} />;
      case 'faq':
        return <Faq key={i} />;
      case 'closing':
        return <Closing key={i} />;
      default:
        return null;
    }
  });
};

export default function Adv12V3() {
  return (
    <Page
      topbar={<TopBar {...topbar} />}
      footer={
        <Footer>
          <p>
            <strong className="text-white">BALLS N'BRAINS</strong> · {footer.tagline}
          </p>
          <p>
            {footer.links.join(' | ')} · {footer.company}
          </p>
          <p className="text-[0.8125rem] italic text-[#6a6a6a]">{footer.legal}</p>
        </Footer>
      }
      mobileBar={<MobileBar label="Try It Now" />}
    >
      <article>
        <ArticleHeader {...header} />
        <HeroInfographic />
        <Body />
      </article>
      <Comments />
    </Page>
  );
}
