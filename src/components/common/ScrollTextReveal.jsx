import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

function RevealWord({ word, progress, range, dark }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <>
      <span className="relative inline-block">
        <span className={dark ? 'text-white/15' : 'text-[#CBD5E1]'}>{word}</span>
        <motion.span
          style={{ opacity }}
          className={`absolute left-0 top-0 ${dark ? 'text-white' : 'text-[#101B2D]'}`}
        >
          {word}
        </motion.span>
      </span>{' '}
    </>
  );
}

/**
 * Scroll-linked text reveal inspired by high-fashion editorial SaaS websites.
 * Words transition smoothly from light grey to deep midnight navy as you scroll.
 */
export default function ScrollTextReveal({
  text,
  as = 'h2',
  className = '',
  dark = false,
}) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.95', 'start 0.65'],
  });

  const words = text.split(' ');
  const Tag = as;

  return (
    <Tag ref={containerRef} className={className}>
      {words.map((word, i) => {
        const start = (i / words.length) * 0.85;
        const end = Math.min(1, start + 0.15);
        return (
          <RevealWord
            key={`${word}-${i}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
            dark={dark}
          />
        );
      })}
    </Tag>
  );
}
