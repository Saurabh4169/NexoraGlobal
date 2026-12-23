import React from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import Button from '../common/Button';
import SpotlightCard from '../common/SpotlightCard';
import { fadeInUp, staggerContainer, viewportOnce } from '../../animations/variants';

const HOME_PLANS = [
  {
    name: 'Contractors',
    subtitle: 'Pay independent global talent',
    label: 'Custom Quote',
    highlighted: false,
    features: [
      'Self-serve onboarding',
      'Automated batch invoices',
      'Multi-currency payouts',
      'Structured contract vault',
    ],
  },
  {
    name: 'Employer of Record',
    subtitle: 'Full-time hiring without entities',
    label: 'Request Pricing',
    highlighted: true,
    features: [
      'Localized employment contracts',
      'Statutory tax & payroll handling',
      'Localized benefit options',
      'Guided global onboarding',
    ],
  },
  {
    name: 'Global Payroll',
    subtitle: 'Multi-entity workforce at scale',
    label: 'Tailored Plan',
    highlighted: false,
    features: [
      'Consolidated monthly billing',
      'Executive payroll analytics',
      'Role-based approval flows',
      'API-ready architecture',
    ],
  },
];

export default function PricingPreviewSection() {
  return (
    <section className="py-20 sm:py-28 bg-[#F7F9FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Simple Packaging"
          title="Three Flexible Models. Zero Surprises."
          description="Choose the workforce model that fits your stage—or combine all three inside one platform. Commercial quotes are tailored by sales."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch"
        >
          {HOME_PLANS.map((plan) => (
            <motion.div
              key={plan.name}
              variants={fadeInUp}
              whileHover={{ y: -8 }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
              className="h-full"
            >
              <SpotlightCard
                glowColor={plan.highlighted ? 'rgba(168, 216, 255, 0.22)' : 'rgba(98, 91, 255, 0.14)'}
                className={`notched-card h-full p-8 sm:p-9 flex flex-col justify-between transition-shadow duration-300 ${
                  plan.highlighted
                    ? 'bg-[#0B111E] text-white shadow-2xl shadow-[#101B2D]/25'
                    : 'bg-white text-[#172033] border border-[#E7EBF2] shadow-sm hover:shadow-xl'
                }`}
              >
              <div>
                <div className="flex items-center justify-between gap-2 mb-6">
                  <span
                    className={`text-xs font-semibold uppercase tracking-widest ${
                      plan.highlighted ? 'text-[#A8D8FF]' : 'text-[#625BFF]'
                    }`}
                  >
                    {plan.subtitle}
                  </span>
                  {plan.highlighted && (
                    <span className="px-2.5 py-0.5 rounded-full bg-[#625BFF] text-[10px] font-bold uppercase tracking-wider text-white">
                      Popular
                    </span>
                  )}
                </div>

                <h3 className={`text-2xl sm:text-3xl font-light tracking-tight ${plan.highlighted ? 'text-white' : 'text-[#101B2D]'}`}>
                  {plan.name}
                </h3>

                <p className={`mt-4 text-3xl font-extrabold ${plan.highlighted ? 'text-[#A8D8FF]' : 'text-[#101B2D]'}`}>
                  {plan.label}
                </p>

                <ul className="mt-7 space-y-3.5 text-sm border-t border-current/10 pt-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-3">
                      <Check
                        className={`w-4 h-4 shrink-0 ${
                          plan.highlighted ? 'text-[#A8D8FF]' : 'text-[#625BFF]'
                        }`}
                      />
                      <span className={plan.highlighted ? 'text-slate-200' : 'text-[#697586]'}>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-9">
                <Button
                  to="/book-a-demo"
                  variant={plan.highlighted ? 'primary' : 'navy'}
                  size="lg"
                  className="w-full"
                >
                  Get Started <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
