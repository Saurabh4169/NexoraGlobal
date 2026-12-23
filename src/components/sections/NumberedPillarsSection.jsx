import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import AnimatedCounter from '../common/AnimatedCounter';
import { fadeInUp, staggerContainer, viewportOnce } from '../../animations/variants';

const PILLARS = [
  {
    num: '01',
    title: 'Hire Anywhere Without Entities',
    text: 'Onboard full-time employees through Employer of Record workflows and localized agreements in days instead of months.',
  },
  {
    num: '02',
    title: 'One Unified Global Payroll Cycle',
    text: 'Consolidate multi-country payroll, contractor invoices, and local-currency disbursements into a single monthly approval.',
  },
  {
    num: '03',
    title: 'Built-In Compliance Clarity',
    text: 'Keep documents, tax forms, leave calendars, and statutory monitoring organized inside one auditable workspace.',
  },
];

export default function NumberedPillarsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [28, -28]);

  return (
    <section ref={sectionRef} className="py-20 sm:py-28 bg-[#F7F9FC] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Interactive Numbered 01-03 List */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-6 space-y-5"
          >
            <motion.p
              variants={fadeInUp}
              className="text-xs font-semibold uppercase tracking-[0.2em] text-[#625BFF]"
            >
              Why Nexora Global
            </motion.p>

            {PILLARS.map((item, idx) => {
              const isActive = idx === activeIdx;
              return (
                <motion.div
                  key={item.num}
                  variants={fadeInUp}
                  whileHover={{ x: 6 }}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  className={`relative notched-card-sm bg-white p-6 sm:p-7 flex gap-5 items-start cursor-pointer transition-all duration-300 border ${
                    isActive
                      ? 'border-[#625BFF]/50 shadow-lg shadow-[#625BFF]/8'
                      : 'border-[#E7EBF2] shadow-xs'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="pillarActiveBar"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute left-0 top-0 bottom-0 w-1 bg-[#625BFF]"
                    />
                  )}
                  <span
                    className={`font-display text-3xl sm:text-4xl font-light leading-none shrink-0 transition-colors ${
                      isActive ? 'text-[#625BFF]' : 'text-[#625BFF]/65'
                    }`}
                  >
                    {item.num}
                  </span>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#101B2D] tracking-tight">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#697586] leading-relaxed sm:text-justify">{item.text}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Right: Parallax Editorial Image + Animated Blue Counter Card */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              style={{ y: imageY }}
              className="notched-card relative aspect-[4/3] bg-[#101B2D] overflow-hidden shadow-xl shadow-[#101B2D]/15 will-change-transform"
            >
              <img
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=85"
                alt="Modern distributed technology team working across time zones"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#101B2D]/50 via-transparent to-transparent" />
            </motion.div>

            {/* Bold Electric Indigo Counter Card */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              whileHover={{ scale: 1.015 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              className="relative notched-card bg-gradient-to-br from-[#625BFF] via-[#554DF2] to-[#463FD6] text-white p-7 sm:p-9 shadow-xl shadow-[#625BFF]/25 flex flex-col sm:flex-row sm:items-end justify-between gap-4 overflow-hidden"
            >
              <motion.div
                animate={{ x: ['-40%', '140%'] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/12 to-transparent -skew-x-12 pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative z-10">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A8D8FF]">
                  Payroll Accuracy Workflow (Demo Metric)
                </p>
                <p className="font-display text-6xl sm:text-7xl font-light tracking-tight leading-none mt-2">
                  <AnimatedCounter value={99} suffix="%" duration={1500} />
                </p>
              </div>
              <p className="relative z-10 text-sm text-indigo-100 max-w-xs leading-relaxed">
                Structured approvals and pre-run variance checks designed for calm, on-time global
                disbursements.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
