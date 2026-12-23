import React from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import Button from '../components/common/Button';
import FinalCTASection from '../components/sections/FinalCTASection';
import { pageTransition } from '../animations/variants';

const PLANS = [
  {
    name: 'Contractor Management',
    tagline: 'For teams onboarding and paying independent contractors globally.',
    priceLabel: 'Custom Quote',
    highlighted: false,
    features: [
      'Self-serve contractor onboarding',
      'Automated invoice generation & approval',
      'Batch multi-currency payouts',
      'Standardized contract templates',
      'Document vault & reporting',
    ],
  },
  {
    name: 'Employer of Record (EOR)',
    tagline: 'Hire full-time international employees without local legal entities.',
    priceLabel: 'Request Pricing',
    highlighted: true,
    features: [
      'Everything in Contractor Management',
      'Localized employment agreements',
      'Statutory tax & social contributions',
      'Localized benefits administration',
      'Dedicated onboarding guidance',
    ],
  },
  {
    name: 'Global Payroll & Enterprise',
    tagline: 'For organizations running multi-entity payroll and HR at scale.',
    priceLabel: 'Tailored Plan',
    highlighted: false,
    features: [
      'Unified multi-country payroll cycles',
      'Consolidated monthly billing',
      'Role-based access controls & approvals',
      'Executive workforce analytics',
      'API-ready integration architecture',
    ],
  },
];

export default function PricingPage() {
  return (
    <motion.div variants={pageTransition} initial="initial" animate="animate" exit="exit">
      <section className="py-16 sm:py-24 bg-[#F7F9FC] border-b border-[#E7EBF2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex px-3 py-1 rounded-full bg-[#625BFF]/10 text-[#625BFF] text-xs font-semibold uppercase tracking-wider mb-4">
            Transparent Packaging
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#101B2D] tracking-tight">
            Flexible Plans Built Around Your Global Team.
          </h1>
          <p className="mt-4 text-lg text-[#697586]">
            No hidden commercial fees published here—request tailored pricing based on your headcount,
            target countries, and hiring models.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-3xl p-8 flex flex-col justify-between border transition-all ${
                plan.highlighted
                  ? 'bg-[#101B2D] text-white border-[#101B2D] shadow-2xl shadow-[#101B2D]/18'
                  : 'bg-[#F7F9FC] text-[#172033] border-[#E7EBF2]'
              }`}
            >
              <div>
                {plan.highlighted && (
                  <span className="inline-block px-3 py-1 rounded-full bg-[#625BFF] text-white text-[11px] font-semibold mb-4">
                    Most Requested
                  </span>
                )}
                <h2 className={`text-2xl font-bold ${plan.highlighted ? 'text-white' : 'text-[#101B2D]'}`}>
                  {plan.name}
                </h2>
                <p className={`mt-2 text-sm ${plan.highlighted ? 'text-slate-300' : 'text-[#697586]'}`}>
                  {plan.tagline}
                </p>

                <div className="mt-6 pb-6 border-b border-current/10">
                  <p className={`text-3xl font-extrabold ${plan.highlighted ? 'text-[#A8D8FF]' : 'text-[#101B2D]'}`}>
                    {plan.priceLabel}
                  </p>
                  <p className={`text-xs mt-1 ${plan.highlighted ? 'text-slate-400' : 'text-[#697586]'}`}>
                    Commercial quotes provided by sales
                  </p>
                </div>

                <ul className="mt-6 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <Check
                        className={`w-4.5 h-4.5 shrink-0 mt-0.5 ${
                          plan.highlighted ? 'text-[#A8D8FF]' : 'text-[#625BFF]'
                        }`}
                      />
                      <span className={plan.highlighted ? 'text-slate-200' : 'text-[#172033]'}>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <Button
                  to="/book-a-demo"
                  variant={plan.highlighted ? 'primary' : 'navy'}
                  size="lg"
                  className="w-full"
                >
                  Request Pricing <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <FinalCTASection />
    </motion.div>
  );
}
