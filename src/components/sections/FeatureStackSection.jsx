import React, { useState } from 'react';
import { motion } from 'framer-motion';

const STACK_FEATURES = [
  {
    id: 'home',
    title: 'All-in-One Global Workspace',
    description:
      'See active employees, international contractors, payroll cycles, and compliance alerts in one unified view—no messy spreadsheets needed.',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'payroll',
    title: 'One-Click Multi-Country Payroll',
    description:
      'Review gross-to-net calculations, lock FX previews, and approve local-currency payouts across every market from one calm timeline.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'onboarding',
    title: 'Employees, Contractors & Leave',
    description:
      'Keep localized contracts, identity verification, PTO calendars, and public holidays neatly organized for every country.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'compliance',
    title: 'Automated Compliance Checklists',
    description:
      'Stay aligned with structured agreement templates, audit trails, and role-based approvals without endless email back-and-forth.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'payments',
    title: 'Simple Billing & Clear History',
    description:
      'Receive consolidated monthly invoicing, instant payslips, and transparent cost breakdowns for finance teams worldwide.',
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=900&q=85',
  },
];

export default function FeatureStackSection() {
  const [activeIdx, setActiveIdx] = useState(1);

  return (
    <section className="py-20 sm:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          {/* Left: Stacked Photo Deck */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="relative w-full max-w-[340px] sm:max-w-[380px] aspect-[4/5]">
              {STACK_FEATURES.map((feat, idx) => {
                const offset = idx - activeIdx;
                const isActive = idx === activeIdx;
                const rotate = isActive ? 0 : offset * 5;
                const translateX = isActive ? 0 : offset * 14;
                const scale = isActive ? 1 : 0.94 - Math.min(Math.abs(offset), 3) * 0.03;
                const zIndex = STACK_FEATURES.length - Math.abs(offset);

                return (
                  <motion.div
                    key={feat.id}
                    animate={{
                      rotate,
                      x: translateX,
                      scale,
                      opacity: Math.abs(offset) > 3 ? 0 : 1,
                    }}
                    transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                    style={{ zIndex }}
                    onClick={() => setActiveIdx(idx)}
                    className={`absolute inset-0 rounded-3xl overflow-hidden cursor-pointer border border-white/40 ${
                      isActive ? 'shadow-2xl shadow-[#101B2D]/20' : 'shadow-md'
                    }`}
                  >
                    <img
                      src={feat.image}
                      alt={feat.title}
                      className="w-full h-full object-cover"
                    />
                    {isActive && (
                      <div className="absolute inset-0 bg-gradient-to-t from-[#101B2D]/70 via-transparent to-transparent flex items-end p-6">
                        <span className="px-3 py-1 rounded-full bg-white/90 text-[#101B2D] text-xs font-bold shadow">
                          {feat.title}
                        </span>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right: Interactive Feature List */}
          <div className="lg:col-span-7">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-light text-[#101B2D] tracking-tight leading-[1.15] mb-8">
              Key Features of Nexora Global
            </h2>

            <div className="space-y-2">
              {STACK_FEATURES.map((feat, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={feat.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`w-full text-left rounded-2xl px-6 py-4.5 transition-all duration-200 cursor-pointer border ${
                      isActive
                        ? 'bg-[#F0F4F8] border-[#CFD8E6] shadow-xs'
                        : 'bg-transparent border-transparent hover:bg-[#F7F9FC]'
                    }`}
                  >
                    <h3
                      className={`text-base font-bold transition-colors ${
                        isActive ? 'text-[#101B2D]' : 'text-[#4A5568]'
                      }`}
                    >
                      {feat.title}
                    </h3>
                    <p
                      className={`mt-1 text-sm leading-relaxed transition-colors ${
                        isActive ? 'text-[#172033]' : 'text-[#697586]'
                      }`}
                    >
                      {feat.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
