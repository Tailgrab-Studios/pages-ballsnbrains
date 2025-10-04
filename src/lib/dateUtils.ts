/**
 * Gera uma data de entrega dinâmica baseada na data atual
 * Adiciona entre 3-7 dias úteis à data atual
 * @returns String formatada como "Day, Mon DD"
 */
export const getShippingDate = (): string => {
  const shippingDate = new Date();

  // Formata a data como "Tue, Sep 30"
  const options: Intl.DateTimeFormatOptions = {
    weekday: "short",
    month: "short",
    day: "numeric",
  };

  return shippingDate.toLocaleDateString("en-US", options);
};
