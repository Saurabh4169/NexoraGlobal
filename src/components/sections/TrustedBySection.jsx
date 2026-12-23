import React from 'react';
import { TRUSTED_COMPANIES } from '../../data/testimonials';
import AnimatedCounter from '../common/AnimatedCounter';

export default function TrustedBySection() {
  const doubled = [...TRUSTED_COMPANIES, ...TRUSTED_COMPANIES];

  return (
    <section className="bg-white border-y border-[#E7EBF2] py-3.5 overflow-hidden">
      {/* Marquee */}
      <div className="relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
        <div className="animate-marquee flex items-center gap-12 sm:gap-16">
          {doubled.map((company, idx) => (
            <div
              key={`${company}-${idx}`}
              className="flex items-center gap-2.5 text-[#697586] hover:text-[#101B2D] transition-colors shrink-0 select-none"
            >
              <span className="w-2.5 h-2.5 rounded-sm bg-[#625BFF]/30 rotate-45 inline-block" />
              <span className="text-lg font-bold font-display tracking-tight">{company}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Illustrative Metrics Row */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-3 pt-3.5 border-t border-[#E7EBF2]">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <p className="text-3xl sm:text-4xl font-extrabold text-[#101B2D] leading-tight">
              <AnimatedCounter value={150} suffix="+" />
            </p>
            <p className="text-xs text-[#697586] mt-0.5">Illustrative Markets Supported</p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl font-extrabold text-[#101B2D] leading-tight">
              <AnimatedCounter value={120} suffix="+" />
            </p>
            <p className="text-xs text-[#697586] mt-0.5">Payout Currencies (Demo)</p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl font-extrabold text-[#101B2D] leading-tight">
              <AnimatedCounter value={48} suffix="h" />
            </p>
            <p className="text-xs text-[#697586] mt-0.5">Target Onboarding Workflow</p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl font-extrabold text-[#625BFF] leading-tight">1</p>
            <p className="text-xs text-[#697586] mt-0.5">Unified Workforce Platform</p>
          </div>
        </div>
      </div>
    </section>
  );
}
