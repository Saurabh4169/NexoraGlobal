import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion, useInView } from 'framer-motion';
import { fadeInUp, viewportOnce } from '../../animations/variants';

const SERVICES = [
  {
    title: 'Global Payroll',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=85',
    to: '/products/global-payroll',
    deckOffsetX: 220,
    deckRotate: -8,
  },
  {
    title: 'Employer of Record',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=85',
    to: '/products/employer-of-record',
    deckOffsetX: 110,
    deckRotate: -4,
  },
  {
    title: 'Contractor Management',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=85',
    to: '/products/contractor-management',
    deckOffsetX: 0,
    deckRotate: 0,
  },
  {
    title: 'Global HR Operations',
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=85',
    to: '/products/global-hr',
    deckOffsetX: -110,
    deckRotate: 4,
  },
  {
    title: 'Compliance & Vault',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=85',
    to: '/products/compliance-management',
    deckOffsetX: -220,
    deckRotate: 8,
  },
];

export default function ServicesStripSection() {
  const rowRef = useRef(null);
  const isInView = useInView(rowRef, { once: true, amount: 0.25 });

  return (
    <section className="py-20 sm:py-28 bg-[#F7F9FC] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#625BFF]">
            • Services
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-medium text-[#101B2D] tracking-tight leading-tight">
            Workforce Services Designed for Global Growth
          </h2>
        </motion.div>

        {/* Deck-to-Row Auto-Deal Grid */}
        <div
          ref={rowRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5"
        >
          {SERVICES.map((srv, idx) => (
            <motion.div
              key={srv.title}
              initial={{
                opacity: 0,
                x: srv.deckOffsetX,
                y: 28,
                rotate: srv.deckRotate,
                scale: 0.9,
              }}
              animate={
                isInView
                  ? {
                      opacity: 1,
                      x: 0,
                      y: 0,
                      rotate: 0,
                      scale: 1,
                    }
                  : undefined
              }
              transition={{
                type: 'spring',
                stiffness: 170,
                damping: 22,
                delay: 0.1 + idx * 0.11,
              }}
              whileHover={{ y: -8 }}
              className="will-change-transform"
            >
              <Link to={srv.to} className="group block">
                <div className="aspect-[4/4.3] rounded-2xl overflow-hidden bg-[#101B2D] shadow-sm group-hover:shadow-xl group-hover:shadow-[#101B2D]/12 transition-shadow duration-300">
                  <img
                    src={srv.image}
                    alt={srv.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between px-1">
                  <span className="text-sm font-medium text-[#101B2D] group-hover:text-[#625BFF] transition-colors">
                    {srv.title}
                  </span>
                  <span className="w-6 h-6 rounded-full border border-[#CFD8E6] group-hover:border-[#625BFF] group-hover:bg-[#625BFF] text-[#697586] group-hover:text-white flex items-center justify-center transition-colors">
                    <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
