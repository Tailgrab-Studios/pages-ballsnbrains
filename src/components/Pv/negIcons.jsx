// 2.12 — ícones da linha de negativas. Traço fino, cada um cortado por uma diagonal.
const mushroomCap = (d) => (
  <>
    <path d={d} />
    <path d="M10 13.5v5.2c0 .9.9 1.6 2 1.6s2-.7 2-1.6v-5.2" />
  </>
);

const glyphs = {
  // Turkey Tail: leque em camadas
  turkeyTail: (
    <>
      <path d="M12 18.5 4 11a9 9 0 0 1 16 0z" />
      <path d="M12 18.5 6.8 12.2a6 6 0 0 1 10.4 0z" />
      <path d="M12 18.5 9.4 13.6a3 3 0 0 1 5.2 0z" />
    </>
  ),
  // Shiitake: chapéu largo e baixo
  shiitake: mushroomCap('M3.5 13.5c0-4.2 3.8-7 8.5-7s8.5 2.8 8.5 7z'),
  // King Trumpet: chapéu pequeno, talo grosso e comprido
  kingTrumpet: (
    <>
      <path d="M7.5 8.5c0-2.3 2-4 4.5-4s4.5 1.7 4.5 4z" />
      <path d="M9.5 8.5v10.3c0 .9 1.1 1.7 2.5 1.7s2.5-.8 2.5-1.7V8.5" />
    </>
  ),
  // Açúcar: cubos
  sugar: (
    <>
      <path d="M4 12.5 8.5 10l4.5 2.5v5L8.5 20 4 17.5z" />
      <path d="M11 7.5 15.5 5 20 7.5v5l-4.5 2.5L11 12.5" />
      <path d="M4 12.5 8.5 15l4.5-2.5M8.5 15v5M11 7.5l4.5 2.5L20 7.5M15.5 10v5" />
    </>
  ),
  // Micélio em grão: grãos de arroz
  grain: (
    <>
      <ellipse cx="8" cy="8" rx="1.8" ry="3.2" transform="rotate(-30 8 8)" />
      <ellipse cx="15.5" cy="7.5" rx="1.8" ry="3.2" transform="rotate(25 15.5 7.5)" />
      <ellipse cx="7.5" cy="16" rx="1.8" ry="3.2" transform="rotate(20 7.5 16)" />
      <ellipse cx="15.5" cy="16" rx="1.8" ry="3.2" transform="rotate(-35 15.5 16)" />
    </>
  ),
  // Hormônio sintético: seringa
  syringe: (
    <>
      <path d="m14.5 4.5 5 5M17 7l-9.5 9.5-3 .5.5-3L14.5 4.5" />
      <path d="m10 11 1.5 1.5M12.5 8.5 14 10M4.5 19.5 6 18" />
    </>
  ),
  // Receita: prancheta com Rx
  prescription: (
    <>
      <rect x="5" y="4" width="14" height="17" rx="2" />
      <path d="M9.5 8.5v6M9.5 8.5h2.3a1.7 1.7 0 0 1 0 3.4H9.5M11.4 11.9l3.6 3.6M15 11.9l-3.6 3.6" />
    </>
  ),
  // Contrato: documento com linhas e assinatura
  contract: (
    <>
      <path d="M14 3.5H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.5z" />
      <path d="M14 3.5v5h5M8.5 12h7M8.5 15h4.5M8.5 18c1-.9 1.8-.9 2.5 0s1.5.9 2.5 0" />
    </>
  ),
};

export const NegIcon = ({ name, size = 40 }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth={1.4}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    {glyphs[name]}
    <path d="M3 3l18 18" strokeWidth={1.8} />
  </svg>
);
