import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import AnimatedCounter from '../common/AnimatedCounter';
import { fadeInUp, viewportOnce } from '../../animations/variants';

const BUNDLE_PHOTOS = [
  {
    src: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=900&q=85',
    caption: 'Global Engineering Teams',
  },
  {
    src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=85',
    caption: 'Borderless Collaboration',
  },
  {
    src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=85',
    caption: 'Modern Workspaces',
  },
  {
    src: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=900&q=85',
    caption: 'Unified People & Payroll',
  },
];

export default function AboutEditorialSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isScattered, setIsScattered] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const deckRef = useRef(null);
  const isInView = useInView(deckRef, { once: true, amount: 0.35 });

  // Automatic scatter-then-collect entrance when scrolled into view
  useEffect(() => {
    if (!isInView) return undefined;
    setIsScattered(true);
    const t = setTimeout(() => setIsScattered(false), 750);
    return () => clearTimeout(t);
  }, [isInView]);

  const triggerDeal = (nextIndex) => {
    setIsScattered(true);
    setTimeout(() => {
      setActiveIdx(nextIndex);
      setIsScattered(false);
    }, 260);
  };

  const prev = () => triggerDeal((activeIdx - 1 + BUNDLE_PHOTOS.length) % BUNDLE_PHOTOS.length);
  const next = () => triggerDeal((activeIdx + 1) % BUNDLE_PHOTOS.length);

  return (
    <section className="relative py-20 sm:py-28 bg-gradient-to-b from-white via-[#F7F9FC]/60 to-white border-b border-[#E7EBF2] overflow-hidden">
      <div
        className="absolute top-16 left-[-8%] w-[380px] h-[380px] rounded-full bg-[#625BFF]/8 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#625BFF]/10 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#625BFF]">
            <Sparkles className="w-3 h-3" /> About Us
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold text-[#101B2D] tracking-tight leading-[1.12]">
            Deliver Workforce Solutions Tailored to Your Scale
          </h2>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Interactive Fanned Photo Bundle */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-5 flex flex-col items-center"
          >
            <div
              ref={deckRef}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="relative w-full max-w-[330px] sm:max-w-[360px] aspect-[4/4.6]"
            >
              {BUNDLE_PHOTOS.map((photo, idx) => {
                const offset = (idx - activeIdx + BUNDLE_PHOTOS.length) % BUNDLE_PHOTOS.length;
                const isFront = offset === 0;
                const scatterPresets = [
                  { x: -68, y: -22, rotate: -14 },
                  { x: 78, y: -16, rotate: 14 },
                  { x: -58, y: 28, rotate: -10 },
                  { x: 66, y: 24, rotate: 12 },
                ];
                const fanPresets = [
                  { x: 0, y: 0, rotate: 0 },
                  { x: 34, y: 6, rotate: 8 },
                  { x: -32, y: 10, rotate: -8 },
                  { x: 52, y: 14, rotate: 14 },
                ];
                const restPresets = [
                  { x: 0, y: 0, rotate: 0 },
                  { x: 16, y: 6, rotate: 5 },
                  { x: -14, y: 12, rotate: -5 },
                  { x: 24, y: 16, rotate: 9 },
                ];

                const pose = isScattered
                  ? scatterPresets[offset]
                  : isHovered
                  ? fanPresets[offset]
                  : restPresets[offset];
                const scale = isScattered ? 0.92 : isFront ? 1 : 1 - offset * 0.045;
                const zIndex = BUNDLE_PHOTOS.length - offset;

                return (
                  <motion.div
                    key={photo.src}
                    animate={{
                      rotate: pose.rotate,
                      x: pose.x,
                      y: pose.y,
                      scale,
                      opacity: isFront || isScattered || isHovered ? 1 : 0.88 - offset * 0.1,
                    }}
                    transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                    style={{ zIndex }}
                    onClick={next}
                    className={`absolute inset-0 rounded-3xl overflow-hidden cursor-pointer border-2 border-white ${
                      isFront
                        ? 'shadow-2xl shadow-[#101B2D]/20'
                        : 'shadow-lg shadow-[#101B2D]/10'
                    }`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#101B2D]/70 via-transparent to-transparent" />
                    {isFront && (
                      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                        <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-semibold text-[#101B2D] shadow-sm">
                          {photo.caption}
                        </span>
                        <span className="text-[11px] font-semibold text-white/90 bg-[#101B2D]/60 px-2.5 py-1 rounded-full">
                          0{idx + 1} / 0{BUNDLE_PHOTOS.length}
                        </span>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>

            {/* Bundle Controls */}
            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous photo"
                className="w-9 h-9 rounded-full bg-white border border-[#E7EBF2] hover:border-[#625BFF] hover:text-[#625BFF] text-[#101B2D] flex items-center justify-center shadow-xs transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-1.5">
                {BUNDLE_PHOTOS.map((p, i) => (
                  <button
                    key={p.caption}
                    type="button"
                    onClick={() => setActiveIdx(i)}
                    aria-label={`View ${p.caption}`}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      i === activeIdx ? 'w-6 bg-[#625BFF]' : 'w-1.5 bg-[#CFD8E6]'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={next}
                aria-label="Next photo"
                className="w-9 h-9 rounded-full bg-white border border-[#E7EBF2] hover:border-[#625BFF] hover:text-[#625BFF] text-[#101B2D] flex items-center justify-center shadow-xs transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          {/* Right: Editorial Copy + Pill Button + Elevated Stat Cards */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-7 space-y-8"
          >
            <p className="text-base sm:text-lg text-[#697586] leading-relaxed max-w-xl sm:text-justify">
              Nexora Global was built on a simple principle: every growing company deserves an
              international hiring experience as calm and dependable as their local team. We unify
              EOR, multi-country payroll, contractor management, and compliance workflows in one
              workspace.
            </p>

            <div>
              <Link
                to="/about"
                className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#101B2D] hover:bg-[#625BFF] text-sm font-semibold text-white shadow-md shadow-[#101B2D]/12 transition-all duration-300"
              >
                More About Us
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg">
              <div className="rounded-2xl bg-white border border-[#E7EBF2] p-5 shadow-xs hover:border-[#625BFF]/40 transition-colors">
                <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#101B2D]">
                  <AnimatedCounter value={150} suffix="+" />
                </p>
                <p className="text-xs font-medium text-[#697586] mt-1">
                  Illustrative Markets Supported
                </p>
              </div>
              <div className="rounded-2xl bg-white border border-[#E7EBF2] p-5 shadow-xs hover:border-[#625BFF]/40 transition-colors">
                <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#625BFF]">
                  <AnimatedCounter value={100} suffix="%" />
                </p>
                <p className="text-xs font-medium text-[#697586] mt-1">
                  Unified Workflow Visibility
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
