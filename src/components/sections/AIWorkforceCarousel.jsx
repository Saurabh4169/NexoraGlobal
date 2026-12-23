import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { fadeInUp, viewportOnce } from '../../animations/variants';

const AGENTS = [
  {
    id: 'onboarding',
    tag: 'ONBOARDING',
    title: 'AI Onboarding Guide',
    desc: 'Guides new hires through localized contracts, tax forms, and checklists automatically.',
    status: 'Demo Concept',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=1200&q=92',
    to: '/products/employer-of-record',
  },
  {
    id: 'hr-assistant',
    tag: 'PEOPLE OPS',
    title: 'AI HR Assistant',
    desc: 'Answers policy, leave, and public holiday questions across every country in seconds.',
    status: 'Demo Concept',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=92',
    to: '/products/global-hr',
  },
  {
    id: 'payroll-analyst',
    tag: 'PAYROLL',
    title: 'AI Payroll Specialist',
    desc: 'Flags gross-to-net variances, FX shifts, and cutoff exceptions before every payout cycle.',
    status: 'Real-time Preview',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=92',
    to: '/products/global-payroll',
  },
  {
    id: 'compliance-monitor',
    tag: 'COMPLIANCE',
    title: 'AI Compliance Monitor',
    desc: 'Tracks statutory updates, contract renewals, and classification checks globally.',
    status: 'Demo Concept',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=92',
    to: '/products/compliance-management',
  },
  {
    id: 'contractor-ops',
    tag: 'CONTRACTORS',
    title: 'AI Invoice Coordinator',
    desc: 'Validates milestone invoices, schedules batch payouts, and tracks tax documents.',
    status: 'Demo Concept',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=92',
    to: '/products/contractor-management',
  },
];

export default function AIWorkforceCarousel() {
  const [active, setActive] = useState(2);
  const [paused, setPaused] = useState(false);

  // Left arrow moves cards leftward; Right arrow swipes cards from left to right
  const swipeLeft = () => setActive((i) => (i + 1) % AGENTS.length);
  const swipeRight = () => setActive((i) => (i - 1 + AGENTS.length) % AGENTS.length);

  useEffect(() => {
    if (paused) return undefined;
    const id = setInterval(() => {
      setActive((i) => (i - 1 + AGENTS.length) % AGENTS.length);
    }, 4500);
    return () => clearInterval(id);
  }, [paused]);

  // Order cards relative to active index so active is always centered (slot 2 of 5)
  const ordered = [
    AGENTS[(active - 2 + AGENTS.length) % AGENTS.length],
    AGENTS[(active - 1 + AGENTS.length) % AGENTS.length],
    AGENTS[active],
    AGENTS[(active + 1) % AGENTS.length],
    AGENTS[(active + 2) % AGENTS.length],
  ];

  return (
    <section className="py-20 sm:py-28 bg-[#F7F9FC] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Row: Heading + Controls */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14"
        >
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E7EBF2] text-[11px] font-semibold uppercase tracking-widest text-[#101B2D] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#625BFF]" />
              Build Your AI Workforce
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#101B2D] tracking-tight leading-[1.12]">
              Specialized AI assistants working 24/7
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#697586] leading-relaxed">
              Conceptual workflow agents designed to automate repetitive HR, payroll, and compliance
              coordination across borders. (Illustrative frontend preview.)
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={swipeLeft}
              aria-label="Swipe AI assistants left"
              className="w-10 h-10 rounded-full bg-[#A8D8FF]/45 hover:bg-[#625BFF] text-[#101B2D] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={swipeRight}
              aria-label="Swipe AI assistants right"
              className="w-10 h-10 rounded-full bg-[#A8D8FF]/45 hover:bg-[#625BFF] text-[#101B2D] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
            <Link
              to="/products"
              className="ml-1 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#E7EBF2] hover:border-[#625BFF] text-sm font-semibold text-[#101B2D] transition-colors"
            >
              See all modules <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>

        {/* 5-Card Spotlight Row */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 items-center py-4"
        >
          {ordered.map((agent, slotIdx) => {
            const isCenter = slotIdx === 2;
            const isOuter = slotIdx === 0 || slotIdx === 4;
            const originalIndex = AGENTS.findIndex((a) => a.id === agent.id);
            const targetScale = isCenter ? 1.06 : isOuter ? 0.88 : 0.95;
            const targetOpacity = isCenter ? 1 : isOuter ? 0.86 : 0.94;

            return (
              <motion.div
                key={agent.id}
                layout="position"
                initial={false}
                animate={{
                  scale: isCenter ? [0.96, 1.09, 1.06] : targetScale,
                  opacity: targetOpacity,
                  y: isCenter ? -10 : 0,
                }}
                transition={{
                  layout: { type: 'spring', stiffness: 220, damping: 24 },
                  scale: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 0.3, ease: 'easeOut' },
                  y: { type: 'spring', stiffness: 260, damping: 22 },
                }}
                onClick={() => setActive(originalIndex)}
                className={`relative rounded-2xl overflow-hidden cursor-pointer flex-col justify-between h-[410px] will-change-transform ${
                  isOuter ? 'hidden lg:flex' : 'flex'
                } ${
                  isCenter
                    ? 'bg-[#0B111E] text-white shadow-2xl shadow-[#101B2D]/25 ring-1 ring-white/15 z-20'
                    : isOuter
                    ? 'bg-[#1D2636] text-white/85 z-0'
                    : 'bg-[#152033] text-white/95 z-10'
                }`}
              >
                {/* Top Header (floating cleanly over full-bleed image) */}
                <div className="p-4 flex items-center justify-between relative z-20">
                  <span className="px-2.5 py-1 rounded-full bg-[#101B2D]/45 backdrop-blur-md text-[10px] font-semibold uppercase tracking-wider text-white">
                    {agent.tag}
                  </span>
                  <Link
                    to={agent.to}
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`Explore ${agent.title}`}
                    className="w-8 h-8 rounded-full bg-[#A8D8FF] text-[#101B2D] flex items-center justify-center hover:bg-white transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Full-Bleed Portrait Image */}
                <div className="absolute inset-0 overflow-hidden bg-[#0B111E]">
                  <img
                    src={agent.image}
                    alt={agent.title}
                    loading="eager"
                    className={`w-full h-full object-cover object-top contrast-[1.04] transition-transform duration-500 ${
                      isCenter ? 'scale-100' : 'scale-105 brightness-95'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B111E] via-[#0B111E]/35 to-transparent" />
                </div>

                {/* Bottom Content */}
                <div className="p-5 relative z-10">
                  <h3 className={`font-bold tracking-tight ${isCenter ? 'text-xl' : 'text-base'}`}>
                    {agent.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-300 leading-relaxed line-clamp-3">
                    {agent.desc}
                  </p>
                  {isCenter && (
                    <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                      <span className="text-[#A8D8FF] font-medium">{agent.status}</span>
                      <Link
                        to={agent.to}
                        onClick={(e) => e.stopPropagation()}
                        className="font-semibold text-white hover:text-[#A8D8FF] transition-colors"
                      >
                        Explore {agent.title.replace('AI ', '')}
                      </Link>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
