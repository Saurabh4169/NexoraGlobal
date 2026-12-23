import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import { TESTIMONIALS } from '../../data/testimonials';

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];

  const prev = () => setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Customer Perspectives"
          title="Trusted by Teams Building Without Borders."
          description="Clearly marked illustrative demo testimonials representing how distributed teams use Nexora Global."
        />

        <div className="mt-14 relative">
          <div className="rounded-3xl bg-[#F7F9FC] border border-[#E7EBF2] p-8 sm:p-12 shadow-sm min-h-[280px] flex flex-col justify-between">
            <Quote className="w-10 h-10 text-[#625BFF]/25 mb-4" />
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-xl sm:text-2xl font-semibold text-[#101B2D] leading-snug tracking-tight">
                  {current.quote}
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#625BFF] to-[#101B2D] text-white font-bold flex items-center justify-center text-sm">
                      {current.initials}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#101B2D]">{current.author}</p>
                      <p className="text-xs text-[#697586]">{current.role}</p>
                      <p className="text-xs text-[#625BFF] font-medium">{current.company}</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white border border-[#E7EBF2] text-xs font-medium text-[#697586]">
                    {current.region}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-xl bg-white border border-[#E7EBF2] hover:border-[#625BFF] text-[#101B2D] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 px-2">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    i === index ? 'w-7 bg-[#625BFF]' : 'w-2 bg-[#CFD8E6]'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-xl bg-white border border-[#E7EBF2] hover:border-[#625BFF] text-[#101B2D] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
