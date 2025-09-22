// Para importações padrão: import Image from '...'
declare module "*&imagetools" {
  /**
   * O objeto de metadados exportado.
   */
  const out:
    | import("vite-imagetools").OutputMetadata
    | import("vite-imagetools").OutputMetadata[];
  export default out;
}

// Para quando você usa o parâmetro `as=metadata`: import { src, width, ... } from '...'
declare module "*&as=metadata" {
  /**
   * O objeto de metadados exportado.
   */
  const out: import("vite-imagetools").OutputMetadata;
  export default out;
}
