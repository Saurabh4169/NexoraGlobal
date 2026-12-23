import React from 'react';
import { motion } from 'framer-motion';
import { Search, GitBranch, FileCheck2, Wallet } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import { fadeInUp, staggerContainer, viewportOnce } from '../../animations/variants';

const STEPS = [
  {
    number: '01',
    title: 'Find Your Talent',
    description: 'Select the best candidate anywhere in the world without worrying about local subsidiaries.',
    icon: Search,
  },
  {
    number: '02',
    title: 'Select Employment Model',
    description: 'Choose Employer of Record, Direct Entity Payroll, or Global Contractor based on your needs.',
    icon: GitBranch,
  },
  {
    number: '03',
    title: 'Complete Onboarding',
    description: 'Send localized agreements, gather verification docs, and configure benefits in minutes.',
    icon: FileCheck2,
  },
  {
    number: '04',
    title: 'Manage and Pay Your Team',
    description: 'Run unified monthly payroll, approve invoices, and track workforce analytics globally.',
    icon: Wallet,
  },
];

export default function HowItWorksSection() {
  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="How It Works"
          title="Your Global Hiring Journey, Simplified."
          description="Go from offer acceptance to compliant global payroll in four clear, repeatable steps."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-16 relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {/* Desktop Horizontal Connecting Line */}
          <div
            className="hidden lg:block absolute top-10 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-[#625BFF]/20 via-[#625BFF] to-[#A8D8FF]"
            aria-hidden="true"
          />

          {STEPS.map((step) => {
            const StepIcon = step.icon;
            return (
              <motion.div
                key={step.number}
                variants={fadeInUp}
                className="relative flex flex-col items-start lg:items-center lg:text-center pl-14 lg:pl-0"
              >
                {/* Mobile Vertical Connecting Line */}
                <div
                  className="lg:hidden absolute left-5 top-12 bottom-[-2rem] w-0.5 bg-[#E7EBF2] last:hidden"
                  aria-hidden="true"
                />
                <div className="absolute left-0 top-0 lg:static w-11 h-11 lg:w-20 lg:h-20 rounded-2xl bg-[#F7F9FC] border-2 border-[#625BFF]/30 text-[#625BFF] flex items-center justify-center shadow-sm z-10 bg-white">
                  <StepIcon className="w-5 h-5 lg:w-7 lg:h-7" />
                </div>
                <span className="lg:mt-6 text-xs font-bold tracking-widest text-[#625BFF]">
                  STEP {step.number}
                </span>
                <h3 className="mt-1.5 text-lg font-bold text-[#101B2D]">{step.title}</h3>
                <p className="mt-2 text-sm text-[#697586] leading-relaxed">{step.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
