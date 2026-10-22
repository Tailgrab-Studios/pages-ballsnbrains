// Imagens responsivas (640/800/960/1280). PV-XX: artes do ADV11 — PV-01/03/04/07/10 vieram
// em 4:3 (1280×960, new-assets); as demais seguem quadradas (1280×1280). As fotos reais do PDF
// de correções (real-*, aromatase-meter — sem o prefixo PV-) também são 4:3.
const pvFiles = import.meta.glob('../../assets/adv11/pv/*.webp', { eager: true, import: 'default' });
const PV_WIDE = new Set(['PV-01', 'PV-03', 'PV-04', 'PV-07', 'PV-10']);

export const pv = (name, alt) => {
  const url = (w) => pvFiles[`../../assets/adv11/pv/${name}-${w}.webp`];
  return {
    src: url(960),
    srcSet: [640, 800, 960, 1280].map((w) => `${url(w)} ${w}w`).join(', '),
    w: 1280,
    h: PV_WIDE.has(name) || !name.startsWith('PV-') ? 960 : 1280,
    alt,
  };
};

// Fotos das páginas antigas (src/assets/images) reduzidas pra 640/960 em src/assets/adv12.
const advFiles = import.meta.glob('../../assets/adv12/*.webp', { eager: true, import: 'default' });

export const photo = (name, alt, w, h) => {
  const url = (size) => advFiles[`../../assets/adv12/${name}-${size}.webp`];
  return {
    src: url(960),
    // O arquivo -960 de foto retrato tem a largura original (896): descritor com a largura real.
    srcSet: [640, 960].map((size) => `${url(size)} ${Math.min(size, w)}w`).join(', '),
    w,
    h,
    alt,
  };
};

// Prints (exame, página do NAD): webp na largura em que aparecem (1x) e em 2x, sem moldura nem corte,
// pra dar pra ler. `mobile` = captura da versão mobile da página (texto legível no celular), em 1x–3x.
const printFiles = import.meta.glob('../../assets/prints/*.webp', { eager: true, import: 'default' });
const printSet = (name, w, scales) =>
  scales.map((x) => `${printFiles[`../../assets/prints/${name}-${w * x}.webp`]} ${w * x}w`).join(', ');

export const print = (name, alt, [w, h], mobile) => ({
  src: printFiles[`../../assets/prints/${name}-${w}.webp`],
  srcSet: printSet(name, w, [1, 2]),
  w,
  h,
  alt,
  mobile: mobile && { srcSet: printSet(`${name}-m`, mobile[0], [1, 2, 3]), w: mobile[0], h: mobile[1] },
});
