import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { SOLUTIONS_BY_STAGE, SOLUTIONS_BY_FUNCTION } from '../data/solutions';
import Icon from '../components/common/Icon';
import Button from '../components/common/Button';
import SectionHeader from '../components/common/SectionHeader';
import FinalCTASection from '../components/sections/FinalCTASection';
import { pageTransition } from '../animations/variants';

export default function SolutionsPage() {
  return (
    <motion.div variants={pageTransition} initial="initial" animate="animate" exit="exit">
      <section className="py-16 sm:py-24 bg-[#F7F9FC] border-b border-[#E7EBF2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex px-3 py-1 rounded-full bg-[#625BFF]/10 text-[#625BFF] text-xs font-semibold uppercase tracking-wider mb-4">
            Solutions
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#101B2D] tracking-tight">
            Built for Every Stage of Global Growth.
          </h1>
          <p className="mt-4 text-lg text-[#697586]">
            Whether you are hiring your first engineer abroad or consolidating multi-entity payroll
            across regions, Nexora Global adapts to your team.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {SOLUTIONS_BY_STAGE.map((sol) => (
            <div
              key={sol.id}
              id={sol.id}
              className="scroll-mt-24 rounded-3xl bg-[#F7F9FC] border border-[#E7EBF2] p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-7">
                <div className="w-12 h-12 rounded-2xl bg-[#101B2D] text-[#A8D8FF] flex items-center justify-center mb-5">
                  <Icon name={sol.icon} className="w-6 h-6" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#101B2D]">{sol.title}</h2>
                <p className="text-sm font-semibold text-[#625BFF] mt-1">{sol.tagline}</p>
                <p className="mt-4 text-base text-[#697586] leading-relaxed">{sol.description}</p>
                <div className="mt-6">
                  <Button to="/book-a-demo" size="md">
                    Explore for {sol.title} <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <div className="lg:col-span-5 rounded-2xl bg-white border border-[#E7EBF2] p-6 space-y-3.5">
                {sol.benefits.map((b) => (
                  <div key={b} className="flex items-start gap-3 text-sm text-[#172033]">
                    <CheckCircle2 className="w-5 h-5 text-[#625BFF] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#F7F9FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="By Function"
            title="Aligned for Finance, People, and Legal Teams."
          />
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {SOLUTIONS_BY_FUNCTION.map((fn) => (
              <div
                key={fn.id}
                id={fn.id}
                className="scroll-mt-24 rounded-2xl bg-white border border-[#E7EBF2] p-7"
              >
                <div className="w-11 h-11 rounded-xl bg-[#625BFF]/10 text-[#625BFF] flex items-center justify-center mb-4">
                  <Icon name={fn.icon} className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-[#101B2D]">{fn.title}</h3>
                <p className="mt-2 text-sm text-[#697586] leading-relaxed">{fn.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTASection />
    </motion.div>
  );
}
