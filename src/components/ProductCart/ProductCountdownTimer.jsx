import React from "react";
import PropTypes from "prop-types";

/**
 * ProductCountdownTimer - Countdown exclusivo para ProductCard
 *
 * Regras de negócio específicas:
 * - Duração configurável (padrão: 15 minutos)
 * - Cada card tem seu próprio storage key único
 * - Reseta ao expirar
 * - Display em HH:MM:SS
 * - Callback ao expirar (opcional)
 *
 * Props:
 *  - durationSeconds?: number (padrão: 15 * 60 = 900s)
 *  - cardId?: string (para criar storage key único)
 *  - onComplete?: () => void
 */
const ProductCountdownTimer = ({
  durationSeconds = 15 * 60,
  cardId = "default",
  onComplete,
}) => {
  const [timeLeft, setTimeLeft] = React.useState(0);
  const storageKey = `product_countdown_${cardId}`;

  React.useEffect(() => {
    try {
      const now = Date.now();
      let targetTime = null;

      // Tenta recuperar o tempo alvo do localStorage
      if (typeof window !== "undefined") {
        const stored = window.localStorage.getItem(storageKey);
        if (stored) {
          const parsedTime = parseInt(stored, 10);
          if (!Number.isNaN(parsedTime) && parsedTime > now) {
            targetTime = parsedTime;
          }
        }
      }

      // Se não houver um tempo válido, cria um novo
      if (!targetTime) {
        targetTime = now + durationSeconds * 1000;
        if (typeof window !== "undefined") {
          window.localStorage.setItem(storageKey, String(targetTime));
        }
      }

      // Função para atualizar o timer
      const updateTimer = () => {
        const remaining = Math.max(0, targetTime - Date.now());
        const secondsLeft = Math.floor(remaining / 1000);
        setTimeLeft(secondsLeft);

        // Se o tempo expirou
        if (secondsLeft === 0) {
          if (typeof window !== "undefined") {
            window.localStorage.removeItem(storageKey);
          }
          if (onComplete) {
            onComplete();
          }
        }
      };

      updateTimer();
      const interval = setInterval(updateTimer, 1000);

      return () => clearInterval(interval);
    } catch (error) {
      console.error("Erro no ProductCountdownTimer:", error);
      // Fallback: simples contagem regressiva
      let remaining = durationSeconds;
      setTimeLeft(remaining);

      const interval = setInterval(() => {
        remaining = Math.max(0, remaining - 1);
        setTimeLeft(remaining);

        if (remaining === 0 && onComplete) {
          onComplete();
        }
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [durationSeconds, cardId, onComplete, storageKey]);

  // Formata para HH:MM:SS
  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  const pad = (num) => String(num).padStart(2, "0");

  return (
    <span className="font-mono font-black tracking-tight">
      {pad(hours)}:{pad(minutes)}:{pad(seconds)}
    </span>
  );
};

ProductCountdownTimer.propTypes = {
  durationSeconds: PropTypes.number,
  cardId: PropTypes.string,
  onComplete: PropTypes.func,
};

ProductCountdownTimer.defaultProps = {
  durationSeconds: 15 * 60,
  cardId: "default",
  onComplete: null,
};

export default ProductCountdownTimer;
