import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import Icon from '../common/Icon';
import { PRODUCTS } from '../../data/products';
import { fadeInUp, staggerContainer, viewportOnce } from '../../animations/variants';

export default function PlatformFeaturesSection() {
  return (
    <section className="py-20 sm:py-28 bg-[#F7F9FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Platform Capabilities"
          title="Everything Your Global Workforce Needs."
          description="Modular products engineered to work seamlessly together—whether you are hiring one contractor or running payroll across continents."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {PRODUCTS.map((product) => (
            <motion.div
              key={product.slug}
              variants={fadeInUp}
              className={`group relative rounded-3xl bg-white border border-[#E7EBF2] p-7 sm:p-8 shadow-xs hover:shadow-xl hover:shadow-[#101B2D]/6 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden ${product.layoutSpan}`}
            >
              {/* Subtle top gradient accent bar */}
              <div
                className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${product.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
              />

              <div>
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#625BFF]/10 text-[#625BFF] flex items-center justify-center group-hover:bg-[#625BFF] group-hover:text-white transition-colors duration-300">
                    <Icon name={product.icon} className="w-6 h-6" />
                  </div>
                  {product.badge && (
                    <span className="px-2.5 py-1 rounded-full bg-[#F7F9FC] border border-[#E7EBF2] text-[11px] font-semibold text-[#101B2D]">
                      {product.badge}
                    </span>
                  )}
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-[#101B2D] tracking-tight">
                  {product.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-[#697586] leading-relaxed max-w-xl">
                  {product.shortDesc}
                </p>

                {/* Highlight pills for wide cards */}
                {product.layoutSpan.includes('col-span-2') && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {product.highlights.slice(0, 3).map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center px-3 py-1 rounded-lg bg-[#F7F9FC] border border-[#E7EBF2] text-xs font-medium text-[#172033]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-7 pt-5 border-t border-[#E7EBF2] flex items-center justify-between">
                <Link
                  to={`/products/${product.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#625BFF] hover:text-[#5048E5] transition-colors"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <span className="text-xs text-[#697586] font-medium">
                  {product.stats[0].value}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
