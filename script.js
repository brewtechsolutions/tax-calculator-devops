/*
 * script.js
 * Wires the Tax Calculator form to the calculation logic in taxCalculator.js.
 */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var form = document.getElementById('tax-form');
    var incomeInput = document.getElementById('income');
    var rateInput = document.getElementById('taxRate');
    var resultValue = document.getElementById('resultValue');
    var errorBox = document.getElementById('error');
    var resetBtn = document.getElementById('resetBtn');

    function showError(message) {
      errorBox.textContent = message;
      errorBox.hidden = false;
    }

    function clearError() {
      errorBox.textContent = '';
      errorBox.hidden = true;
    }

    function render(amount) {
      resultValue.textContent = TaxCalculator.formatCurrency(amount);
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      clearError();

      var income = TaxCalculator.toNumber(incomeInput.value);
      var rate = TaxCalculator.toNumber(rateInput.value);

      if (!isFinite(income) || income < 0) {
        showError('Please enter a valid income.');
        render(0);
        return;
      }
      if (!isFinite(rate) || rate < 0) {
        showError('Please enter a valid tax rate.');
        render(0);
        return;
      }

      render(TaxCalculator.calculateTax(income, rate));
    });

    resetBtn.addEventListener('click', function () {
      form.reset();
      clearError();
      render(0);
    });
  });
})();
