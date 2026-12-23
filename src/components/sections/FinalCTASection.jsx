import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Button from '../common/Button';
import { fadeInUp, viewportOnce } from '../../animations/variants';

export default function FinalCTASection() {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#101B2D] via-[#152540] to-[#1E2E5C] px-6 py-16 sm:px-14 sm:py-20 text-center shadow-2xl shadow-[#101B2D]/20"
        >
          <motion.div
            animate={{ x: [0, 26, 0], y: [0, -18, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#625BFF]/35 blur-3xl pointer-events-none"
            aria-hidden="true"
          />
          <motion.div
            animate={{ x: [0, -24, 0], y: [0, 20, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-[#A8D8FF]/25 blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Ready to Build Your Global Team?
            </h2>
            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
              Discover a simpler way to hire, manage and pay people anywhere in the world.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button to="/book-a-demo" size="lg" className="w-full sm:w-auto">
                Book a Demo
                <ArrowRight className="w-4.5 h-4.5" />
              </Button>
              <Button to="/contact" variant="outlineLight" size="lg" className="w-full sm:w-auto">
                Talk to Sales
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
