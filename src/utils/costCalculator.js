/**
 * Reusable illustrative cost calculation utilities for Nexora Global.
 * All rates and statutory burdens are illustrative demo estimates and
 * should be replaced with live compliance API data in production.
 */

export const CURRENCIES = {
  USD: { symbol: '$', rateFromUSD: 1, label: 'USD ($)' },
  EUR: { symbol: '€', rateFromUSD: 0.92, label: 'EUR (€)' },
  GBP: { symbol: '£', rateFromUSD: 0.79, label: 'GBP (£)' },
  CAD: { symbol: 'C$', rateFromUSD: 1.36, label: 'CAD (C$)' },
  SGD: { symbol: 'S$', rateFromUSD: 1.34, label: 'SGD (S$)' },
  AUD: { symbol: 'A$', rateFromUSD: 1.52, label: 'AUD (A$)' },
};

export const EMPLOYMENT_MODELS = {
  eor: { id: 'eor', label: 'Employer of Record (EOR)', platformFeeUSD: 499 },
  direct: { id: 'direct', label: 'Direct Entity Payroll', platformFeeUSD: 149 },
  contractor: { id: 'contractor', label: 'Global Contractor', platformFeeUSD: 49 },
};

export function formatMoney(amount, currencyCode = 'USD') {
  const meta = CURRENCIES[currencyCode] || CURRENCIES.USD;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currencyCode,
    maximumFractionDigits: 0,
  }).format(Number.isFinite(amount) ? amount : 0);
}

/**
 * Calculates illustrative monthly & annual employer cost.
 */
export function calculateEmploymentCost({
  monthlySalary = 6000,
  currency = 'USD',
  country,
  model = 'eor',
}) {
  const rate = CURRENCIES[currency]?.rateFromUSD || 1;
  const socialRate = country?.employerTaxRate ?? 0.14;
  const benefitsRate = country?.benefitsRate ?? 0.05;
  const statutoryRate = country?.statutoryReserveRate ?? 0.03;
  const platformFeeLocal = (EMPLOYMENT_MODELS[model]?.platformFeeUSD ?? 499) * rate;

  if (model === 'contractor') {
    const monthlyTotal = monthlySalary + platformFeeLocal;
    return {
      grossSalary: monthlySalary,
      employerTaxes: 0,
      benefits: 0,
      statutoryReserve: 0,
      platformFee: platformFeeLocal,
      monthlyTotal,
      annualTotal: monthlyTotal * 12,
      effectiveBurdenPercent: ((platformFeeLocal / Math.max(monthlySalary, 1)) * 100).toFixed(1),
    };
  }

  const employerTaxes = monthlySalary * socialRate;
  const benefits = monthlySalary * benefitsRate;
  const statutoryReserve = monthlySalary * statutoryRate;
  const monthlyTotal = monthlySalary + employerTaxes + benefits + statutoryReserve + platformFeeLocal;

  return {
    grossSalary: monthlySalary,
    employerTaxes,
    benefits,
    statutoryReserve,
    platformFee: platformFeeLocal,
    monthlyTotal,
    annualTotal: monthlyTotal * 12,
    effectiveBurdenPercent: (
      ((monthlyTotal - monthlySalary) / Math.max(monthlySalary, 1)) *
      100
    ).toFixed(1),
  };
}

/**
 * Calculates illustrative contractor payout breakdown.
 */
export function calculateContractorPayout({
  invoiceAmount = 5000,
  currency = 'USD',
  fxSpreadPercent = 0.6,
  paymentMethodFeeUSD = 15,
}) {
  const rate = CURRENCIES[currency]?.rateFromUSD || 1;
  const fxFee = invoiceAmount * (fxSpreadPercent / 100);
  const transferFee = paymentMethodFeeUSD * rate;
  const netPayout = Math.max(0, invoiceAmount - fxFee - transferFee);

  return {
    invoiceAmount,
    fxFee,
    transferFee,
    netPayout,
    annualGross: invoiceAmount * 12,
    annualNet: netPayout * 12,
  };
}
