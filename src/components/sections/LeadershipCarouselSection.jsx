import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../../data/testimonials';

const PORTRAITS = [
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=900&q=85',
];

export default function LeadershipCarouselSection() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];

  const prev = () => setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <section className="py-24 sm:py-32 bg-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-10">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#625BFF]">
            Illustrative Global Leaders
          </span>
        </div>

        <div className="relative flex flex-col lg:flex-row items-center justify-center min-h-[420px]">
          {/* Huge Background Typography */}
          <div
            className="hidden lg:block absolute inset-x-0 top-1/2 -translate-y-1/2 text-center pointer-events-none select-none z-0"
            aria-hidden="true"
          >
            <p className="font-display font-light uppercase text-[#101B2D]/[0.06] text-[clamp(4rem,10vw,9rem)] tracking-[-0.04em] leading-none whitespace-nowrap">
              GLOBAL TEAMS
            </p>
          </div>

          {/* Tilted Portrait Card */}
          <div className="relative z-10 w-full max-w-sm lg:mr-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, rotate: -6, scale: 0.94, y: 18 }}
                animate={{ opacity: 1, rotate: -3, scale: 1, y: 0 }}
                exit={{ opacity: 0, rotate: 4, scale: 0.94, y: -12 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="notched-card relative aspect-[4/5] bg-[#101B2D] shadow-2xl shadow-[#101B2D]/20 overflow-hidden"
              >
                <img
                  src={PORTRAITS[index % PORTRAITS.length]}
                  alt={current.author}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101B2D]/85 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <p className="text-lg font-bold">{current.author}</p>
                  <p className="text-xs text-[#A8D8FF]">{current.role}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Quote & Arrow Controls */}
          <div className="relative z-10 max-w-lg mt-10 lg:mt-0 text-center lg:text-left">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-xl sm:text-2xl lg:text-3xl font-light text-[#101B2D] leading-snug tracking-tight">
                  {current.quote}
                </p>
                <p className="mt-5 text-sm font-semibold text-[#625BFF]">{current.company}</p>
                <p className="text-xs text-[#697586] mt-0.5">{current.region} · Demo Persona</p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex items-center justify-center lg:justify-start gap-3">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous leader"
                className="w-12 h-12 rounded-full border border-[#E7EBF2] bg-white hover:bg-[#101B2D] hover:text-white hover:border-[#101B2D] text-[#101B2D] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next leader"
                className="w-12 h-12 rounded-full border border-[#E7EBF2] bg-white hover:bg-[#625BFF] hover:text-white hover:border-[#625BFF] text-[#101B2D] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <span className="ml-2 text-xs font-semibold text-[#697586]">
                0{index + 1} / 0{TESTIMONIALS.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
