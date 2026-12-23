import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Globe, Mail, Share2, MessageCircle } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';

const FOOTER_COLUMNS = [
  {
    title: 'Products',
    links: [
      { label: 'Global Payroll', to: '/products/global-payroll' },
      { label: 'Employer of Record', to: '/products/employer-of-record' },
      { label: 'Contractor Management', to: '/products/contractor-management' },
      { label: 'Global HR', to: '/products/global-hr' },
      { label: 'Benefits', to: '/products/global-benefits' },
      { label: 'Compliance', to: '/products/compliance-management' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { label: 'Startups', to: '/solutions#startups' },
      { label: 'Small Businesses', to: '/solutions#small-business' },
      { label: 'Mid-Market', to: '/solutions#mid-market' },
      { label: 'Enterprise', to: '/solutions#enterprise' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Blog', to: '/resources#blog' },
      { label: 'Guides', to: '/resources#guides' },
      { label: 'Case Studies', to: '/resources#case-studies' },
      { label: 'FAQs', to: '/resources#faqs' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Contact', to: '/contact' },
      { label: 'Careers', to: '/about#careers' },
      { label: 'Partners', to: '/contact' },
    ],
  },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid work email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#101B2D] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12 border-b border-white/10">
          {/* Brand + Newsletter */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo dark />
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              One Platform. Every Workforce. Everywhere. Built to help modern teams hire, manage,
              and pay employees and contractors across borders.
            </p>

            <div className="pt-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-white mb-2.5">
                Subscribe to global hiring insights
              </p>
              {subscribed ? (
                <div className="flex items-center gap-2 text-sm text-[#A8D8FF] bg-white/5 border border-[#A8D8FF]/20 rounded-xl px-4 py-3">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Demo subscription confirmed — thanks for joining!</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} noValidate className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    aria-label="Work email for newsletter"
                    className="flex-1 bg-white/8 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#625BFF]"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-1.5 bg-[#625BFF] hover:bg-[#5048E5] text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors cursor-pointer shrink-0"
                  >
                    Subscribe <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
              {error && <p className="text-xs text-rose-400 mt-1.5">{error}</p>}
            </div>
          </div>

          {/* Link Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="text-sm font-semibold text-white mb-4">{col.title}</h3>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-sm text-slate-400 hover:text-white transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-6 gap-y-2">
            <span>© {new Date().getFullYear()} Nexora Global. All rights reserved.</span>
            <Link to="/about" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/about" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <span className="text-slate-500">Illustrative demo website — not live payroll data.</span>
          </div>

          <div className="flex items-center gap-3">
            {[
              { icon: Globe, label: 'Global Site' },
              { icon: Mail, label: 'Email' },
              { icon: Share2, label: 'Share' },
              { icon: MessageCircle, label: 'Community' },
            ].map(({ icon: SocialIcon, label }) => (
              <a
                key={label}
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                aria-label={label}
                className="w-8 h-8 rounded-lg bg-white/6 hover:bg-[#625BFF] text-slate-300 hover:text-white flex items-center justify-center transition-colors"
              >
                <SocialIcon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
