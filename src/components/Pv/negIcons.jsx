import { useId } from 'react';

// Ícones da linha de negativas: placa de "proibido" (círculo + diagonal) com o desenho no meio.
// O desenho é recortado em volta da diagonal (máscara), pra barra não embolar com o traço.
// Desenhos numa grade de 24, centralizados dentro do círculo.
const glyphs = {
  // Turkey Tail: leque com faixas concêntricas
  turkeyTail: (
    <>
      <path d="M12 19.5 3.6 12.6c-.4-1.6.7-2.8 2.1-2.6-.2-1.6 1.1-2.7 2.6-2.2.3-1.5 1.8-2.3 3.1-1.5 1.3-.8 2.8 0 3.1 1.5 1.5-.5 2.8.6 2.6 2.2 1.4-.2 2.5 1 2.1 2.6z" />
      <path d="M6.8 13.6a7 7 0 0 1 10.4 0" />
      <path d="M9.3 16.1a3.8 3.8 0 0 1 5.4 0" />
    </>
  ),
  // Shiitake: chapéu largo com pintas, talo curto
  shiitake: (
    <>
      <path d="M3.5 12.5C3.5 8 7.3 5 12 5s8.5 3 8.5 7.5z" />
      <path d="M10.2 12.5 9.8 18.6c0 .8 1 1.4 2.2 1.4s2.2-.6 2.2-1.4l-.4-6.1" />
      <circle cx="8.6" cy="9.4" r=".7" fill="currentColor" stroke="none" />
      <circle cx="12.6" cy="7.8" r=".7" fill="currentColor" stroke="none" />
      <circle cx="15.8" cy="10" r=".7" fill="currentColor" stroke="none" />
    </>
  ),
  // King Trumpet: chapéu pequeno, talo grosso e comprido
  kingTrumpet: (
    <>
      <path d="M7.6 8.4C7.6 6 9.6 4.4 12 4.4s4.4 1.6 4.4 4z" />
      <path d="M9.7 8.4c-.5 3.6-.6 7.2-.2 10.1.2 1.2 1.2 1.9 2.5 1.9s2.3-.7 2.5-1.9c.4-2.9.3-6.5-.2-10.1" />
    </>
  ),
  // Açúcar: cubo
  sugar: (
    <>
      <path d="M12 4.5 19 8.5v7L12 19.5 5 15.5v-7z" />
      <path d="M5 8.5l7 4 7-4M12 12.5v7" />
    </>
  ),
  // Micélio em grão: espiga
  grain: (
    <>
      <path d="M12 21V6" />
      <path d="M12 6c-1.2-1-1.2-2.4 0-3.4 1.2 1 1.2 2.4 0 3.4z" />
      <path d="M12 10.5c-2.4.2-3.8-1-4-3 2.4-.2 3.8 1 4 3zM12 10.5c2.4.2 3.8-1 4-3-2.4-.2-3.8 1-4 3z" />
      <path d="M12 15c-2.4.2-3.8-1-4-3 2.4-.2 3.8 1 4 3zM12 15c2.4.2 3.8-1 4-3-2.4-.2-3.8 1-4 3z" />
    </>
  ),
  // Hormônio sintético: seringa
  syringe: (
    <g transform="rotate(45 12 12)">
      <rect x="9.6" y="6.5" width="4.8" height="10" rx=".8" />
      <path d="M12 6.5V3.5M9.8 3.5h4.4M12 16.5v5M9.6 9.5h2M9.6 12h2M9.6 14.5h2" />
    </g>
  ),
  // Receita: folha com Rx
  prescription: (
    <>
      <rect x="5.5" y="3.5" width="13" height="17" rx="2" />
      <path d="M9 8v6.5M9 8h2.3a1.7 1.7 0 0 1 0 3.4H9M11 11.4l3.8 4.6M14.8 11.8 11.5 16" />
    </>
  ),
  // Contrato: documento dobrado com linhas e assinatura
  contract: (
    <>
      <path d="M14 3.5H7.5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V8z" />
      <path d="M14 3.5V8h4.5M8.5 11h7M8.5 13.8h5M8.5 17.4c.9-1 1.7-1 2.4 0s1.6 1 2.6 0" />
    </>
  ),
};

export const NegIcon = ({ name, size = 48 }) => {
  const mask = useId();
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <defs>
        <mask id={mask} maskUnits="userSpaceOnUse" x="0" y="0" width="48" height="48">
          <rect width="48" height="48" fill="#fff" />
          <path d="M9 9l30 30" stroke="#000" strokeWidth="4.4" />
        </mask>
      </defs>
      {/* máscara num grupo sem transform: o corte fica no espaço do ícone, alinhado com a diagonal */}
      <g mask={`url(#${mask})`}>
        <g transform="translate(8.4 8.4) scale(1.3)" strokeWidth="1.3">
          {glyphs[name]}
        </g>
      </g>
      <circle cx="24" cy="24" r="21.5" strokeWidth="2.2" />
      <path d="M8.8 8.8l30.4 30.4" strokeWidth="2.2" />
    </svg>
  );
};
