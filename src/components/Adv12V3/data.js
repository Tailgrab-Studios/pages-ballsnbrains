// ADV12 V3 — copy nova × layout Primal Viking (clone da fórmula inteira).
// Fonte: ref/ADV12/ADV12 l V3 l copy NOVA x layout PRIMAL VIKING l 23.09.26.docx
// Sem a tabela 👍👎 do ADV8 (o doc manda substituir pela tabela de multiplicadores + infográfico).
// Imagens: só as que não mostram a marca do concorrente (a copy nunca diz o nome dele) — exceto o
// print real da página do NAD, pedido no PDF de correções. Fotos reais no lugar das de IA.
import avGary from '../../assets/testimonials/person-14-comment.webp';
import avNick from '../../assets/testimonials/person-3-comment.webp';
import avSteve from '../../assets/testimonials/person-17-comment.webp';
import avDave from '../../assets/testimonials/person-6-comment.webp';
import avMike from '../../assets/testimonials/person-13-comment.webp';
import avTom from '../../assets/testimonials/person-5-comment.webp';
import avRaj from '../../assets/testimonials/person-2-comment.webp';
import avJames from '../../assets/testimonials/person-12-comment.webp';
import authorPhoto from '../../assets/testimonials/author-mark-sullivan.webp';
import { print, pv } from '../Pv/images';

export const topbar = { line1: '44% Off For Life', line2: 'Ends Today' };

export const cta = {
  product: "Balls N'Brains Mushroom Coffee",
  tag: '44% OFF FOR LIFE',
  label: 'Claim Your 44% Discount Now',
};

export const header = {
  h1: "You're Not Getting Older. You're Getting Cortisol-Flooded At 7 A.M. Every Single Day.",
  stamp: 'Today at 5:00 a.m. EST',
  dek: [
    "Cortisol is the overlooked reason for the soft chest, the extra belt notch and the flat drive in men 35 to 60. Picture two men the same age, the same height, the same gym, the same diet, the same beers on Friday. One is lean with energy that lasts until bedtime. The other carries the belly and the chest and falls asleep on the couch at nine. The difference is not discipline. It's what's in the cup at 7 a.m.",
  ],
  author: { initials: 'MS', photo: authorPhoto, name: 'By Mark Sullivan', beat: 'Health, Performance & Nutrition' },
  pull: '"Soft chest or belt notch? Read this BEFORE you change your diet or book a testosterone clinic."',
};

// 2.4 — infográfico herói (curvas "Spiked"/"Steady"; legenda do HTML do pacote).
export const hero = {
  spiked: 'Spiked',
  steady: 'Steady',
  axis: 'Cortisol',
  legend: ['Regular / Starbucks cup', "Balls N'Brains"],
  conclusion: "Both men drink coffee every morning. Only one of them drinks a cup that doesn't spike cortisol.",
};

// Corpo em ordem. Tipos: section (H2 + kicker + texto, com ou sem imagem ao lado), marquee,
// mechTitle, mech (bloco numerado 2.7), cta, negatives, compare, weeks, social, offer, faq, closing.
export const body = [
  {
    t: 'section',
    title: 'The Cortisol Problem Nobody Puts On The Label (And It Starts Before 8 A.M.)',
    kicker: 'THE HIDDEN ROOT CAUSE OF **THE SOFT CHEST, THE BELT NOTCH AND LOW T**',
    items: [
      "Cortisol isn't a disease. It's a signal. It tells the body that threat is constant and energy is scarce, so the body holds fat, holds water, and shuts down anything it considers optional. Testosterone is the first thing it considers optional.",
      'And there is one thing almost every man over 35 does, every single morning, before he has eaten anything, that pushes that signal up and keeps it there: he drinks a large, high-caffeine coffee on an empty stomach.',
      "A Starbucks Pike Place runs about **310mg of caffeine**. A regular home cup, about **200mg**. That's not energy. That's a stress signal delivered on an empty tank, seven days a week, for years.",
    ],
  },
  {
    t: 'section',
    title: "They Sell You The Thing That's Doing It",
    img: pv('real-mug', 'A black mug of coffee on a dark table'),
    items: [
      '**$5 a cup. Twice a day. Every day.** Nobody in that transaction has any reason to tell you what it does to your hormones after 35.',
      "You're told the weight after 35 and the flat drive are age. Age is real. But age is not what puts fat on a man's chest in eighteen months while nothing else in his life changed.",
      'The true root cause is a cortisol baseline that never comes down. And unlike age, that one can be fixed.',
    ],
  },
  {
    t: 'section',
    title: 'Exercise And Diet Will Fail You Until You Fix The Morning',
    img: pv('real-runner', 'Man running on a wooded trail'),
    items: [
      'This is the part that makes men quit.',
      'The 5 a.m. fasted session. The pre-workout on top of the coffee. The cut. All of it stacks **stimulant on top of stimulant on top of an already elevated cortisol baseline.** The body reads the whole program as more threat, and holds on tighter.',
      'Your body is in permanent threat mode, where fat and water sit on the waist and the chest. Until the morning spike is gone, the training is working against the hormone that would make the training pay.',
    ],
  },
  {
    t: 'section',
    title: "The Ritual Is Already In Your Hands. The Only Question Is What's In It.",
    kicker: "THEIR SECRET WASN'T A PILL. IT WAS **THE CUP THEY WERE ALREADY DRINKING.**",
    img: pv('real-frother', "Frothing a morning cup of Balls N'Brains at the table"),
    items: [
      "Here's what makes this different from every supplement a man over 35 has already tried and quit.",
      'A cabinet full of bottles fails for one reason that has nothing to do with the ingredients: by Wednesday, nobody takes them. Ashwagandha on Monday, nothing on Thursday, a guilty look at the shelf on Sunday.',
      'But nobody forgets their coffee.',
      "**Balls N'Brains is the entire male hormonal stack delivered inside the one ritual a man never skips.** Same mug, same 7 a.m., same taste. Different hormonal outcome.",
    ],
  },
  { t: 'marquee' },
  {
    t: 'mechTitle',
    title: 'How One Cup Uniquely Lowers Cortisol And Lets Testosterone Come Back:',
    mark: 'Uniquely Lowers',
  },
  {
    t: 'mech',
    num: 1,
    title: "It Doesn't Add Wood To The Fire. It Rebuilds The Fireplace.",
    img: pv('PV-07', "Front and back of the Balls N'Brains bag with the full label"),
    items: [
      'Think of testosterone like a campfire. Ninety-nine percent of supplements either **throw more wood on it** — a single herb, a single vitamin, Tongkat Ali on its own — or **poke it a bit**, stimulating one hormone with zinc or boron.',
      "Balls N'Brains covers the full male hormonal axis at once: **Tongkat Ali 300mg**, **Ashwagandha 300mg**, **Shilajit 250mg**, **Zinc Glycinate 15mg**, **Vitamin D3 2,000 IU**, on top of four functional mushrooms at clinical doses.",
      "It's not a coffee with extras. It's a male performance system that happens to taste like coffee.",
    ],
  },
  {
    t: 'mech',
    num: 2,
    title: 'It Removes The Spike Instead Of Treating It Later',
    img: pv('real-pouch-hand', "Hand holding a bag of Balls N'Brains Mushroom Coffee"),
    items: [
      'Every other product on the shelf asks you to keep the cortisol spike and then buy something to fix the damage.',
      "This one removes the spike. **100mg of caffeine** — half a regular cup, a third of a Starbucks — paired with **100mg of L-Theanine**, which flattens the peak and stretches the curve. You feel the energy. The body doesn't read it as threat.",
      "That's why the 2 p.m. wall goes away in the first week, before anything hormonal has even had time to happen.",
    ],
  },
  {
    t: 'mech',
    num: 3,
    title: 'Ashwagandha At The Dose That Actually Moved Cortisol',
    img: pv('real-pouch-notes', "A bag of Balls N'Brains next to a handwritten list of its ingredients"),
    items: [
      "Ashwagandha is the part of the formula that works on the stress side, and it's the reason this is a ninety-day story instead of a one-week one.",
      'It sits at **300mg** — the dose from the trials, where cortisol came down **27.9% over 60 days**. Most products put it on the label at 100mg. A third of the dose does not do a third of the job.',
      "That's also why it belongs in a coffee and not in a bottle. The cortisol baseline only moves if the thing gets taken every single morning, and almost nobody takes a capsule every single morning.",
    ],
  },
  {
    t: 'mech',
    num: 4,
    title: 'Lower Cortisol Drops Aromatase. Aromatase Is What Takes The Chest.',
    print: print('cortisol-exam', 'Lab report with a cortisol blood test result', [720, 366]),
    items: [
      'This is the chain that explains the mirror:',
      '**Cortisol falls → the body stops holding abdominal fat → abdominal fat is where aromatase lives → aromatase is the enzyme that converts testosterone into estradiol → less aromatase means testosterone stays testosterone.**',
      "That's the honest mechanism behind the soft chest. Not age. An enzyme, living in the fat that a stress hormone told the body to keep.",
    ],
  },
  { t: 'cta' },
  {
    t: 'section',
    title: 'The Mushroom Coffee Trap (Three Of Them Make This Worse)',
    items: [
      "Here's the part that should make you check your own kitchen.",
      'A lot of men over 35 already switched to mushroom coffee to fix exactly this. Lower caffeine, "calm energy," adaptogens. The instinct was right.',
      'The bag was wrong.',
      '**Turkey Tail** stimulates aromatase — the same enzyme from mechanism 4, the one that turns testosterone into estrogen. **Shiitake** raises prolactin, the hormone that tells the brain to stop producing testosterone. **King Trumpet** lowers HDL, and HDL is the raw material the body uses to build testosterone.',
      "Three of the six mushrooms in the most popular mushroom coffee in America work against the male hormonal axis. If you switched to mushroom coffee and your drive dropped, your gym stalled, or your chest got softer — it's not in your head. It's in the bag.",
      "**Balls N'Brains contains zero Turkey Tail, zero Shiitake and zero King Trumpet.** Every mushroom in the formula was chosen for not interfering with male hormones.",
    ],
  },
  { t: 'negatives' },
  { t: 'cta' },
  {
    t: 'authority',
    title: 'The Investigation Nobody In The Category Talks About',
    print: print('nad-ryze', "National Advertising Division case summary on BBB National Programs' website", [1000, 640], [390, 868]),
    items: [
      'In **September 2025** the National Advertising Division opened an investigation into the biggest mushroom coffee brand in the country. The brand voluntarily withdrew its health claims.',
      "That's not a rumor and it's not a competitor's talking point. It's a public record.",
      'Search the same brand\'s name plus the word "subscription" on Reddit and you\'ll find the second half of the story: men charged without clear authorization, and told there was nothing the company could do to stop that month\'s shipment.',
      "**Balls N'Brains works the opposite way.** Cancel in one click, from inside the account, with nobody to call. And if at any point inside **365 days** you decide it wasn't worth it, every penny comes back.",
    ],
  },
  { t: 'compare', title: "Dose For Dose, Against The Bag You're Probably Drinking" },
  { t: 'cta' },
  { t: 'weeks' },
  { t: 'cta' },
  { t: 'social' },
  { t: 'offer' },
  { t: 'faq' },
  { t: 'closing' },
];

export const marquee = '365 DAYS. NO RESULTS, FULL REFUND.';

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

// 2.11 — a tabela do doc; o "2×"/"0×" em negrito vira a pílula de multiplicador.
export const compare = {
  ours: "BALLS N'BRAINS",
  theirs: 'THE POPULAR MUSHROOM COFFEE',
  rows: [
    { label: 'Caffeine', pill: '2×', ours: '100mg, balanced with 100mg L-Theanine', theirs: '48mg, nothing to balance it' },
    { label: "Lion's Mane", pill: '2×', ours: '1,000mg, the range used in studies', theirs: 'Roughly half that' },
    { label: 'Cordyceps Militaris', ours: '1,000mg', theirs: 'Present, at a lower amount' },
    { label: 'Ashwagandha', ours: '**300mg** — cortisol −27.9% in 60 days', theirs: 'None' },
    { label: 'Tongkat Ali', ours: '**300mg** — testosterone +37% in 4 weeks', theirs: 'None' },
    { label: 'Hormone-negative mushrooms', pill: '0×', ours: 'none', theirs: 'Turkey Tail, Shiitake, King Trumpet' },
    { label: 'Mushroom source', ours: 'Fruiting body, dual-extracted', theirs: 'Likely mycelium grown on rice' },
    { label: 'Cancel', ours: 'One click', theirs: 'See Reddit' },
    { label: 'Guarantee', ours: '**365 days**', theirs: '30 days' },
    { label: 'Price', ours: '$49/month', theirs: '$45/month, plus the second coffee you still buy' },
  ],
};

export const weeks = {
  title: 'What Happens Inside Your Body, Week By Week',
  steps: [
    {
      day: 'Day 7.',
      text: 'L-Theanine smooths the caffeine curve. The energy gets cleaner and steadier. Ashwagandha starts working on the cortisol baseline. The 2 p.m. collapse stops.',
    },
    {
      day: 'Day 30.',
      text: 'Cortisol measurably lower — the trials put it at 27.9% down by day 60. Sleep deepens and recovery speeds up. Tongkat Ali reaches effective concentration. Cordyceps improves oxygen use, and the training starts feeling different.',
    },
    {
      day: 'Day 90.',
      text: 'Cortisol down, testosterone supported, SHBG managed, the three actives working in sync at peak levels. The change shows up in energy, in body composition, in drive, and in bloodwork.',
    },
  ],
  outro: "This isn't a spike. It's a new baseline.",
};

export const social = {
  title: '2,847 Men Have Already Swapped The Cup',
  kicker: 'FROM STRESSED DADS AND 5 A.M. LIFTERS TO MEN WHO WERE **ONE WEEK AWAY FROM BOOKING A CLINIC**',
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
  caseStudy:
    '**Case study — one reader\'s bloodwork.** Total testosterone at 512 the year before. After a year of doing everything "right" and switching to a popular mushroom coffee: **421**. His doctor called it normal range. Ninety days after swapping the cup: **588.** The only thing he changed was the coffee.',
  // foto real fechando a seção, sem o label "ONE SCOOP. ONE COFFEE." (PDF de correções)
  photo: pv('real-desk', "Man drinking Balls N'Brains coffee at his desk next to the bag"),
};

export const offer = {
  title: "BALLS N'BRAINS™ Mushroom Coffee For Men",
  sub: 'Your entire testosterone stack. One scoop. One coffee.',
  save: '44% OFF FOR LIFE — NO CODE NEEDED',
  perksTitle: 'Included:',
  perks: [
    ['truck', 'Free shipping on every order'],
    ['unlock', 'Cancel anytime — one click, no calls'],
    ['shield', '365-Day Money-Back Guarantee — no questions'],
  ],
  badges: [
    ['lock', '365-Day Guarantee'],
    ['truck', 'Free Shipping'],
    ['flag', 'Made in USA'],
  ],
  cta: 'Claim Your 44% Discount Now',
  note: "As low as $1.30/day · The 44% is locked at today's price for as long as you stay subscribed.",
};

export const faq = {
  title: 'The Questions Men Ask Before Swapping The Cup',
  items: [
    {
      q: 'Does it actually taste like coffee?',
      a: "Yes. Organic Arabica base, low acidity. Most men can't tell it from their regular cup. If you can, the 365-day guarantee is there.",
    },
    {
      q: 'Is 100mg of caffeine enough?',
      a: "It's half a regular cup and a third of a Starbucks, but it's paired with 100mg of L-Theanine, so the curve is smoother and longer instead of spiking and crashing. Most men drop their second cup within a week.",
    },
    {
      q: 'Will I get a caffeine withdrawal headache?',
      a: "Some men feel it for two or three days coming down from 300mg. It passes, and it's the point: the spike is what was raising cortisol.",
    },
    {
      q: 'Is this as good as TRT?',
      a: "It's a different thing. TRT is prescription synthetic testosterone that needs a clinic, bloodwork and monitoring — and synthetic testosterone is converted by aromatase just like your own. This supports your body's own production by lowering the cortisol that suppresses it. Nothing to inject, nothing to cycle off. Ask your doctor about your own protocol.",
    },
    {
      q: 'When will I feel something?',
      a: 'Week 1: cleaner energy, no afternoon crash. Day 30: cortisol baseline lower, sleep and recovery improve. Day 90: full effect on energy, body composition, drive and bloodwork.',
    },
    {
      q: "What's the refund policy?",
      a: '365 days. Email support, full refund, no questions. Cancel the subscription anytime in one click.',
    },
  ],
  cta: "Try Balls N'Brains — 365-Day Guarantee",
  stats: [
    ['gift', '44% Off For Life'],
    ['truck', 'Free Shipping'],
    ['lock', '365-Day Guarantee'],
  ],
};

export const closing = {
  title: 'Two Mornings From Here',
  items: [
    '**Tomorrow morning, option one.** Same mug, same 310mg, same spike, same 2 p.m. wall. In twelve months, another bloodwork, another "still in normal range," another year of calling it age.',
    '**Tomorrow morning, option two.** Same mug, same time, same taste. Different cup. Ninety days to find out, and 365 days to change your mind.',
    'One of those costs you a year. The other costs you nothing if we\'re wrong.',
  ],
  cta: 'Claim Your 44% Discount Now',
  ps: [
    '**P.S.** The guarantee is 365 days because the real change is a 90-day story. A 30-day guarantee would expire before you had the answer. Use the year.',
    '**P.P.S.** Cancelling is one click inside your account. Worth checking before you subscribe to anything in this category, including us.',
  ],
};

// Comentários do doc; tempos como no HTML do pacote.
// Tom de homem mais velho escrevendo (PDF de correções).
export const comments = [
  {
    name: 'Gary H.',
    avatar: avGary,
    text: 'Anybody else switch over to the mushroom coffee to fix this and end up WORSE?? On my second bag and this article is describing me exactly. 64 years old.',
    time: '1d',
    replies: [
      {
        name: 'Nick R.',
        avatar: avNick,
        text: "Gary I'm on month 3 now. The energy is not the wired kind, it is just there. My wife noticed I was back at the gym before I said anything to her.",
        time: '1d',
      },
      {
        name: 'Steve M.',
        avatar: avSteve,
        text: "Was on TRT for a year and hated all the clinic visits. Not saying this replaces it but the cortisol side is way better and I actually SLEEP through the night now.",
        time: '5h',
      },
    ],
  },
  {
    name: 'Dave L.',
    avatar: avDave,
    text: 'That 310mg number got me... I have been getting a large Starbucks before breakfast every morning for 6 years now.',
    time: '1d',
    replies: [
      {
        name: 'Mike C.',
        avatar: avMike,
        text: 'Same here Dave. Had a headache for about 3 days coming off the regular stuff and then it was just better. Wish I did it sooner.',
        time: '1d',
      },
    ],
  },
  { name: 'Tom P.', avatar: avTom, text: "The 365 days is the whole reason I am ordering. At my age you learn to read the fine print... no way to lose on this one.", time: '2d' },
  {
    name: 'Raj H.',
    avatar: avRaj,
    text: 'I am 61. Got the same "normal range" story from my Dr. as the fella in the article. 10 weeks in and the drive is back. Never thought I would type that in a comment section!',
    time: '2d',
  },
  {
    name: 'James F.',
    avatar: avJames,
    text: 'Cancelled the other brand after I read about the NAD business. Took me 3 emails and a phone call!! This one has the cancel button right there in your account. Good enough for me.',
    time: '5h',
  },
];

export const footer = {
  tagline: 'Your Entire Testosterone Stack. One Scoop. One Coffee.',
  links: ['Terms of Service', 'Privacy Policy', 'Contact', 'Refund Policy'],
  company: 'BNB Health Inc. 2026',
  legal:
    'Statements have not been evaluated by the Food and Drug Administration. These products are not intended to diagnose, treat, cure, or prevent any disease. This is an advertorial. Individual results may vary.',
};
