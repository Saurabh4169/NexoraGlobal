import React from 'react';
import { motion } from 'framer-motion';
import { Globe2, ShieldCheck, Sparkles, Users } from 'lucide-react';
import SectionHeader from '../components/common/SectionHeader';
import FinalCTASection from '../components/sections/FinalCTASection';
import { pageTransition } from '../animations/variants';

const VALUES = [
  {
    icon: Globe2,
    title: 'Borderless by Design',
    description: 'Talent is distributed everywhere. Our platform is built to make geography invisible to growing teams.',
  },
  {
    icon: ShieldCheck,
    title: 'Compliance with Clarity',
    description: 'International rules shouldn’t slow hiring down. We turn complex workflows into transparent checklists.',
  },
  {
    icon: Sparkles,
    title: 'Intelligent Simplicity',
    description: 'Enterprise-grade global HR and payroll presented in a calm, intuitive workspace anyone can master.',
  },
  {
    icon: Users,
    title: 'People First',
    description: 'Accurate, predictable payroll and localized benefits build lasting trust across cultures and time zones.',
  },
];

export default function AboutPage() {
  return (
    <motion.div variants={pageTransition} initial="initial" animate="animate" exit="exit">
      <section className="py-16 sm:py-24 bg-[#F7F9FC] border-b border-[#E7EBF2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex px-3 py-1 rounded-full bg-[#625BFF]/10 text-[#625BFF] text-xs font-semibold uppercase tracking-wider mb-4">
            About Nexora Global
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#101B2D] tracking-tight">
            One Platform. Every Workforce. Everywhere.
          </h1>
          <p className="mt-5 text-lg text-[#697586] leading-relaxed">
            Nexora Global is a next-generation global workforce management platform concept built to
            help ambitious companies hire, manage, pay, and support employees and contractors across
            international borders.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Values"
            title="Principles That Shape Our Platform."
          />
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v) => {
              const ValueIcon = v.icon;
              return (
                <div key={v.title} className="rounded-2xl bg-[#F7F9FC] border border-[#E7EBF2] p-6">
                  <div className="w-11 h-11 rounded-xl bg-[#625BFF]/10 text-[#625BFF] flex items-center justify-center mb-4">
                    <ValueIcon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#101B2D]">{v.title}</h3>
                  <p className="mt-2 text-sm text-[#697586] leading-relaxed">{v.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="careers" className="scroll-mt-24 py-16 bg-[#F7F9FC]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#101B2D]">Distributed by Default</h2>
          <p className="mt-3 text-base text-[#697586]">
            This website is a frontend marketing showcase for Nexora Global. No real company
            endorsements, offices, or live hiring feeds are represented.
          </p>
        </div>
      </section>

      <FinalCTASection />
    </motion.div>
  );
}
