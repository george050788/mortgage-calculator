const form = document.getElementById('mortgage-form');
const resultSection = document.getElementById('result');
const loanAmountOut = document.getElementById('loanAmountOut');
const piOut = document.getElementById('piOut');
const totalOut = document.getElementById('totalOut');

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 });

function calculateMonthlyPI(loanAmount, annualRatePct, years) {
  const monthlyRate = annualRatePct / 100 / 12;
  const totalPayments = years * 12;
  if (monthlyRate === 0) return loanAmount / totalPayments;
  const factor = (1 + monthlyRate) ** totalPayments;
  return (loanAmount * monthlyRate * factor) / (factor - 1);
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const homePrice = Number(document.getElementById('homePrice').value);
  const downPayment = Number(document.getElementById('downPayment').value);
  const annualRate = Number(document.getElementById('annualRate').value);
  const loanTerm = Number(document.getElementById('loanTerm').value);
  const propertyTax = Number(document.getElementById('propertyTax').value || 0);
  const homeInsurance = Number(document.getElementById('homeInsurance').value || 0);
  const hoa = Number(document.getElementById('hoa').value || 0);

  const loanAmount = homePrice - downPayment;
  if (loanAmount <= 0 || loanTerm <= 0) {
    alert('Please ensure home price is greater than down payment and loan term is valid.');
    return;
  }

  const monthlyPI = calculateMonthlyPI(loanAmount, annualRate, loanTerm);
  const totalMonthly = monthlyPI + propertyTax / 12 + homeInsurance / 12 + hoa;

  loanAmountOut.textContent = currency.format(loanAmount);
  piOut.textContent = currency.format(monthlyPI);
  totalOut.textContent = currency.format(totalMonthly);
  resultSection.classList.remove('hidden');
});
