/**
 * Calculates the discount percentage based on the original price and the current price.
 * 
 * @param originalPrice - The original price of the product
 * @param price - The current discounted price
 * @returns The discount percentage rounded to the nearest integer
 */
export const calculateDiscount = (originalPrice: number, price: number): number => {
  if (originalPrice <= 0 || price < 0) return 0;
  if (price >= originalPrice) return 0;
  
  const discount = ((originalPrice - price) / originalPrice) * 100;
  return Math.round(discount);
};

/**
 * Formats a number as a currency string.
 * 
 * @param value - The number to format
 * @param currency - The currency code (default: 'USD')
 * @param locale - The locale to use (default: 'en-US')
 * @returns Formatted currency string
 */
export const formatCurrency = (value: number, currency: string = 'USD', locale: string = 'en-US'): string => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};
