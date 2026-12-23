import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Lock, FileText, Eye, CheckCircle2, Globe2 } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import { fadeInUp, staggerContainer, viewportOnce } from '../../animations/variants';

const PILLARS = [
  {
    icon: Globe2,
    title: 'International Employment Compliance',
    description: 'Structured contract templates and country checklists designed around local labor norms.',
  },
  {
    icon: Lock,
    title: 'Secure Workforce Data Management',
    description: 'Role-scoped workspace architecture built for protecting employee and contractor records.',
  },
  {
    icon: CheckCircle2,
    title: 'Payroll Accuracy Workflows',
    description: 'Multi-step review, variance alerts, and clear audit trails prior to every disbursement.',
  },
  {
    icon: FileText,
    title: 'Centralized Document Management',
    description: 'Store offer letters, NDAs, IP assignments, and tax forms in one organized vault.',
  },
  {
    icon: ShieldCheck,
    title: 'Access Control Concepts',
    description: 'Granular permissions for finance approvers, HR managers, and read-only executives.',
  },
  {
    icon: Eye,
    title: 'Compliance Monitoring',
    description: 'Stay informed about evolving statutory rules and upcoming regulatory deadlines.',
  },
];

export default function ComplianceSecuritySection() {
  return (
    <section className="py-20 sm:py-28 bg-[#F7F9FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Trust & Governance"
          title="Global Growth. Local Compliance. Complete Confidence."
          description="Built with structured workflows, clear audit trails, and modern access control concepts to help teams expand responsibly. (No third-party certifications claimed in this demo.)"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {PILLARS.map((item) => {
            const ItemIcon = item.icon;
            return (
              <motion.div
                key={item.title}
                variants={fadeInUp}
                className="rounded-2xl bg-white border border-[#E7EBF2] p-6 shadow-xs hover:shadow-md transition-shadow"
              >
                <div className="w-11 h-11 rounded-xl bg-[#101B2D] text-[#A8D8FF] flex items-center justify-center mb-4">
                  <ItemIcon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#101B2D]">{item.title}</h3>
                <p className="mt-2 text-sm text-[#697586] leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
