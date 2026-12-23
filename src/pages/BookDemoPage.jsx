import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ShieldCheck, Globe2, Clock } from 'lucide-react';
import Button from '../components/common/Button';
import { COUNTRIES } from '../data/countries';
import { pageTransition } from '../animations/variants';

const SERVICES = [
  'Global Payroll',
  'Employer of Record (EOR)',
  'Contractor Management',
  'Global HR Management',
  'Global Benefits',
  'Compliance Management',
];

const INITIAL_FORM = {
  fullName: '',
  workEmail: '',
  companyName: '',
  employees: '11–50',
  country: 'United States',
  service: 'Employer of Record (EOR)',
  message: '',
};

export default function BookDemoPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = 'Full name is required.';
    if (!form.workEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.workEmail)) {
      e.workEmail = 'Enter a valid work email address.';
    }
    if (!form.companyName.trim()) e.companyName = 'Company name is required.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    // Demo submission state only — no local storage or external transmission
    setSubmitted(true);
  };

  return (
    <motion.div variants={pageTransition} initial="initial" animate="animate" exit="exit">
      <section className="py-16 sm:py-24 bg-[#F7F9FC] min-h-[82vh]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Pitch */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-flex px-3 py-1 rounded-full bg-[#625BFF]/10 text-[#625BFF] text-xs font-semibold uppercase tracking-wider">
              Book a Demo
            </span>
            <h1 className="text-4xl font-extrabold text-[#101B2D] tracking-tight leading-tight">
              See Nexora Global in Action.
            </h1>
            <p className="text-base text-[#697586] leading-relaxed">
              Get a personalized walkthrough of how Nexora Global unifies international hiring, EOR,
              payroll, contractors, and compliance in one platform.
            </p>

            <div className="space-y-4 pt-2">
              {[
                { icon: Globe2, text: 'Explore country-specific employment workflows' },
                { icon: Clock, text: 'Review consolidated payroll & contractor payouts' },
                { icon: ShieldCheck, text: 'Demo form only — zero sensitive data persisted' },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3 text-sm text-[#172033]">
                  <div className="w-9 h-9 rounded-xl bg-white border border-[#E7EBF2] text-[#625BFF] flex items-center justify-center shrink-0">
                    <item.icon className="w-4.5 h-4.5" />
                  </div>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7 rounded-3xl bg-white border border-[#E7EBF2] p-7 sm:p-10 shadow-xl shadow-[#101B2D]/6">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-5">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#101B2D]">
                  Demo Request Confirmed
                </h2>
                <p className="mt-3 text-sm text-[#697586] max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-[#101B2D]">{form.fullName}</strong>. This is a
                  clearly identified <strong className="text-[#625BFF]">demo submission</strong> for{' '}
                  {form.companyName} ({form.service}). No data was saved to local storage or sent to
                  an external server.
                </p>
                <Button
                  className="mt-7"
                  variant="secondary"
                  onClick={() => {
                    setSubmitted(false);
                    setForm(INITIAL_FORM);
                  }}
                >
                  Submit Another Demo Request
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#697586] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Jordan Ellis"
                      className="w-full rounded-xl border border-[#E7EBF2] bg-[#F7F9FC] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#625BFF]"
                    />
                    {errors.fullName && <p className="text-xs text-rose-500 mt-1">{errors.fullName}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#697586] mb-1.5">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      value={form.workEmail}
                      onChange={(e) => setForm({ ...form, workEmail: e.target.value })}
                      placeholder="jordan@company.com"
                      className="w-full rounded-xl border border-[#E7EBF2] bg-[#F7F9FC] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#625BFF]"
                    />
                    {errors.workEmail && <p className="text-xs text-rose-500 mt-1">{errors.workEmail}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#697586] mb-1.5">
                      Company Name *
                    </label>
                    <input
                      type="text"
                      value={form.companyName}
                      onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                      placeholder="Acme Global Inc."
                      className="w-full rounded-xl border border-[#E7EBF2] bg-[#F7F9FC] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#625BFF]"
                    />
                    {errors.companyName && <p className="text-xs text-rose-500 mt-1">{errors.companyName}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#697586] mb-1.5">
                      Number of Employees
                    </label>
                    <select
                      value={form.employees}
                      onChange={(e) => setForm({ ...form, employees: e.target.value })}
                      className="w-full rounded-xl border border-[#E7EBF2] bg-[#F7F9FC] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#625BFF]"
                    >
                      {['1–10', '11–50', '51–200', '201–1,000', '1,000+'].map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#697586] mb-1.5">
                      Country
                    </label>
                    <select
                      value={form.country}
                      onChange={(e) => setForm({ ...form, country: e.target.value })}
                      className="w-full rounded-xl border border-[#E7EBF2] bg-[#F7F9FC] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#625BFF]"
                    >
                      {COUNTRIES.map((c) => (
                        <option key={c.code} value={c.name}>
                          {c.flag} {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#697586] mb-1.5">
                      Service of Interest
                    </label>
                    <select
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full rounded-xl border border-[#E7EBF2] bg-[#F7F9FC] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#625BFF]"
                    >
                      {SERVICES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#697586] mb-1.5">
                    Additional Message
                  </label>
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share your hiring goals or target timeline..."
                    className="w-full rounded-xl border border-[#E7EBF2] bg-[#F7F9FC] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#625BFF]"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full">
                  Request Your Demo
                </Button>
                <p className="text-[11px] text-center text-[#697586]">
                  Demo frontend form — no sensitive information is stored in localStorage.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
