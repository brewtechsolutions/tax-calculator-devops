/*
 * taxCalculator.js
 *
 * Pure tax calculation logic for the Tax Calculator app.
 * The logic is deliberately kept free of DOM access so it can be unit tested
 * with Jasmine (see spec/taxCalculatorSpec.js).
 */
(function (globalScope) {
  'use strict';

  var DEFAULT_TAX_RATE = 20;

  /**
   * Coerce a user supplied value into a number.
   * Accepts numbers and numeric strings (commas and surrounding space allowed).
   * Returns NaN for anything that is not a number.
   */
  function toNumber(value) {
    if (typeof value === 'number') {
      return value;
    }
    if (typeof value === 'string') {
      var trimmed = value.trim().replace(/,/g, '');
      if (trimmed === '') {
        return NaN;
      }
      return Number(trimmed);
    }
    return NaN;
  }

  /**
   * Calculate the tax owed.
   *
   * @param {number|string} income   taxable income
   * @param {number|string} [taxRate] tax rate as a percentage; defaults to 20
   * @returns {number} the tax amount rounded to 2 decimal places, 0 for a
   *                   non-positive income, or NaN for invalid input
   */
  function calculateTax(income, taxRate) {
    var numericIncome = toNumber(income);
    var rate = (taxRate === undefined || taxRate === null || taxRate === '')
      ? DEFAULT_TAX_RATE
      : toNumber(taxRate);

    if (!isFinite(numericIncome) || !isFinite(rate)) {
      return NaN;
    }
    if (numericIncome <= 0 || rate <= 0) {
      return 0;
    }
    return roundToCents(numericIncome * rate / 100);
  }

  /**
   * Round a number to 2 decimal places.
   */
  function roundToCents(value) {
    return Math.round((value + Number.EPSILON) * 100) / 100;
  }

  /**
   * Format a number as a US dollar amount, e.g. 1234.5 -> $1,234.50
   */
  function formatCurrency(value) {
    var numeric = toNumber(value);
    if (!isFinite(numeric)) {
      return '$0.00';
    }
    return numeric.toLocaleString('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  }

  var TaxCalculator = {
    DEFAULT_TAX_RATE: DEFAULT_TAX_RATE,
    calculateTax: calculateTax,
    formatCurrency: formatCurrency,
    roundToCents: roundToCents,
    toNumber: toNumber
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TaxCalculator;
  }
  if (typeof globalScope !== 'undefined') {
    globalScope.TaxCalculator = TaxCalculator;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
