// ADV12 V1 — copy do ADV8 (verbatim, sem Fadogia) × layout Primal Viking. Testa só layout.
// Fonte: ref/ADV12/ADV12 l V1 l copy ADV8 x layout PRIMAL VIKING l 23.09.26.docx
// Títulos #01–#10 em Title Case (mesmas palavras; só a caixa muda, como no ADV11 V1).
import { pv } from '../Pv/images';

export const topbar = { line1: '44% Off For Life', line2: 'Ends Today' };

export const cta = { product: "Balls N'Brains Mushroom Coffee", tag: '44% OFF FOR LIFE', label: 'TRY IT NOW ➤' };

export const header = {
  eyebrow: 'Natural Support | Real Results | Proven Safe',
  h1: 'Top Doctor: "10 Reasons Why I Don\'t Recommend Ryze Mushroom Coffee to Any of My Patients"',
  stamp: 'Today at 5:00 a.m. EST',
  // Dek = a linha do ADV8 expandida com a primeira frase do "In short" (mapa, 2.3).
  dek: [
    '**"Men over 40 shouldn\'t drink a single cup of this — and here\'s why…"**',
    "In short: Balls N'Brains Mushroom Coffee offers over 10 benefits for men that Ryze and traditional coffee simply can't match.",
  ],
  author: {
    initials: 'BP',
    name: 'By Dr. Ben Palmer, PhD, MS',
    beat: 'Medicine & Urology, University of Oxford; Biotechnology, Columbia University.',
  },
  pull: 'If you started taking mushroom coffee and noticed your libido dropping, more difficulty gaining muscle at the gym, or unexplained fatigue — now you know why.',
};

// 2.4 — tabela 👍👎 do ADV8 no painel claro.
export const thumbs = {
  columns: ["BALLS N'BRAINS", 'RYZE', 'TRADITIONAL COFFEE'],
  rows: [
    ['Jitter-free', true, true, false],
    ['Reduces cortisol', true, false, false],
    ['Increases T‑levels', true, false, false],
    ['Improves libido', true, false, false],
    ['Improves muscle gain', true, false, false],
    ['Provides more energy', true, true, false],
    ['Sustained focus & clarity', true, true, false],
  ],
};

// 2.5 — os 10 blocos. `after` = o que entra depois do bloco (mapa: CTA após #03, #05, #08, #10;
// faixa rolante após #06; ícones negativos e tabela comparativa perto de onde a copy fala disso).
export const reasons = [
  {
    num: '01',
    title: 'Ryze Isn\'t Very Effective at Preventing the "Afternoon Crash"',
    img: pv('aromatase-meter', "Aromatase meter: Balls N'Brains reads low, Ryze reads high"),
    items: [
      "Ryze contains about 48mg of caffeine per serving — half of a regular cup of coffee. Many men report they simply don't feel enough energy and end up drinking regular coffee alongside it, defeating the entire purpose.",
      "Balls N'Brains contains 100mg of caffeine — double what Ryze offers, but still half of traditional coffee. The difference is that those 100mg are paired with 100mg of L-Theanine, which smooths the caffeine peak, extends the energy curve, and eliminates crash and jitters.",
      'The result? You actually feel your body being energized by the caffeine. Without that afternoon collapse that makes you want to crawl under your desk.',
    ],
  },
  {
    num: '02',
    title: 'Ryze Has an "Earthy" Taste That\'s Nothing Like Coffee',
    img: pv('real-cups', "A cup of Ryze next to a cup of Balls N'Brains coffee on a kitchen counter"),
    items: [
      'One of the biggest barriers I see with my patients is the fear of taste. And for good reason. Ryze has a flavor that many people describe as "earthy," "different," and even "unpleasant." Some Reddit reviews are pretty blunt: "it tastes and smells like vomit."',
      "Balls N'Brains was formulated to taste like coffee — not like mushrooms, not like dirt, not like a supplement. Most users report that the taste is virtually indistinguishable from conventional coffee.",
    ],
  },
  {
    num: '03',
    title: 'Ryze Contains Two Mushrooms That Can Lower Your Testosterone',
    img: pv('PV-03', 'Shiitake and King Trumpet next to prolactin, testosterone and HDL vials'),
    items: [
      "Ryze contains Shiitake and King Trumpet. Shiitake can elevate prolactin — the hormone that directly suppresses testosterone production in the hypothalamus. It's useful for breastfeeding women. For men? High prolactin means less T, less drive, less energy.",
      'King Trumpet contains phytosterols that reduce HDL cholesterol. Your body uses exactly this "good" cholesterol as raw material to produce testosterone. Less good cholesterol = less raw material = less T.',
      'If you started taking mushroom coffee and noticed your libido dropping, more difficulty gaining muscle at the gym, or unexplained fatigue — now you know why.',
      "Balls N'Brains contains neither Shiitake nor King Trumpet. Every mushroom in the formula was specifically chosen for not interfering with the male hormonal axis.",
    ],
    after: ['cta'],
  },
  {
    num: '04',
    title: 'Ryze Converts Your Testosterone Into Estrogen',
    img: pv('PV-04', "Aromatase chart between a bag of Ryze and a bag of Balls N'Brains"),
    items: [
      'Turkey Tail is present in most mushroom coffees, including Ryze. The problem: Turkey Tail stimulates aromatase — an enzyme that takes the testosterone in your blood and converts it into estradiol, a form of estrogen.',
      "Estrogen is the female hormone. Every time you drink a mushroom coffee containing Turkey Tail, you're helping your body transform its primary male hormone into a female hormone. The result: less testosterone, more fat retention, less muscle mass, and lower libido.",
      "Balls N'Brains does not contain Turkey Tail. A deliberate formulation decision. Because if a coffee is made for men, it shouldn't contain an ingredient that converts your testosterone into estrogen.",
    ],
  },
  {
    num: '05',
    title: 'Ryze (and Other Mushroom Coffees) Were Made for Women — Not for Men',
    img: pv('real-kitchen', "A woman drinking Ryze next to a man drinking Balls N'Brains"),
    items: [
      'Ryze, Four Sigmatic, Everyday Dose, MUD\\WTR — all of them were formulated for "wellness." Energy, focus, immunity. No gender specificity. No hormonal targeting. Not a single one contains an ingredient that addresses testosterone or modulates cortisol specifically for the male body.',
      "Balls N'Brains was built around the male hormonal axis:",
      {
        list: [
          'Tongkat Ali (300mg) for testosterone support — the dose where the research shows testosterone up 37% and cortisol down 16% in four weeks.',
          'Ashwagandha (300mg) for cortisol reduction — cortisol down 27.9% over 60 days, across more than twenty human trials.',
          'Shilajit (250mg), Zinc (15mg), and Vitamin D3 (2,000 IU) as hormonal co-factors.',
        ],
      },
      "All on top of 4 functional mushrooms at clinical doses and caffeine modulated by L-Theanine. It's not a coffee with extras. It's a male performance system delivered in the form of coffee.",
    ],
    after: ['cta'],
  },
  {
    num: '06',
    title: 'Ryze Is Extremely Hard to Cancel (and Was Investigated by the NAD)',
    img: pv('real-pouch-hand', "Hand holding a bag of Balls N'Brains Mushroom Coffee"),
    items: [
      'Search "Ryze subscription" on Reddit. You\'ll find reports from people who were automatically charged without clear authorization, who tried to cancel and were told by the company that "there\'s nothing we can do to stop this month\'s shipment."',
      "Ryze was investigated by the NAD (National Advertising Division) in September 2025 and voluntarily withdrew its health claims. I don't recommend any product from a company with that track record to my patients.",
      "Balls N'Brains works the opposite way. Cancel anytime. One click. No calling anyone. No retention process. And if at any point within 365 days you decide it wasn't worth it, they refund every penny. No questions asked.",
    ],
    after: ['marquee'],
  },
  {
    num: '07',
    title: "Ryze Doesn't Touch the Hormone That's Actually Draining You",
    items: [
      'Every mushroom coffee on the shelf sells the same three words: energy, focus, immunity. Not one of them says anything about cortisol.',
      "That's the problem. Cortisol is the stress hormone that suppresses testosterone directly. It runs highest in the morning, it gets pushed higher by caffeine on an empty stomach, and it's the reason a man can sleep eight hours and still wake up flat.",
      'Switching to a coffee with less caffeine softens the spike a little. It does nothing to bring the baseline down.',
      "Balls N'Brains was built the other way around. Ashwagandha for the cortisol side, L-Theanine so the caffeine doesn't spike it in the first place, and the testosterone support on top of that. For a man over 40, that order matters more than which mushroom is on the front of the bag.",
    ],
  },
  {
    num: '08',
    title: 'Ryze May Be "Rice Powder" Disguised as Mushroom Coffee',
    img: pv('real-pouch-notes', "A bag of Balls N'Brains next to a handwritten list of its ingredients"),
    items: [
      'Ryze likely uses "mycelium on grain" — which explains why it\'s so cheap.',
      'Mycelium on grain is essentially the root of the mushroom grown on rice, then ground up together with the rice. The result is a powder that can be 50-70% grain starch. You think you\'re taking mushrooms. In reality, you\'re taking ground rice at supplement prices.',
      'The ideal approach is to cultivate mushrooms as "fruiting body" — which takes longer to grow but guarantees far greater potency of active compounds.',
      "On top of that, the cell wall of mushrooms is made of chitin. Without an extraction process that breaks this wall, the active compounds pass through your body without being absorbed. It doesn't matter what's on the label if your body can't access it.",
      "Balls N'Brains exclusively uses fruiting body with dual extraction. This process breaks the chitin and releases all of the mushrooms' compounds: beta-glucans, hericenones, erinacines, and triterpenes. Ensuring higher quality and efficacy throughout the formula.",
    ],
    after: ['negatives', 'cta'],
  },
  {
    num: '09',
    title: 'Ryze Still Leaves You Buying Six Other Bottles',
    img: pv('PV-07', "Front and back of the Balls N'Brains bag with the full label"),
    items: [
      "Drink Ryze and you've handled exactly one thing: the coffee. Everything a man over 40 actually needs for his hormones is still sitting in the supplement aisle.",
      "So the cabinet fills up. Ashwagandha. Tongkat ali. Shilajit. Zinc. Vitamin D. A jar of lion's mane, because the coffee didn't carry enough of it. Six bottles, six habits — and by Wednesday most men have taken none of them.",
      "That's the real reason supplement stacks fail. Not the ingredients. The remembering.",
      "Balls N'Brains puts the whole stack inside the one thing a man never forgets. Same mug, same time, same taste. Nothing to remember, nothing to swallow, nothing going stale in the cabinet.",
    ],
    after: ['compare'],
  },
  {
    num: '10',
    title: "Ryze Is More Expensive and Less Effective for Men Than Balls N'Brains",
    img: pv('PV-10', "Ryze cons versus Balls N'Brains pros"),
    items: [
      "Bottom line? Ryze costs $45, wasn't made for your body, and doesn't do half of what it should.",
      "Balls N'Brains is the only mushroom coffee designed exclusively for the male body — and it saves you over $250/month you'd otherwise spend on separate supplements like ashwagandha, tongkat ali, lion's mane, cordyceps, shilajit, zinc, and vitamin D.",
      'In a single scoop that tastes just like real coffee, BNB delivers stable energy with no crash or jitters, less cortisol, and more testosterone — for just $49 a month.',
      "You can try it risk-free. If you don't like it, just ask for your money back — thanks to their incredible 365-day guarantee. You can also cancel anytime. No stress. No hoops to jump through.",
    ],
    after: ['cta'],
  },
];

export const marquee = '365 DAYS. NO RESULTS, FULL REFUND.';

// 2.12 — as 8 negativas.
export const negatives = [
  ['turkeyTail', 'Turkey Tail'],
  ['shiitake', 'Shiitake'],
  ['kingTrumpet', 'King Trumpet'],
  ['sugar', 'Added Sugar'],
  ['grain', 'Mycelium On Grain'],
  ['syringe', 'Synthetic Hormones'],
  ['prescription', 'Prescription'],
  ['contract', 'Contract'],
];

// 2.11 — comparação de doses dos blocos #05 e #09 (valores do próprio ADV8: #01, #03–#05, #08, #10).
export const compare = {
  ours: "BALLS N'BRAINS",
  theirs: 'RYZE',
  rows: [
    { label: 'Caffeine', pill: '2×', ours: '100mg + 100mg L-Theanine', theirs: 'About 48mg' },
    { label: 'Tongkat Ali', ours: '300mg', theirs: '—' },
    { label: 'Ashwagandha', ours: '300mg', theirs: '—' },
    { label: 'Shilajit', ours: '250mg', theirs: '—' },
    { label: 'Zinc', ours: '15mg', theirs: '—' },
    { label: 'Vitamin D3', ours: '2,000 IU', theirs: '—' },
    { label: 'Shiitake, King Trumpet & Turkey Tail', pill: '0×', ours: 'None', theirs: 'Yes' },
    { label: 'Mushrooms', ours: 'Fruiting body, dual extraction', theirs: 'Likely mycelium on grain' },
    { label: 'Price', ours: '$49/month', theirs: '$45' },
  ],
};

// 2.9 / 2.14 — as 4 reviews da home e o total de reviews; a foto real fecha a seção, sem o label
// "ONE SCOOP. ONE COFFEE." (PDF de correções).
export const social = {
  title: '2,847 Reviews',
  photo: pv('real-desk', "Man drinking Balls N'Brains coffee at his desk next to the bag"),
  reviews: [
    {
      title: 'The 3pm crash is just gone.',
      text: "I swapped my morning cup for this about six weeks ago and the first thing I noticed wasn't dramatic — I just stopped hitting a wall after lunch. My wife says I'm actually awake at dinner now instead of nodding off on the couch.",
      name: 'Daniel R.',
      place: 'Austin, TX',
    },
    {
      title: 'The clinic can wait.',
      text: 'I was a week out from booking testosterone shots and tried this first because, well, no needles. Three months in and the morning drive is back to where it was in my early thirties.',
      name: 'Marcus T.',
    },
    {
      title: 'My cabinet is a graveyard of half-empty supplement bottles.',
      text: "This one is just my coffee so I never skip it. I'm down a notch on the belt and the gym sessions feel the way they used to.",
      name: 'Eric M.',
      place: 'Denver, CO',
    },
    {
      title: 'My T doubled in 3 months.',
      text: "I've been drinking the same coffee for 35 years. Folgers Black, two cups. Don't fix what ain't broke. My daughter sent me this back in January and said, 'Dad, just try it for a month.'",
      name: 'Marcus T., 65',
    },
  ],
};

// Oferta: fecho do ADV8 na ordem da copy + os itens do mapa.
export const offer = {
  tag: 'LIMITED TIME ONLY',
  title: 'Try Today, Get 44% Off For Life!',
  perks: ['44% off for life', 'Free shipping', 'Cancel anytime in one click', '365-day money-back guarantee'],
  quote:
    '"Personally, I think it\'s worth a try. It\'s organic, natural, has no side effects, and you\'ll likely notice changes within the first few days."',
  signature: 'Dr. Ben Palmer — MEDICINE & UROLOGY, OXFORD',
  cta: 'TRY IT NOW ➤',
  note: 'Try it today with a 365-day trial period. Money-back guarantee.',
};

export const footer = {
  links: ['Terms of Service', 'Privacy Policy'],
  company: 'BNB Health Inc. 2026',
  legal:
    'Statements have not been evaluated by the Food and Drug Administration. These products are not intended to diagnose, treat, cure, or prevent any disease.',
};
