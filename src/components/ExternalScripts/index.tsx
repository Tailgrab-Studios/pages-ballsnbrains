import { useEffect, useState } from "react";
import LiveChat from "./LiveChat";
import Clarity from "./Clarity";

// Exportando componentes individualmente
export { LiveChat, Clarity };

// Componente para scripts que devem ser carregados no head
export const HeadScripts = () => {
  const [load, setLoad] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(() => setLoad(true), { timeout: 2000 });
    } else {
      const id = window.setTimeout(() => setLoad(true), 2000);
      return () => window.clearTimeout(id);
    }
  }, []);

  return load ? <Clarity /> : null;
};

// Componente para scripts que devem ser carregados no body
export const BodyScripts = () => {
  const [load, setLoad] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    let done = false;
    const trigger = () => {
      if (done) return;
      done = true;
      setLoad(true);
      window.removeEventListener("scroll", trigger);
      window.removeEventListener("pointerdown", trigger);
      window.removeEventListener("keydown", trigger);
    };
    window.addEventListener("scroll", trigger, { once: true, passive: true });
    window.addEventListener("pointerdown", trigger, { once: true });
    window.addEventListener("keydown", trigger, { once: true });
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(trigger, { timeout: 4000 });
    } else {
      const id = window.setTimeout(trigger, 4000);
      return () => window.clearTimeout(id);
    }
  }, []);

  return load ? <LiveChat /> : null;
};
