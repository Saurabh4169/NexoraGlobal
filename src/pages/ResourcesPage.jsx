import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, BookOpen, Newspaper, FileText } from 'lucide-react';
import { BLOG_POSTS, GUIDES, CASE_STUDIES, FAQS } from '../data/resources';
import SectionHeader from '../components/common/SectionHeader';
import FinalCTASection from '../components/sections/FinalCTASection';
import { pageTransition } from '../animations/variants';

export default function ResourcesPage() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <motion.div variants={pageTransition} initial="initial" animate="animate" exit="exit">
      <section className="py-16 sm:py-24 bg-[#F7F9FC] border-b border-[#E7EBF2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex px-3 py-1 rounded-full bg-[#625BFF]/10 text-[#625BFF] text-xs font-semibold uppercase tracking-wider mb-4">
            Resources
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#101B2D] tracking-tight">
            Insights for Building Borderless Teams.
          </h1>
          <p className="mt-4 text-lg text-[#697586]">
            Illustrative articles, hiring guides, case study templates, and answers to common global
            workforce questions.
          </p>
        </div>
      </section>

      {/* Blog */}
      <section id="blog" className="scroll-mt-24 py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-[#625BFF] font-semibold text-sm mb-3">
            <Newspaper className="w-4 h-4" /> Blog
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#101B2D] mb-8">Latest Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.id}
                className="rounded-2xl bg-[#F7F9FC] border border-[#E7EBF2] p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="px-2.5 py-1 rounded-full bg-white border border-[#E7EBF2] text-[11px] font-semibold text-[#625BFF]">
                    {post.category}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#101B2D] leading-snug">{post.title}</h3>
                  <p className="mt-2.5 text-sm text-[#697586] leading-relaxed">{post.excerpt}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#E7EBF2] text-xs text-[#697586] flex justify-between">
                  <span>{post.date}</span>
                  <span>{post.readTime}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Guides */}
      <section id="guides" className="scroll-mt-24 py-16 sm:py-20 bg-[#F7F9FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-[#625BFF] font-semibold text-sm mb-3">
            <BookOpen className="w-4 h-4" /> Hiring Guides
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#101B2D] mb-8">Practical Playbooks</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {GUIDES.map((g) => (
              <div key={g.title} className="rounded-2xl bg-white border border-[#E7EBF2] p-6">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#625BFF]">
                  {g.tag}
                </span>
                <h3 className="mt-2 text-lg font-bold text-[#101B2D]">{g.title}</h3>
                <p className="mt-2 text-sm text-[#697586]">{g.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section id="case-studies" className="scroll-mt-24 py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-[#625BFF] font-semibold text-sm mb-3">
            <FileText className="w-4 h-4" /> Case Studies
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#101B2D] mb-8">Illustrative Scenarios</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CASE_STUDIES.map((cs) => (
              <div
                key={cs.company}
                className="rounded-3xl bg-[#101B2D] text-white p-8 flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-semibold text-[#A8D8FF]">{cs.company}</span>
                  <h3 className="mt-3 text-xl font-bold leading-snug">{cs.title}</h3>
                  <p className="mt-3 text-sm text-slate-300 leading-relaxed">{cs.summary}</p>
                </div>
                <p className="mt-6 text-2xl font-extrabold text-[#A8D8FF]">{cs.metric}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className="scroll-mt-24 py-16 sm:py-24 bg-[#F7F9FC]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="FAQs" title="Frequently Asked Questions" />
          <div className="mt-10 space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="rounded-2xl bg-white border border-[#E7EBF2] overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-semibold text-[#101B2D] cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#625BFF] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-[#697586] leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <FinalCTASection />
    </motion.div>
  );
}
