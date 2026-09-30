// ADV12 V1 — copy do ADV8 × layout Primal Viking (ref: primalviking.com/pages/cortisol).
// Doc: "ADV12 l V1 l copy ADV8 x layout PRIMAL VIKING l 23.09.26". Ordem segue o mapa de encaixe:
// barra + contador, H1, carimbo, dek, autor, pull quote, tabela 👍👎 no painel claro, 10 blocos
// alternados, faixa rolante após #06, CTAs após #03/#05/#08/#10, ícones negativos, tabela
// comparativa, depoimentos, prova social, oferta, rodapé do ADV8 e barra fixa no mobile.
import {
  AltBlock,
  ArticleHeader,
  CompareTable,
  CtaStack,
  Footer,
  LabeledImage,
  LightPanel,
  Marquee,
  MobileBar,
  NegRow,
  OfferBox,
  Page,
  RATING,
  ReviewCard,
  SectionTitle,
  Stars,
  ThumbsTable,
  TopBar,
} from '../Pv/ui';
import { compare, cta, footer, header, marquee, negatives, offer, reasons, social, thumbs, topbar } from './data';

const extras = {
  cta: () => <CtaStack {...cta} />,
  marquee: () => <Marquee text={marquee} />,
  negatives: () => <NegRow items={negatives} />,
  compare: () => <CompareTable {...compare} />,
};

const Reasons = () => {
  let imageCount = 0;
  return reasons.map((r) => {
    const flip = r.img ? imageCount++ % 2 === 1 : false;
    return (
      <div key={r.num}>
        <AltBlock num={Number(r.num)} id={`r${r.num}`} title={r.title} items={r.items} img={r.img} flip={flip} />
        {r.after?.map((key) => {
          const Extra = extras[key];
          return <Extra key={key} />;
        })}
      </div>
    );
  });
};

const Social = () => (
  <section id="reviews">
    <p className="mt-11 text-center text-[1.125rem] desk:mt-14">
      <Stars className="text-[1.5rem]" /> <strong className="ml-1">{RATING}</strong>
    </p>
    <SectionTitle className="!mt-2">{social.title}</SectionTitle>
    <div className="mt-8 grid gap-4 desk:grid-cols-2 desk:gap-5">
      {social.reviews.map((r) => (
        <ReviewCard key={r.name} {...r} />
      ))}
    </div>
    <LabeledImage img={social.labelImg} label={social.label} />
  </section>
);

export default function Adv12V1() {
  return (
    <Page
      topbar={<TopBar {...topbar} />}
      footer={
        <Footer>
          <p>
            <strong className="text-white">BALLS N'BRAINS</strong> · {footer.links.join(' | ')} · {footer.company}
          </p>
          <p className="text-[0.8125rem] text-[#6a6a6a]">{footer.legal}</p>
        </Footer>
      }
      mobileBar={<MobileBar label="TRY IT NOW ➤" />}
    >
      <article>
        <ArticleHeader {...header} />
        <LightPanel>
          <ThumbsTable {...thumbs} />
        </LightPanel>
        <Reasons />
        <Social />
        <OfferBox tag={offer.tag} title={offer.title} perks={offer.perks} cta={offer.cta} note={offer.note}>
          <blockquote className="mx-auto mb-6 max-w-[34rem] border-t border-[#262626] pt-6 text-[1.125rem] italic leading-[1.5] text-[#e2e2e2]">
            {offer.quote}
            <footer className="mt-3 text-[0.8125rem] font-bold not-italic uppercase tracking-[0.08em] text-pv-orange">
              {offer.signature}
            </footer>
          </blockquote>
        </OfferBox>
      </article>
    </Page>
  );
}
