// ADV13 V1 — clone do layout Primal Viking T-Booster × copy original da B&B, bloco a bloco.
// Fonte: ref/ADV13/drive-download-.../ADV13 l V1 l clone PV T-BOOSTER x produto BNB l 28.09.26.docx
// (+ mapa de preenchimento). Ênfases (marca-texto, laranja, negrito) vêm do HTML do pacote DEV.

// Artes PV do ADV11 (PV-02 no mecanismo 2, PV-03 no 3).
import { pv } from '../Pv/images';
// Foto real do Marcus T., 65 no depoimento da oferta (mesmo banco de avatares das ADVs 11/12).
import avMarcus from '../../assets/testimonials/person-17-comment.webp';

// Imagens do pacote (Higgsfield, pouch como referência) em webp.
const files = import.meta.glob('../../assets/adv13/*.webp', { eager: true, import: 'default' });

const img = (name, sizes, w, h, alt) => {
  const url = (size) => files[`../../assets/adv13/${name}-${size}.webp`];
  return { src: url(sizes.at(-1)), srcSet: sizes.map((s) => `${url(s)} ${s}w`).join(', '), w, h, alt };
};

export const images = {
  // Fundo do hero (pouch no topo da montanha, mesma composição do fundo da referência).
  // heroMobile = versão 4:5 ("hero phone"), usada até 900px e também na oferta.
  hero: img('hero-bg', [800, 1280, 1920, 2688], 2688, 1520, 'Balls N’Brains Testosterone Mushroom Coffee pouch on a mountaintop'),
  heroMobile: img('hero-bg-m', [480, 893], 893, 1116, 'Balls N’Brains Testosterone Mushroom Coffee pouch on a mountaintop'),
  mech1: img('mech1', [560, 1000], 1400, 1400, 'Ingredients'),
  mech2: pv('PV-02', 'A cup of Ryze next to a cup of Balls N’Brains coffee'),
  mech3: pv('PV-03', 'Shiitake and King Trumpet next to prolactin, testosterone and HDL vials'),
  wide: img('wide', [800, 1280], 1600, 893, 'Balls N’Brains pouch and mug at sunrise'),
  pouch: img('pouch', [160, 400], 400, 400, 'Balls N’Brains'),
};

// Fotos de lifestyle do pouch (do pacote), usadas nas falas da linha do tempo.
const mos = (n) => img(`mos${n}`, [240, 480], 1045, 1400, 'Balls N’Brains lifestyle');
// Fotos de transformação de clientes (ref/ADV13/primal-ba, da página da Primal), quadradas.
const ba = (n) => img(`ba${n}`, [200, 400], 400, 400, 'Customer transformation');
// Carrossel do "3pm Crash" (os "2,847+ men"): duas faixas rolando em sentidos opostos, na mesma
// ordem e divisão da Primal (ba1–ba7 em cima, ba8–ba14 embaixo).
export const reels = [
  [1, 2, 3, 4, 5, 6, 7].map(ba),
  [8, 9, 10, 11, 12, 13, 14].map(ba),
];

// Versão Black Friday: faixa fixa no topo com a tag, a oferta e o contador (o mesmo das CTAs).
export const topbar = { tag: 'Black Friday', line: 'Up to 44% off · today only', ends: 'Ends in' };

export const hero = {
  bf: 'Biggest sale of the year — 44% off',
  stars: 'Join 2,847+ Men',
  h1: (
    <>
      “Three Months In, My <mark>Morning Drive Is Back</mark> To Where It Was In My Early Thirties”
    </>
  ),
  sub: (
    <>
      …I was a week out from booking testosterone shots. I tried this first because, well, no needles. It’s just my morning
      coffee — with <span className="lnk">Tongkat Ali</span>, <span className="lnk">Ashwagandha</span> and four functional
      mushrooms in the scoop. The clinic can wait. ☕
    </>
  ),
  cta: 'Black Friday - save 44%',
};

export const press = [
  ['2,847', 'Verified reviews, 4.9 average'],
  ['365 DAYS', 'To decide — every dollar back'],
  ['12 IN 1', 'Clinical-dose ingredients in one scoop'],
  ['ZERO', 'Turkey tail, shiitake or king trumpet'],
];

export const strip = ['Testosterone skyrocketing', 'Man boobs melting', 'Beer belly gone'];

export const cta = { product: "Balls N'Brains Mushroom Coffee", tag: 'BLACK FRIDAY SALE', label: 'Claim Black Friday Deal' };

export const intro = {
  h2: (
    <>
      No Other Coffee On Earth Can <mark>Support T</mark> Like <mark>Balls N’Brains</mark>
    </>
  ),
  caps: (
    <>
      Balls N’Brains transforms <span className="u">males 30–55+</span> in 3 unique ways
    </>
  ),
  lead: 'Most men never see results from a supplement for one reason: by the second week, they stop taking it.',
};

export const mech1 = {
  h: '1. Five Hormonal Ingredients At Once, Not One',
  p: [
    'Walk down the supplement aisle and every bottle is a single dial. A zinc tablet. A tongkat capsule. A vitamin D softgel. Each one turns one thing, a little.',
    <>
      A man’s hormonal system doesn’t run on one dial. Balls N’Brains puts <b>Tongkat Ali 300mg</b>, <b>Ashwagandha 300mg</b>,{' '}
      <b>Shilajit 250mg</b>, <b>Zinc 15mg</b> and <b>Vitamin D3 2,000 IU</b> in the same scoop — at the doses from the research,
      where tongkat ali lifted testosterone <span className="or">37% in four weeks</span> and ashwagandha brought cortisol down{' '}
      <span className="or">27.9% in sixty days</span>.
    </>,
  ],
};

export const mech2 = {
  h: '2. It Takes The Cortisol Spike Out Of Your Morning',
  p: [
    'Cortisol runs highest right after you wake up. Then most men pour 200 to 310mg of caffeine on top of it, on an empty stomach, every day for years.',
    <>
      <span className="u">A lower-caffeine coffee alone doesn’t fix that.</span> Balls N’Brains pairs <b>100mg of caffeine</b> with{' '}
      <b>100mg of L-Theanine</b>, which flattens the peak, then adds ashwagandha for the baseline.{' '}
      <b>You feel the energy. The body doesn’t read it as a threat.</b>
    </>,
  ],
};

export const mech3 = {
  h: '3. It Leaves Out The Three Mushrooms That Work Against Men',
  p: 'The best-selling mushroom coffees were built for “wellness,” not for a man’s hormones. Three of the most common mushrooms in them pull the wrong way:',
  chain: [
    'No Turkey Tail → aromatase stays quiet',
    'Aromatase quiet → testosterone isn’t turned into estradiol',
    'No Shiitake → prolactin doesn’t climb',
    'No King Trumpet → HDL, the raw material for T, stays available',
  ],
  close: 'That’s the difference between a mushroom coffee made for everybody and one made for men over 35.',
};

export const marquee = 'Black Friday · 44% off · 365 days to decide';

export const timeline = {
  h2: (
    <>
      <mark>Transformation To Expect</mark>
      <br />
      When You Swap Your Morning Cup
    </>
  ),
  caps: 'Each ingredient works on its own clock. Here is what builds as they stack up in your system.',
  stages: [
    {
      stage: 'Week 1',
      items: [
        ['Steadier Energy, No Crash', 'L-Theanine smooths the caffeine curve — cleaner, longer energy'],
        ['The 2pm Wall Starts Fading', 'Balanced caffeine means no second cup and no afternoon collapse'],
        ['Cortisol Baseline Starts Moving', 'Ashwagandha begins working on the stress side'],
      ],
      quote: {
        initials: 'DR',
        name: 'Daniel R. (Austin, TX)',
        text: 'The 3pm crash is just gone. I swapped my morning cup about six weeks ago and the first thing I noticed was I stopped hitting a wall after lunch.',
        img: mos(1),
      },
    },
    {
      stage: 'Day 30',
      items: [
        ['Deeper Sleep, Faster Recovery', 'Cortisol measurably lower — the trials put it at 27.9% down by day 60'],
        ['Testosterone Support Kicks In', 'Tongkat Ali reaches effective concentration'],
        ['Workouts Feel Different', 'Cordyceps Militaris 1,000mg improves oxygen use'],
      ],
      quote: {
        initials: 'EM',
        name: 'Eric M. (Denver, CO)',
        text: 'This one is just my coffee so I never skip it. I’m down a notch on the belt and the gym sessions feel the way they used to.',
        img: mos(4),
      },
    },
    {
      stage: 'Day 90',
      items: [
        ['A New Baseline, Not A Spike', 'Ashwagandha, Tongkat Ali and Shilajit working together at full effect'],
        ['It Shows Up In The Mirror', 'Compounding changes in energy, body composition and drive'],
        ['And In The Bloodwork', 'The change your doctor can actually measure'],
      ],
      quote: {
        initials: 'MT',
        name: 'Marcus T. (Verified Buyer)',
        text: 'Three months in and the morning drive is back to where it was in my early thirties. The clinic can wait.',
        img: mos(5),
      },
    },
  ],
};

export const quoteTitle = {
  h2: (
    <>
      “The <span className="or">3pm Crash</span> Is
      <br />
      Just Gone”
    </>
  ),
  caps: '2,847+ men have transformed their mornings with Balls N’Brains',
};

export const why = {
  h2: (
    <>
      How Are Transformative
      <br />
      <mark>Results In Days Possible?</mark>
    </>
  ),
  caps: 'Because the problem was never the ingredients. It was remembering to take them.',
  p: [
    '73% of men over 40 are low in zinc — and zinc is only one of the co-factors testosterone depends on.',
    'So men do the sensible thing. They buy the bottles. Ashwagandha, tongkat, zinc, vitamin D.',
    'By Wednesday, half of them are still sitting in the cabinet.',
    'Nobody forgets their coffee. That’s the whole idea: the full hormonal stack goes into the one thing a man never skips.',
    'And because it replaces the cup you were already drinking, it also removes the cortisol spike that cup was causing — the part no bottle in the cabinet ever touched.',
  ],
};

export const fail = {
  h2: (
    <>
      Most “Testosterone Stacks” Fail You For One Simple Reason <span className="red">(and it’s not your fault)</span>
    </>
  ),
  p1: ['Testosterone isn’t made by one gland acting alone. It comes out of a chain of command.', 'It has 3 links:'],
  ol: [
    'Hypothalamus: reads the body and decides whether more testosterone is needed',
    'Pituitary gland: sends the LH signal down to the testes',
    'Testes: make testosterone when the signal arrives',
  ],
  p2: [
    'Doctors call this chain the HPT axis. And the hormone that leans hardest on the top of it is cortisol. When cortisol stays high, the brain reads “threat” and turns the signal down.',
    <>
      That’s where most stacks go wrong. They push on the bottom of the chain while the top is braking —{' '}
      <b>a) one ingredient at a time</b>, with nothing working on stress; or <b>b) a stimulant on top of stress</b>, like a
      pre-workout after a 300mg coffee.
    </>,
    'Balls N’Brains works on both ends in the same cup: cortisol at the top, the testosterone co-factors at the bottom.',
  ],
};

// Cabeçalho do doc (o HTML do pacote tinha o da referência: Supplement / How It Works / Expected Results).
export const table = {
  head: ['Ingredient', 'What It Does On Its Own', 'The Catch'],
  rows: [
    ['Zn', 'Zinc', 'A co-factor the body needs to make testosterone', <>Matters most <span className="or">if you’re low</span> — and 73% of men over 40 are</>],
    ['TA', 'Tongkat Ali', 'Supports testosterone and lowers stress hormones', <>Strong, but <span className="or">one route</span> on its own</>],
    ['AS', 'Ashwagandha', 'Works on cortisol and helps sleep', <>Works on the brake, <span className="or">not the engine</span></>],
    ['SH', 'Shilajit', 'Supports cellular energy and total testosterone', <>Best when the <span className="or">rest of the stack</span> is there too</>],
    ['☕', 'Regular coffee', 'Delivers energy through caffeine', <>200–310mg on an empty stomach <span className="or">pushes cortisol up</span></>],
    ['MC', 'Popular mushroom coffee', 'Lower caffeine plus a “wellness” mushroom mix', <>Often includes <span className="or">turkey tail, shiitake and king trumpet</span></>],
    ['Rx', 'TRT', 'Testosterone added from outside the body', <>Raises blood T fast, but needs a prescription and <span className="or">suppresses your own production</span> while you’re on it</>],
  ],
  hi: ['Balls N’Brains', 'All five hormonal ingredients plus L-Theanine, in the cup you already drink', <>Every route at once, <span className="or">every morning</span>, with nothing to remember</>],
};

export const offer = {
  last: ['Black Friday', 'Last Chance'],
  banner: { reviews: '2,847', rating: '4.9★', small: 'Black Friday · 365-day risk-free trial' },
  badges: ['1 Scoop A Day', 'Tastes Like Coffee', 'Made In The USA'],
  review: {
    img: avMarcus,
    name: 'Marcus T., 65',
    text: 'I’ve been drinking the same coffee for 35 years. My daughter sent me this in January and said, “Dad, just try it for a month.” My T doubled in 3 months.',
  },
  pill: 'Black Friday sale',
  h: ['Black Friday:', '44% off today only!'],
  sub: 'The discount locks at today’s price for as long as you stay subscribed.',
  cta: 'Claim 44% off →',
  price: { now: '$39/POUCH', was: '$88' },
  note: 'Cancel in one click | FREE shipping',
  guarantee: 'Try it today with a 365-Day Money-Back Guarantee!',
};

export const footer = {
  h: 'Built For The Man Who Refuses To Slow Down',
  p: ['One scoop. One coffee. The whole stack.', 'Made for men who still have somewhere to be.'],
  support: 'support@ballsnbrains.com',
  copyright: ['© 2026 BNB Health Inc.', 'All Rights Reserved.'],
  disclaimer:
    'Disclaimer: customers commonly report steadier energy within the first week of daily use. Individual results may vary. If you’re not satisfied, contact us within 365 days for a full refund.',
  fda: 'The statements made on this website have not been evaluated by the Food and Drug Administration. These products are not intended to diagnose, treat, cure, or prevent any disease. The information on this website is not individual medical advice. Please consult your doctor before using this product. This is an advertorial.',
};
