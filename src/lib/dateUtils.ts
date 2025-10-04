/**
 * Gera uma data de entrega dinâmica baseada na data atual
 * Adiciona entre 3-7 dias úteis à data atual
 * @returns String formatada como "Day, Mon DD"
 */
export const getShippingDate = (): string => {
  const today = new Date();
  
  // Adiciona entre 3-7 dias úteis (randomizado para parecer mais realista)
  const daysToAdd = Math.floor(Math.random() * 5) + 3; // 3 a 7 dias
  
  // Calcula a data de entrega
  const shippingDate = new Date(today);
  let addedDays = 0;
  
  while (addedDays < daysToAdd) {
    shippingDate.setDate(shippingDate.getDate() + 1);
    
    // Pula fins de semana (sábado = 6, domingo = 0)
    const dayOfWeek = shippingDate.getDay();
    if (dayOfWeek !== 0 && dayOfWeek !== 6) {
      addedDays++;
    }
  }
  
  // Formata a data como "Tue, Sep 30"
  const options: Intl.DateTimeFormatOptions = {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  };
  
  return shippingDate.toLocaleDateString('en-US', options);
};