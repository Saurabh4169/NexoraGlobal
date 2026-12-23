import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Mail, MessageSquare, Send } from 'lucide-react';
import Button from '../components/common/Button';
import { pageTransition } from '../animations/variants';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Full name is required.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = 'Please enter a valid work email.';
    }
    if (!form.message.trim()) e.message = 'Please include a short message.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  return (
    <motion.div variants={pageTransition} initial="initial" animate="animate" exit="exit">
      <section className="py-16 sm:py-24 bg-[#F7F9FC] min-h-[75vh]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <span className="inline-flex px-3 py-1 rounded-full bg-[#625BFF]/10 text-[#625BFF] text-xs font-semibold uppercase tracking-wider mb-4">
              Contact Us
            </span>
            <h1 className="text-4xl font-extrabold text-[#101B2D] tracking-tight">
              Let’s Talk About Your Global Team.
            </h1>
            <p className="mt-4 text-base text-[#697586] leading-relaxed">
              Have questions about Employer of Record, global payroll, or contractor management?
              Send us a message through this demo contact form.
            </p>
            <div className="mt-8 space-y-4 text-sm text-[#172033]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#E7EBF2] flex items-center justify-center text-[#625BFF]">
                  <Mail className="w-5 h-5" />
                </div>
                <span>hello@nexoraglobal.example (Demo)</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#E7EBF2] flex items-center justify-center text-[#625BFF]">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <span>No data is stored in localStorage or sent externally.</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-white border border-[#E7EBF2] p-7 sm:p-9 shadow-lg shadow-[#101B2D]/6">
            {submitted ? (
              <div className="text-center py-10">
                <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="text-2xl font-bold text-[#101B2D]">Message Received (Demo Mode)</h2>
                <p className="mt-2 text-sm text-[#697586] max-w-md mx-auto">
                  Thanks, {form.name}. This is a simulated frontend submission ready for future
                  backend integration.
                </p>
                <Button
                  className="mt-6"
                  variant="secondary"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: '', email: '', subject: '', message: '' });
                  }}
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#697586] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl border border-[#E7EBF2] bg-[#F7F9FC] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#625BFF]"
                    placeholder="Alex Morgan"
                  />
                  {errors.name && <p className="text-xs text-rose-500 mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#697586] mb-1.5">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-xl border border-[#E7EBF2] bg-[#F7F9FC] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#625BFF]"
                    placeholder="alex@company.com"
                  />
                  {errors.email && <p className="text-xs text-rose-500 mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#697586] mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full rounded-xl border border-[#E7EBF2] bg-[#F7F9FC] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#625BFF]"
                    placeholder="Global Payroll Inquiry"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#697586] mb-1.5">
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full rounded-xl border border-[#E7EBF2] bg-[#F7F9FC] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#625BFF]"
                    placeholder="Tell us about your team and target markets..."
                  />
                  {errors.message && <p className="text-xs text-rose-500 mt-1">{errors.message}</p>}
                </div>

                <Button type="submit" size="lg" className="w-full">
                  Send Message <Send className="w-4 h-4" />
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
