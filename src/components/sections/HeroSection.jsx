import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Play, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroConsultantImg from '../../assets/hero-consultant.jpg';

const CONSULTANT_CALL_VIDEO =
  'https://assets.mixkit.co/videos/preview/mixkit-man-in-a-suit-talking-on-a-video-call-42802-large.mp4';

export default function HeroSection() {
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <section className="relative overflow-hidden w-full min-h-[78vh] lg:min-h-[80vh] flex flex-col justify-between bg-[#E9EEF7]">
      {/* Full-bleed Uploaded Headset Consultant Background */}
      <motion.div
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 pointer-events-none"
      >
        <img
          src={heroConsultantImg}
          alt="Global workforce specialist wearing headset microphone"
          className="w-full h-full object-cover object-[58%_12%]"
        />
        {/* Subtle readability wash preserving theme palette & crisp white left text */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#8C7AA8]/45 via-transparent to-white/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101B2D]/25 via-transparent to-transparent" />
      </motion.div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-12 pt-24 sm:pt-26 pb-4 flex-1 flex flex-col justify-between">
        {/* Top/Middle Placement Row: Left Headline + CTA, Right Live Call Video Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mt-2 sm:mt-4">
          {/* Left Column: Slow Cinematic Particle-to-Solid 3-Line Headline + White Copy + White Pill CTA */}
          <div className="lg:col-span-5 relative">
            {/* Subtle drifting particle specks from left that dissolve as text unites */}
            <div className="absolute -inset-6 pointer-events-none overflow-visible" aria-hidden="true">
              {[...Array(18)].map((_, pIdx) => (
                <motion.span
                  key={`dust-${pIdx}`}
                  initial={{
                    opacity: 0.9,
                    x: -280 - (pIdx % 4) * 70,
                    y: 8 + (pIdx * 19) % 210,
                    scale: 0.7 + (pIdx % 3) * 0.5,
                  }}
                  animate={{
                    opacity: [0.9, 0.75, 0],
                    x: 50 + (pIdx * 17) % 180,
                    y: 16 + ((pIdx * 23) % 180),
                    scale: 0.15,
                  }}
                  transition={{
                    duration: 3.2,
                    delay: 0.25 + (pIdx % 5) * 0.18,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="absolute w-1.5 h-1.5 rounded-full bg-white/85 blur-[0.5px]"
                />
              ))}
            </div>

            <h1 className="font-display font-extrabold text-[clamp(3rem,6.1vw,5.1rem)] leading-[0.94] tracking-[-0.04em] drop-shadow-[0_6px_28px_rgba(16,27,45,0.22)]">
              {[
                { text: 'Borderless.', highlight: false },
                { text: 'Intelligent.', highlight: true },
                { text: 'Workforce.', highlight: false },
              ].map((line, wordIdx) => (
                <span key={line.text} className="block whitespace-nowrap">
                  {line.text.split('').map((char, charIdx) => {
                    const spreadY =
                      ((charIdx + wordIdx * 3) % 2 === 0 ? -1 : 1) * (20 + ((charIdx * 11) % 36));
                    const spreadRotate =
                      (charIdx % 2 === 0 ? -1 : 1) * (14 + ((charIdx * 5) % 20));
                    return (
                      <motion.span
                        key={`${line.text}-${charIdx}`}
                        initial={{
                          opacity: 0,
                          x: -280 - charIdx * 26,
                          y: spreadY,
                          rotate: spreadRotate,
                          scale: 0.4,
                          filter: 'blur(10px)',
                        }}
                        animate={{
                          opacity: 1,
                          x: 0,
                          y: 0,
                          rotate: 0,
                          scale: 1,
                          filter: 'blur(0px)',
                        }}
                        transition={{
                          duration: 2.6,
                          delay: 0.3 + wordIdx * 0.65 + charIdx * 0.085,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className={`inline-block will-change-transform ${
                          line.highlight
                            ? 'text-transparent bg-clip-text bg-gradient-to-r from-[#101B2D] via-[#4F46E5] to-[#101B2D]'
                            : 'text-white'
                        }`}
                      >
                        {char}
                      </motion.span>
                    );
                  })}
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.45 }}
              className="mt-5 text-sm sm:text-base text-white/95 leading-relaxed max-w-sm sm:text-justify drop-shadow-[0_2px_10px_rgba(16,27,45,0.25)]"
            >
              Transform how you hire, manage, and pay your international workforce with expert
              global HR guidance, automated payroll, and full support — wherever you grow.
            </motion.p>

            {/* White Pill CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.6 }}
              className="mt-7"
            >
              <Link
                to="/book-a-demo"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white hover:bg-[#F7F9FC] text-[#101B2D] text-sm font-semibold shadow-xl shadow-[#101B2D]/18 transition-all duration-300 hover:-translate-y-0.5"
              >
                Start Your Journey
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </motion.div>
          </div>

          {/* Center Spacer for Portrait */}
          <div className="hidden lg:block lg:col-span-4" />

          {/* Right Column: Live Consultant Call Video Card */}
          <div className="lg:col-span-3 flex lg:justify-end lg:mt-32 xl:mt-36">
            <motion.div
              initial={{ opacity: 0, x: 20, y: 10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.75, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="w-44 sm:w-48 animate-float-slow"
            >
              <button
                type="button"
                onClick={() => setVideoOpen(true)}
                className="group w-full text-left block rounded-2xl bg-white/80 backdrop-blur-md border border-white/85 p-3 shadow-xl shadow-[#101B2D]/15 text-center transition-transform duration-300 hover:-translate-y-1 cursor-pointer"
              >
                <div className="relative aspect-square rounded-xl overflow-hidden bg-[#101B2D]">
                  <video
                    src={CONSULTANT_CALL_VIDEO}
                    poster={heroConsultantImg}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Subtle Live Audio Wave Indicator */}
                  <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#101B2D]/70 backdrop-blur-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[9px] font-semibold text-white uppercase tracking-wider">
                      On Call
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-[#101B2D]/15 flex items-center justify-center">
                    <span className="w-10 h-10 rounded-full bg-white/95 text-[#101B2D] flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                      <Play className="w-4 h-4 fill-[#101B2D] ml-0.5" />
                    </span>
                  </div>
                </div>
                <p className="mt-2.5 text-xs font-semibold text-[#101B2D] leading-snug text-center">
                  Your Workforce,
                  <br />
                  One Platform
                </p>
              </button>
            </motion.div>
          </div>
        </div>

        {/* Bottom Spanning Blended Display Wordmark */}
        <div className="relative mt-4 sm:mt-6 select-none pointer-events-none">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45 }}
            className="font-display font-medium lowercase text-center tracking-[-0.04em] leading-[0.8] text-[clamp(3.6rem,14.5vw,12rem)] whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-b from-white/75 via-white/30 to-transparent [mask-image:linear-gradient(to_bottom,black_30%,transparent_98%)]"
          >
            nexoraglobal
          </motion.p>
        </div>
      </div>

      {/* Interactive Video Modal */}
      <AnimatePresence>
        {videoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setVideoOpen(false)}
            className="fixed inset-0 z-[80] bg-[#101B2D]/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-3xl overflow-hidden bg-[#0B111E] border border-white/15 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setVideoOpen(false)}
                aria-label="Close video"
                className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <video
                src={CONSULTANT_CALL_VIDEO}
                poster={heroConsultantImg}
                controls
                autoPlay
                playsInline
                className="w-full aspect-video object-cover"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
