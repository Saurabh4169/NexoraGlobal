import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, viewportOnce } from '../../animations/variants';

const CASES = [
  {
    title: 'Global Engineering Expansion',
    description:
      'A distributed product launch combining Employer of Record hiring and localized benefits.',
    meta: [
      ['Model', 'Employer of Record (EOR)'],
      ['Regions', 'Germany, UK, Canada'],
      ['Coverage', '42 Full-Time Hires (Demo)'],
    ],
    thumb: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80',
    hero: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=85',
  },
  {
    title: 'Multi-Region Payroll Unification',
    description:
      'Consolidating regional contractor invoices and monthly payroll cycles into one approval flow.',
    meta: [
      ['Model', 'Global Payroll + Contractors'],
      ['Regions', 'Singapore, India, United States'],
      ['Coverage', '18 Currencies (Demo)'],
    ],
    thumb: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=500&q=80',
    hero: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1000&q=85',
  },
];

export default function CaseShowcaseSection() {
  return (
    <section className="py-20 sm:py-28 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {CASES.map((item) => (
          <motion.div
            key={item.title}
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-14 border-b border-[#E7EBF2] last:border-b-0 last:pb-0"
          >
            {/* Left Info */}
            <div className="lg:col-span-4 space-y-6">
              <div>
                <h3 className="text-xl sm:text-2xl font-medium text-[#101B2D] tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#697586] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="space-y-1.5 pt-2 text-xs">
                {item.meta.map(([label, val]) => (
                  <div key={label} className="flex gap-2">
                    <span className="text-[#697586] w-20 shrink-0">{label}:</span>
                    <span className="font-medium text-[#101B2D]">{val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Middle Small Portrait */}
            <div className="lg:col-span-2">
              <div className="aspect-square rounded-2xl overflow-hidden bg-[#F7F9FC] shadow-sm">
                <img
                  src={item.thumb}
                  alt={item.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Right Large Workspace Photo */}
            <div className="lg:col-span-6">
              <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-[#101B2D] shadow-lg shadow-[#101B2D]/10">
                <img
                  src={item.hero}
                  alt={item.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
