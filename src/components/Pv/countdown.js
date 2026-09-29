import { useEffect, useState } from 'react';

// Contador sem dias (spec 2.2: "é o que faz parecer que acaba hoje"): 19min46s a partir
// da primeira visita, igual à referência. Guarda o deadline pra não resetar a cada reload;
// quando zera, a próxima visita começa um novo.
const DURATION = (19 * 60 + 46) * 1000;
const STORAGE_KEY = 'adv12-deadline';

const getDeadline = () => {
  const fresh = Date.now() + DURATION;
  try {
    const saved = Number(localStorage.getItem(STORAGE_KEY));
    if (saved > Date.now()) return saved;
    localStorage.setItem(STORAGE_KEY, String(fresh));
  } catch {
    // storage bloqueado: segue com deadline em memória
  }
  return fresh;
};

// Pré-render: servidor e 1º render do cliente mostram a duração cheia; o deadline real
// só é lido depois do mount pra não divergir no hydrate. Topbar e CTAs leem o mesmo storage,
// então marcam o mesmo tempo.
export const useCountdown = () => {
  const [deadline, setDeadline] = useState(null);
  const [now, setNow] = useState(0);
  useEffect(() => {
    setDeadline(getDeadline());
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = deadline === null ? DURATION : Math.max(0, deadline - now);
  return {
    hrs: Math.floor(diff / 36e5),
    min: Math.floor((diff % 36e5) / 6e4),
    sec: Math.floor((diff % 6e4) / 1e3),
  };
};

export const pad = (n) => String(n).padStart(2, '0');
