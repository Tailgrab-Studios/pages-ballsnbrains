import { describe, it, expect } from 'vitest';
import { calculateDiscount, formatCurrency } from './productUtils';

describe('productUtils', () => {
  describe('calculateDiscount', () => {
    it('should calculate discount correctly', () => {
      expect(calculateDiscount(100, 80)).toBe(20);
      expect(calculateDiscount(100, 50)).toBe(50);
      expect(calculateDiscount(200, 150)).toBe(25);
    });

    it('should round to nearest integer', () => {
      expect(calculateDiscount(100, 66.6)).toBe(33); // 33.4 -> 33
      expect(calculateDiscount(100, 66.4)).toBe(34); // 33.6 -> 34
    });

    it('should return 0 if price is greater than or equal to original price', () => {
      expect(calculateDiscount(100, 100)).toBe(0);
      expect(calculateDiscount(100, 120)).toBe(0);
    });

    it('should handle invalid inputs gracefully', () => {
      expect(calculateDiscount(0, 100)).toBe(0);
      expect(calculateDiscount(-100, 50)).toBe(0);
    });
  });

  describe('formatCurrency', () => {
    it('should format USD correctly', () => {
      expect(formatCurrency(100)).toBe('$100');
      expect(formatCurrency(1234.56)).toBe('$1,235'); // Rounds by default with maxFractionDigits: 0
    });
  });
});
