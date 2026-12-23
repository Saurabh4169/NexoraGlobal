import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
} from 'recharts';
import { Bell, CalendarClock, CheckCircle2, Users, Wallet, Globe2, TrendingUp } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import { fadeInUp, viewportOnce } from '../../animations/variants';

const PAYROLL_TREND = [
  { month: 'Jul', total: 412, contractors: 118 },
  { month: 'Aug', total: 438, contractors: 124 },
  { month: 'Sep', total: 465, contractors: 131 },
  { month: 'Oct', total: 492, contractors: 139 },
  { month: 'Nov', total: 528, contractors: 146 },
  { month: 'Dec', total: 564, contractors: 158 },
];

const COUNTRY_DISTRIBUTION = [
  { country: 'US', count: 68 },
  { country: 'UK', count: 44 },
  { country: 'DE', count: 38 },
  { country: 'IN', count: 42 },
  { country: 'CA', count: 30 },
  { country: 'SG', count: 26 },
];

const RECENT_ACTIVITY = [
  { title: 'Germany Payroll Approved', time: '12m ago', status: 'Completed' },
  { title: 'New Contractor Onboarded (Brazil)', time: '1h ago', status: 'Verified' },
  { title: 'UK Statutory Filing Preview Ready', time: '3h ago', status: 'Review' },
];

const UPCOMING_PAYMENTS = [
  { label: 'North America EOR Cycle', date: 'Dec 28', amount: '$248,400' },
  { label: 'EMEA Contractor Batch', date: 'Dec 30', amount: '€64,900' },
  { label: 'APAC Direct Payroll', date: 'Jan 02', amount: 'S$112,300' },
];

export default function DashboardPreviewSection() {
  const wrapperRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start 0.92', 'start 0.35'],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [36, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.45, 1], [0.4, 0.9, 1]);

  return (
    <section ref={wrapperRef} className="py-20 sm:py-28 bg-[#F7F9FC] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Platform Dashboard"
          title="One Intelligent Platform. Complete Workforce Visibility."
          description="Monitor global headcount, payroll analytics, upcoming disbursements, and compliance notifications in one calm, unified interface."
        />

        <motion.div
          style={{ scale, y, opacity }}
          className="mt-14 rounded-xl bg-white border border-[#E7EBF2] shadow-2xl shadow-[#101B2D]/8 overflow-hidden will-change-transform"
        >
          {/* Clean Light App Header */}
          <div className="px-5 sm:px-6 py-3.5 bg-[#F7F9FC] border-b border-[#E7EBF2] text-[#101B2D] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#625BFF]" />
              <span className="text-xs sm:text-sm font-bold tracking-tight">
                Nexora Command Center
              </span>
            </div>
            <div className="flex items-center gap-3 text-xs text-[#697586]">
              <span className="inline-flex items-center gap-1.5 bg-white border border-[#E7EBF2] text-[#101B2D] font-medium px-2.5 py-1 rounded-full">
                <Bell className="w-3.5 h-3.5 text-[#625BFF]" /> 3 HR Alerts
              </span>
              <span className="hidden sm:inline-block text-[#697586]">
                Illustrative marketing preview
              </span>
            </div>
          </div>

          <div className="p-5 sm:p-8 space-y-6">
            {/* KPI Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Total Employees', value: '248', sub: '+14 this quarter', icon: Users, color: 'text-[#625BFF] bg-[#625BFF]/10' },
                { label: 'Active Contractors', value: '86', sub: '18 countries', icon: Globe2, color: 'text-sky-600 bg-sky-50' },
                { label: 'Monthly Payroll (Est.)', value: '$564K', sub: 'USD equivalent', icon: Wallet, color: 'text-emerald-600 bg-emerald-50' },
                { label: 'On-Time Approvals', value: '99.4%', sub: 'Demo metric', icon: TrendingUp, color: 'text-[#101B2D] bg-[#101B2D]/8' },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-lg bg-[#F7F9FC] border border-[#E7EBF2] p-4 flex items-start justify-between"
                >
                  <div>
                    <p className="text-xs font-medium text-[#697586]">{kpi.label}</p>
                    <p className="text-2xl font-extrabold text-[#101B2D] mt-1">{kpi.value}</p>
                    <p className="text-[11px] text-[#697586] mt-0.5">{kpi.sub}</p>
                  </div>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${kpi.color}`}>
                    <kpi.icon className="w-5 h-5" />
                  </div>
                </div>
              ))}
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 rounded-lg border border-[#E7EBF2] p-5">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-sm font-bold text-[#101B2D]">Payroll Analytics ($K)</h3>
                    <p className="text-xs text-[#697586]">6-month illustrative trend: total vs. contractors</p>
                  </div>
                </div>
                <div className="h-60 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={PAYROLL_TREND} margin={{ top: 6, right: 8, left: -18, bottom: 0 }}>
                      <defs>
                        <linearGradient id="nexoraTotal" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#625BFF" stopOpacity={0.28} />
                          <stop offset="95%" stopColor="#625BFF" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="nexoraContractors" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#A8D8FF" stopOpacity={0.5} />
                          <stop offset="95%" stopColor="#A8D8FF" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E7EBF2" vertical={false} />
                      <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#697586' }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 12, fill: '#697586' }} axisLine={false} tickLine={false} />
                      <Tooltip
                        contentStyle={{
                          borderRadius: '12px',
                          border: '1px solid #E7EBF2',
                          boxShadow: '0 8px 24px rgba(16,27,45,0.08)',
                          fontSize: '12px',
                        }}
                      />
                      <Area type="monotone" dataKey="total" name="Total Payroll ($K)" stroke="#625BFF" strokeWidth={2.5} fill="url(#nexoraTotal)" />
                      <Area type="monotone" dataKey="contractors" name="Contractors ($K)" stroke="#38BDF8" strokeWidth={2} fill="url(#nexoraContractors)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-lg border border-[#E7EBF2] p-5">
                <div className="mb-4">
                  <h3 className="text-sm font-bold text-[#101B2D]">Team Distribution by Country</h3>
                  <p className="text-xs text-[#697586]">Top illustrative hubs</p>
                </div>
                <div className="h-60 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={COUNTRY_DISTRIBUTION} margin={{ top: 6, right: 8, left: -24, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E7EBF2" vertical={false} />
                      <XAxis dataKey="country" tick={{ fontSize: 12, fill: '#697586' }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 12, fill: '#697586' }} axisLine={false} tickLine={false} />
                      <Tooltip
                        cursor={{ fill: '#F7F9FC' }}
                        contentStyle={{
                          borderRadius: '12px',
                          border: '1px solid #E7EBF2',
                          fontSize: '12px',
                        }}
                      />
                      <Bar dataKey="count" name="Team Members" fill="#625BFF" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Bottom Activity & Upcoming Payments */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="rounded-lg border border-[#E7EBF2] p-5">
                <h3 className="text-sm font-bold text-[#101B2D] mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#625BFF]" /> Recent Activity
                </h3>
                <div className="space-y-3">
                  {RECENT_ACTIVITY.map((item) => (
                    <div
                      key={item.title}
                      className="flex items-center justify-between gap-3 py-2 border-b border-[#E7EBF2] last:border-b-0"
                    >
                      <div>
                        <p className="text-sm font-medium text-[#172033]">{item.title}</p>
                        <p className="text-xs text-[#697586]">{item.time}</p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-[#F7F9FC] border border-[#E7EBF2] text-[11px] font-semibold text-[#101B2D] shrink-0">
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-lg border border-[#E7EBF2] p-5">
                <h3 className="text-sm font-bold text-[#101B2D] mb-4 flex items-center gap-2">
                  <CalendarClock className="w-4 h-4 text-[#625BFF]" /> Upcoming Payments
                </h3>
                <div className="space-y-3">
                  {UPCOMING_PAYMENTS.map((pay) => (
                    <div
                      key={pay.label}
                      className="flex items-center justify-between gap-3 py-2 border-b border-[#E7EBF2] last:border-b-0"
                    >
                      <div>
                        <p className="text-sm font-medium text-[#172033]">{pay.label}</p>
                        <p className="text-xs text-[#697586]">Scheduled: {pay.date}</p>
                      </div>
                      <span className="text-sm font-bold text-[#101B2D] shrink-0">{pay.amount}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
