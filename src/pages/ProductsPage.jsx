import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import Icon from '../components/common/Icon';
import Button from '../components/common/Button';
import FinalCTASection from '../components/sections/FinalCTASection';
import { pageTransition } from '../animations/variants';

export default function ProductsPage() {
  const { slug } = useParams();

  if (slug) {
    const product = PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];
    return (
      <motion.div variants={pageTransition} initial="initial" animate="animate" exit="exit">
        <section className="py-16 sm:py-24 bg-[#F7F9FC] border-b border-[#E7EBF2]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#697586] hover:text-[#625BFF] mb-8"
            >
              <ArrowLeft className="w-4 h-4" /> Back to all products
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7">
                <div className="w-14 h-14 rounded-2xl bg-[#625BFF]/10 text-[#625BFF] flex items-center justify-center mb-6">
                  <Icon name={product.icon} className="w-7 h-7" />
                </div>
                <h1 className="text-4xl sm:text-5xl font-extrabold text-[#101B2D] tracking-tight">
                  {product.title}
                </h1>
                <p className="mt-5 text-lg text-[#697586] leading-relaxed">{product.overview}</p>

                <div className="mt-8 flex flex-wrap gap-3.5">
                  <Button to="/book-a-demo" size="lg">
                    Book a Demo <ArrowRight className="w-4 h-4" />
                  </Button>
                  <Button to="/#calculators" variant="secondary" size="lg">
                    Estimate Costs
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-3xl bg-white border border-[#E7EBF2] p-7 shadow-lg shadow-[#101B2D]/6 space-y-5">
                  <h2 className="text-base font-bold text-[#101B2D]">Key Capabilities</h2>
                  <ul className="space-y-3.5">
                    {product.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-3 text-sm text-[#172033]">
                        <CheckCircle2 className="w-5 h-5 text-[#625BFF] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-5 border-t border-[#E7EBF2] grid grid-cols-3 gap-3 text-center">
                    {product.stats.map((s) => (
                      <div key={s.label}>
                        <p className="text-lg font-extrabold text-[#101B2D]">{s.value}</p>
                        <p className="text-[11px] text-[#697586]">{s.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <FinalCTASection />
      </motion.div>
    );
  }

  return (
    <motion.div variants={pageTransition} initial="initial" animate="animate" exit="exit">
      <section className="py-16 sm:py-24 bg-[#F7F9FC] border-b border-[#E7EBF2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex px-3 py-1 rounded-full bg-[#625BFF]/10 text-[#625BFF] text-xs font-semibold uppercase tracking-wider mb-4">
            Nexora Platform Suite
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#101B2D] tracking-tight">
            One Platform. Every Workforce Module.
          </h1>
          <p className="mt-4 text-lg text-[#697586] max-w-2xl mx-auto">
            Explore our modular global HR, payroll, EOR, contractor management, benefits, and
            compliance products.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {PRODUCTS.map((product) => (
            <div
              key={product.slug}
              className="rounded-3xl bg-[#F7F9FC] border border-[#E7EBF2] p-7 flex flex-col justify-between hover:bg-white hover:shadow-xl hover:shadow-[#101B2D]/6 transition-all"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#625BFF]/10 text-[#625BFF] flex items-center justify-center mb-5">
                  <Icon name={product.icon} className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-bold text-[#101B2D]">{product.title}</h2>
                <p className="mt-2.5 text-sm text-[#697586] leading-relaxed">{product.shortDesc}</p>
              </div>
              <div className="mt-6 pt-5 border-t border-[#E7EBF2]">
                <Link
                  to={`/products/${product.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#625BFF] hover:text-[#5048E5]"
                >
                  Explore {product.title} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
      <FinalCTASection />
    </motion.div>
  );
}
