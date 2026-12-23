import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Sparkles, UserCheck, BarChart3, CheckCircle2 } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';

const AI_FEATURES = [
  {
    id: 'assistant',
    title: 'AI HR Assistant',
    description:
      'Instant conceptual guidance on leave policies, onboarding steps, and country-specific hiring questions.',
    icon: Bot,
    previewTitle: 'HR Assistant Preview (Simulated UI)',
    prompt: '“What is the typical statutory paid leave in Germany?”',
    response:
      'Statutory minimum is 20 days per year for a 5-day workweek, though many employers offer 25–30 days customarily.',
    tags: ['Policy Lookup', 'Onboarding Q&A'],
  },
  {
    id: 'payroll-insights',
    title: 'Intelligent Payroll Insights',
    description:
      'Spot unexpected variances, overtime spikes, and currency shifts before you approve a global payroll cycle.',
    icon: Sparkles,
    previewTitle: 'Variance Summary (Simulated UI)',
    prompt: 'December Payroll Cycle Anomaly Scan',
    response:
      '3 items flagged for review: 1 bonus adjustment in the UK, 1 updated tax bracket in Canada, and 1 new contractor milestone in Singapore.',
    tags: ['Anomaly Flags', 'FX Preview'],
  },
  {
    id: 'onboarding',
    title: 'Automated Employee Onboarding',
    description:
      'Generate localized checklists, collect identity documents, and track signature milestones automatically.',
    icon: UserCheck,
    previewTitle: 'Onboarding Workflow (Simulated UI)',
    prompt: 'New Hire: Senior Product Designer (Netherlands)',
    response:
      'Contract sent ✓ · Tax ID verified ✓ · Equipment stipend approved ✓ · First payroll enrolled (Pending start date).',
    tags: ['Auto Checklists', 'Document Tracking'],
  },
  {
    id: 'analytics',
    title: 'Workforce Analytics',
    description:
      'Compare regional compensation bands, total employer costs, and headcount growth in plain language.',
    icon: BarChart3,
    previewTitle: 'Executive Digest (Simulated UI)',
    prompt: 'Q4 Global Workforce Snapshot',
    response:
      'EMEA grew 18% this quarter with balanced EOR-to-contractor ratios. Projected annual savings from vendor consolidation shown in demo view.',
    tags: ['Budget Planning', 'Trend Summaries'],
  },
];

export default function AIAutomationSection() {
  const [activeId, setActiveId] = useState(AI_FEATURES[0].id);
  const active = AI_FEATURES.find((f) => f.id === activeId) || AI_FEATURES[0];

  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Intelligent Automation"
          title="Work Smarter. Let AI Handle the Busywork."
          description="Explore conceptual UI demonstrations showing how intelligent workflows reduce repetitive HR and payroll tasks. (Illustrative frontend preview — no live AI integration.)"
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Feature Selector Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {AI_FEATURES.map((feat) => {
              const isActive = feat.id === activeId;
              const FeatIcon = feat.icon;
              return (
                <button
                  key={feat.id}
                  type="button"
                  onClick={() => setActiveId(feat.id)}
                  className={`text-left rounded-2xl p-5 border transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#101B2D] text-white border-[#101B2D] shadow-lg shadow-[#101B2D]/15'
                      : 'bg-[#F7F9FC] text-[#172033] border-[#E7EBF2] hover:border-[#625BFF]/50'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${
                      isActive ? 'bg-[#625BFF] text-white' : 'bg-white text-[#625BFF] border border-[#E7EBF2]'
                    }`}
                  >
                    <FeatIcon className="w-5 h-5" />
                  </div>
                  <h3 className={`text-base font-bold ${isActive ? 'text-white' : 'text-[#101B2D]'}`}>
                    {feat.title}
                  </h3>
                  <p
                    className={`mt-1.5 text-xs leading-relaxed ${
                      isActive ? 'text-slate-300' : 'text-[#697586]'
                    }`}
                  >
                    {feat.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Interactive Demonstration Card */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="rounded-3xl bg-gradient-to-br from-[#101B2D] via-[#15243B] to-[#1D2F4E] p-7 sm:p-9 text-white shadow-2xl shadow-[#101B2D]/18 border border-white/10"
              >
                <div className="flex items-center justify-between gap-2 mb-6">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#A8D8FF]">
                    <Sparkles className="w-4 h-4" />
                    {active.previewTitle}
                  </span>
                  <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/10 text-slate-300">
                    Demo Preview
                  </span>
                </div>

                <div className="rounded-2xl bg-white/8 border border-white/10 p-4 mb-4">
                  <p className="text-[11px] uppercase tracking-wider text-slate-400 mb-1">Input / Trigger</p>
                  <p className="text-sm font-medium text-white">{active.prompt}</p>
                </div>

                <div className="rounded-2xl bg-[#625BFF]/20 border border-[#625BFF]/40 p-5">
                  <p className="text-[11px] uppercase tracking-wider text-[#A8D8FF] mb-1.5 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Automated Output
                  </p>
                  <p className="text-sm leading-relaxed text-slate-100">{active.response}</p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {active.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-white/10 text-xs font-medium text-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
