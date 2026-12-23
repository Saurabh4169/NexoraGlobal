import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, viewportOnce } from '../../animations/variants';

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'center',
  dark = false,
  className = '',
}) {
  const alignment = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={`flex flex-col max-w-3xl ${alignment} ${className}`}
    >
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase mb-4 ${
            dark
              ? 'bg-[#625BFF]/20 text-[#A8D8FF] border border-[#A8D8FF]/20'
              : 'bg-[#625BFF]/10 text-[#625BFF]'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight leading-[1.14] ${
          dark ? 'text-white' : 'text-[#101B2D]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed max-w-2xl text-pretty ${
            dark ? 'text-slate-300' : 'text-[#697586]'
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
