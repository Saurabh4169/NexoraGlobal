import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, Users, Info } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import { fadeInUp, viewportOnce } from '../../animations/variants';
import { COUNTRIES } from '../../data/countries';
import {
  CURRENCIES,
  EMPLOYMENT_MODELS,
  calculateEmploymentCost,
  calculateContractorPayout,
  formatMoney,
} from '../../utils/costCalculator';

export default function CostCalculatorsSection() {
  const [tab, setTab] = useState('employee');
  const [countryCode, setCountryCode] = useState('DE');
  const [model, setModel] = useState('eor');
  const [currency, setCurrency] = useState('USD');
  const [monthlySalary, setMonthlySalary] = useState(6000);
  const [invoiceAmount, setInvoiceAmount] = useState(5000);

  const country = useMemo(
    () => COUNTRIES.find((c) => c.code === countryCode) || COUNTRIES[0],
    [countryCode]
  );

  const employmentResult = useMemo(
    () => calculateEmploymentCost({ monthlySalary, currency, country, model }),
    [monthlySalary, currency, country, model]
  );

  const contractorResult = useMemo(
    () => calculateContractorPayout({ invoiceAmount, currency }),
    [invoiceAmount, currency]
  );

  return (
    <section id="calculators" className="py-20 sm:py-28 bg-[#F7F9FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Interactive Estimators"
          title="Know Your Global Hiring Costs Before You Hire."
          description="Model illustrative employer burdens, statutory reserves, and contractor payouts in seconds."
        />

        {/* Mode Tabs with Smooth Shared Layout Pill */}
        <div className="mt-10 flex justify-center">
          <div className="inline-flex p-1.5 rounded-2xl bg-white border border-[#E7EBF2] shadow-xs">
            <button
              type="button"
              onClick={() => setTab('employee')}
              className={`relative inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                tab === 'employee' ? 'text-white' : 'text-[#697586] hover:text-[#101B2D]'
              }`}
            >
              {tab === 'employee' && (
                <motion.span
                  layoutId="calcTabPill"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-xl bg-[#625BFF] shadow-sm"
                />
              )}
              <Calculator className="w-4 h-4 relative z-10" />
              <span className="relative z-10">Employee Cost Calculator</span>
            </button>
            <button
              type="button"
              onClick={() => setTab('contractor')}
              className={`relative inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                tab === 'contractor' ? 'text-white' : 'text-[#697586] hover:text-[#101B2D]'
              }`}
            >
              {tab === 'contractor' && (
                <motion.span
                  layoutId="calcTabPill"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-xl bg-[#625BFF] shadow-sm"
                />
              )}
              <Users className="w-4 h-4 relative z-10" />
              <span className="relative z-10">Contractor Payout</span>
            </button>
          </div>
        </div>

        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-10 max-w-5xl mx-auto rounded-3xl bg-white border border-[#E7EBF2] shadow-xl shadow-[#101B2D]/6 overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Inputs Column */}
            <div className="lg:col-span-6 p-6 sm:p-8 space-y-5">
              {tab === 'employee' ? (
                <>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#697586] mb-2">
                      Country
                    </label>
                    <select
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      className="w-full rounded-xl border border-[#E7EBF2] bg-[#F7F9FC] px-4 py-3 text-sm font-medium text-[#101B2D] focus:outline-none focus:ring-2 focus:ring-[#625BFF]"
                    >
                      {COUNTRIES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.flag} {c.name} ({c.region})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#697586] mb-2">
                      Employment Model
                    </label>
                    <select
                      value={model}
                      onChange={(e) => setModel(e.target.value)}
                      className="w-full rounded-xl border border-[#E7EBF2] bg-[#F7F9FC] px-4 py-3 text-sm font-medium text-[#101B2D] focus:outline-none focus:ring-2 focus:ring-[#625BFF]"
                    >
                      {Object.values(EMPLOYMENT_MODELS).map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#697586] mb-2">
                        Monthly Gross Salary
                      </label>
                      <input
                        type="number"
                        min={500}
                        step={100}
                        value={monthlySalary}
                        onChange={(e) => setMonthlySalary(Math.max(0, Number(e.target.value)))}
                        className="w-full rounded-xl border border-[#E7EBF2] bg-[#F7F9FC] px-4 py-3 text-sm font-semibold text-[#101B2D] focus:outline-none focus:ring-2 focus:ring-[#625BFF]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#697586] mb-2">
                        Currency
                      </label>
                      <select
                        value={currency}
                        onChange={(e) => setCurrency(e.target.value)}
                        className="w-full rounded-xl border border-[#E7EBF2] bg-[#F7F9FC] px-3 py-3 text-sm font-medium text-[#101B2D] focus:outline-none focus:ring-2 focus:ring-[#625BFF]"
                      >
                        {Object.keys(CURRENCIES).map((code) => (
                          <option key={code} value={code}>
                            {code}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#697586] mb-2">
                      Monthly Contractor Invoice
                    </label>
                    <input
                      type="number"
                      min={100}
                      step={100}
                      value={invoiceAmount}
                      onChange={(e) => setInvoiceAmount(Math.max(0, Number(e.target.value)))}
                      className="w-full rounded-xl border border-[#E7EBF2] bg-[#F7F9FC] px-4 py-3 text-sm font-semibold text-[#101B2D] focus:outline-none focus:ring-2 focus:ring-[#625BFF]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#697586] mb-2">
                      Invoice Currency
                    </label>
                    <select
                      value={currency}
                      onChange={(e) => setCurrency(e.target.value)}
                      className="w-full rounded-xl border border-[#E7EBF2] bg-[#F7F9FC] px-4 py-3 text-sm font-medium text-[#101B2D] focus:outline-none focus:ring-2 focus:ring-[#625BFF]"
                    >
                      {Object.keys(CURRENCIES).map((code) => (
                        <option key={code} value={code}>
                          {CURRENCIES[code].label}
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              )}

              <div className="rounded-xl bg-[#F7F9FC] border border-[#E7EBF2] p-3.5 flex items-start gap-2.5 text-xs text-[#697586]">
                <Info className="w-4 h-4 text-[#625BFF] shrink-0 mt-0.5" />
                <span>
                  Illustrative demo estimates only. Actual statutory taxes, FX spreads, and
                  commercial fees vary by jurisdiction and agreement.
                </span>
              </div>
            </div>

            {/* Results Column */}
            <div className="lg:col-span-6 bg-[#101B2D] text-white p-6 sm:p-8 flex flex-col justify-between">
              {tab === 'employee' ? (
                <>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#A8D8FF]">
                      Estimated Monthly Total ({country.flag} {country.name})
                    </p>
                    <p className="text-4xl sm:text-5xl font-extrabold mt-2 tracking-tight">
                      {formatMoney(employmentResult.monthlyTotal, currency)}
                    </p>
                    <p className="text-sm text-slate-300 mt-1">
                      Annual estimate: {formatMoney(employmentResult.annualTotal, currency)} ·{' '}
                      <span className="text-[#A8D8FF]">
                        +{employmentResult.effectiveBurdenPercent}% overhead
                      </span>
                    </p>
                  </div>

                  <div className="mt-8 space-y-3 border-t border-white/10 pt-5 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-300">Gross Salary</span>
                      <span className="font-semibold">{formatMoney(employmentResult.grossSalary, currency)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">Est. Employer Taxes</span>
                      <span className="font-semibold">{formatMoney(employmentResult.employerTaxes, currency)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">Estimated Benefits</span>
                      <span className="font-semibold">{formatMoney(employmentResult.benefits, currency)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">Statutory Reserve</span>
                      <span className="font-semibold">{formatMoney(employmentResult.statutoryReserve, currency)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">Platform Fee (Demo)</span>
                      <span className="font-semibold">{formatMoney(employmentResult.platformFee, currency)}</span>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#A8D8FF]">
                      Estimated Net Contractor Payout
                    </p>
                    <p className="text-4xl sm:text-5xl font-extrabold mt-2 tracking-tight">
                      {formatMoney(contractorResult.netPayout, currency)}
                    </p>
                    <p className="text-sm text-slate-300 mt-1">
                      Annual net estimate: {formatMoney(contractorResult.annualNet, currency)}
                    </p>
                  </div>

                  <div className="mt-8 space-y-3 border-t border-white/10 pt-5 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-300">Gross Invoice Amount</span>
                      <span className="font-semibold">{formatMoney(contractorResult.invoiceAmount, currency)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">Illustrative FX Spread (0.6%)</span>
                      <span className="font-semibold">-{formatMoney(contractorResult.fxFee, currency)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">Estimated Transfer Fee</span>
                      <span className="font-semibold">-{formatMoney(contractorResult.transferFee, currency)}</span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
