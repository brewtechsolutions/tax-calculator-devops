/*
 * Jasmine specs for the Tax Calculator calculation logic.
 */
const TaxCalculator = require('../taxCalculator.js');

describe('TaxCalculator', () => {
  describe('calculateTax', () => {
    it('calculates the tax amount from an income and a tax rate', () => {
      expect(TaxCalculator.calculateTax(1000, 20)).toBe(200);
      expect(TaxCalculator.calculateTax(50000, 15)).toBe(7500);
    });

    it('converts string input into a number before calculating', () => {
      expect(TaxCalculator.calculateTax('1000', '20')).toBe(200);
      expect(TaxCalculator.calculateTax('50,000', '10')).toBe(5000);
    });

    it('returns zero tax when the income is zero', () => {
      expect(TaxCalculator.calculateTax(0, 20)).toBe(0);
    });

    it('returns zero tax when the income is negative', () => {
      expect(TaxCalculator.calculateTax(-500, 20)).toBe(0);
    });

    it('rounds the tax amount to two decimal places', () => {
      expect(TaxCalculator.calculateTax(1234.56, 7.5)).toBe(92.59);
    });

    it('uses the default tax rate of 20 percent when no rate is supplied', () => {
      expect(TaxCalculator.calculateTax(1000)).toBe(200);
      expect(TaxCalculator.calculateTax(1000, '')).toBe(200);
    });

    it('returns NaN when the inputs are not valid numbers', () => {
      expect(Number.isNaN(TaxCalculator.calculateTax('abc', 20))).toBe(true);
      expect(Number.isNaN(TaxCalculator.calculateTax(1000, 'ten'))).toBe(true);
    });
  });
});
