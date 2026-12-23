import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Globe2, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import ScrollTextReveal from '../common/ScrollTextReveal';
import SpotlightCard from '../common/SpotlightCard';
import { fadeInUp, staggerContainer, viewportOnce } from '../../animations/variants';

const PILLARS = [
  {
    icon: Globe2,
    title: 'Borderless Hiring',
    detail: '150+ illustrative markets',
    summary: 'Localized agreements and guided EOR onboarding without opening foreign entities.',
  },
  {
    icon: Layers,
    title: 'Unified Payroll',
    detail: '120+ payout currencies',
    summary: 'One monthly consolidated cycle for full-time employees and international contractors.',
  },
  {
    icon: ShieldCheck,
    title: 'Structured Compliance',
    detail: 'Audit-ready workflows',
    summary: 'Centralized document vaults, role-based approvals, and proactive statutory alerts.',
  },
];

export default function TextRevealStatementSection() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section className="relative py-24 sm:py-32 bg-gradient-to-br from-[#0B111E] via-[#101B2D] to-[#14233C] text-white overflow-hidden">
      {/* Ambient Grid & Animated Glow Orbs */}
      <div className="absolute inset-0 bg-dot-grid-light opacity-50 pointer-events-none" />
      <motion.div
        animate={{ x: [0, 24, 0], y: [0, -18, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-28 right-[-8%] w-[460px] h-[460px] rounded-full bg-[#625BFF]/25 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <motion.div
        animate={{ x: [0, -22, 0], y: [0, 20, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-28 left-[-8%] w-[420px] h-[420px] rounded-full bg-[#A8D8FF]/15 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Eyebrow Pill */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/8 border border-white/15 backdrop-blur-md text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A8D8FF] mb-8"
        >
          <Sparkles className="w-3.5 h-3.5" />
          The Modern Standard
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Dark-Stage Scroll-Linked Kinetic Typography */}
          <div className="lg:col-span-7 max-w-2xl">
            <ScrollTextReveal
              dark
              as="h2"
              text="Your team is already global. Your payroll, contracts, onboarding, and compliance should feel effortless from one intelligent workspace."
              className="text-3xl sm:text-5xl lg:text-[3.35rem] font-light tracking-[-0.035em] leading-[1.12] sm:text-justify"
            />

            <div className="mt-8">
              <ScrollTextReveal
                dark
                as="p"
                text="No fragmented regional vendors. No spreadsheet chaos. Just calm, borderless workforce operations built for ambitious companies."
                className="text-base sm:text-lg font-normal leading-relaxed sm:text-justify"
              />
            </div>

            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/products"
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#625BFF] hover:bg-[#5048E5] text-white text-sm font-semibold shadow-lg shadow-[#625BFF]/30 transition-all duration-300"
              >
                Explore Platform
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="#calculators"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/16 border border-white/20 text-sm font-semibold text-white backdrop-blur-sm transition-colors"
              >
                Try Cost Estimator
              </a>
            </motion.div>
          </div>

          {/* Right: Interactive Dark Glassmorphic Spotlight Cards */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-5 space-y-4"
          >
            {PILLARS.map((item, idx) => {
              const ItemIcon = item.icon;
              const isActive = idx === activeIdx;
              return (
                <motion.div
                  key={item.title}
                  variants={fadeInUp}
                  whileHover={{ x: 4 }}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  className="cursor-pointer"
                >
                  <SpotlightCard
                    glowColor="rgba(168, 216, 255, 0.18)"
                    className={`rounded-2xl backdrop-blur-md p-5 sm:p-6 transition-all duration-300 border ${
                      isActive
                        ? 'bg-white/12 border-[#A8D8FF]/50 shadow-xl shadow-black/25'
                        : 'bg-white/6 border-white/10 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                          isActive
                            ? 'bg-[#625BFF] text-white'
                            : 'bg-white/10 text-[#A8D8FF]'
                        }`}
                      >
                        <ItemIcon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-[10px] font-bold uppercase tracking-widest text-[#A8D8FF]">
                            0{idx + 1} · Pillar
                          </p>
                          <span className="text-[11px] text-slate-300">{item.detail}</span>
                        </div>
                        <h3 className="text-base sm:text-lg font-bold text-white mt-0.5">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed sm:text-justify">
                          {item.summary}
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
