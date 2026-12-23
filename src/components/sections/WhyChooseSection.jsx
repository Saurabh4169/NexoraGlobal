import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { fadeInUp, staggerContainer, viewportOnce } from '../../animations/variants';

const REASONS = [
  'Purpose-built for distributed and multi-country workforce workflows',
  'Reduces administrative payroll and onboarding workload',
  'Improves global hiring consistency across regions',
  'Empowers finance and HR leaders with clear cost visibility',
  'Scalable, API-ready architecture for growing enterprises',
];

export default function WhyChooseSection() {
  const [selected, setSelected] = useState(2);

  return (
    <section className="py-20 sm:py-28 bg-white border-t border-[#E7EBF2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Heading */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-5"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-light text-[#101B2D] tracking-tight leading-[1.14]">
              Why Choose <span className="font-semibold text-[#101B2D]">Nexora Global</span>{' '}
              Workforce Platform
            </h2>
            <div className="w-16 h-0.5 bg-[#101B2D] my-6" />
            <p className="text-sm sm:text-base text-[#697586] leading-relaxed max-w-sm">
              {REASONS[selected]}
            </p>
          </motion.div>

          {/* Right Interactive Checklist Cards */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-7 space-y-3.5"
          >
            {REASONS.map((text, idx) => {
              const isActive = idx === selected;
              return (
                <motion.button
                  key={text}
                  variants={fadeInUp}
                  whileHover={{ x: 6 }}
                  type="button"
                  onMouseEnter={() => setSelected(idx)}
                  onClick={() => setSelected(idx)}
                  className={`relative w-full text-left rounded-2xl px-6 py-4.5 flex items-center gap-4 transition-colors duration-200 cursor-pointer border-2 ${
                    isActive
                      ? 'border-[#101B2D] bg-white shadow-md shadow-[#101B2D]/8'
                      : 'border-[#E7EBF2] bg-white hover:border-[#CFD8E6]'
                  }`}
                >
                  <span
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      isActive ? 'bg-[#101B2D] text-white' : 'bg-[#F0F4F8] text-[#101B2D]'
                    }`}
                  >
                    <Check className="w-4.5 h-4.5" strokeWidth={2.4} />
                  </span>
                  <span
                    className={`text-sm sm:text-base font-medium leading-snug ${
                      isActive ? 'text-[#101B2D]' : 'text-[#4A5568]'
                    }`}
                  >
                    {text}
                  </span>
                </motion.button>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
