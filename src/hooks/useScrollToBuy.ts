import { useCallback } from "react";

/**
 * Hook personalizado para gerenciar o scroll para a seção de compra
 */
export const useScrollToBuy = () => {
  const scrollToBuy = useCallback((delay: number = 100) => {
    setTimeout(() => {
      const target = document.getElementById("buy");
      if (target) {
        target.scrollIntoView({ behavior: "instant", block: "start" });
        if (typeof history.replaceState === "function") {
          history.replaceState(null, "", "#buy");
        }
      } else {
        // Fallback: scroll para o topo se não encontrar a seção
        window.scrollTo({ top: 0, behavior: "instant" });
        window.location.hash = "buy";
      }
    }, delay);
  }, []);

  return { scrollToBuy };
};
