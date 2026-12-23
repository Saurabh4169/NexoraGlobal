import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { COUNTRIES, REGIONS } from '../data/countries';
import Button from '../components/common/Button';
import FinalCTASection from '../components/sections/FinalCTASection';
import { pageTransition } from '../animations/variants';

export default function CountriesPage() {
  const { code } = useParams();
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState('All');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return COUNTRIES.filter((c) => {
      const matchRegion = region === 'All' || c.region === region;
      const matchSearch = !q || c.name.toLowerCase().includes(q) || c.region.toLowerCase().includes(q);
      return matchRegion && matchSearch;
    });
  }, [search, region]);

  if (code) {
    const country = COUNTRIES.find((c) => c.code.toLowerCase() === code.toLowerCase()) || COUNTRIES[0];
    return (
      <motion.div variants={pageTransition} initial="initial" animate="animate" exit="exit">
        <section className="py-16 sm:py-24 bg-[#F7F9FC] border-b border-[#E7EBF2]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              to="/countries"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#697586] hover:text-[#625BFF] mb-8"
            >
              <ArrowLeft className="w-4 h-4" /> Back to country directory
            </Link>

            <div className="flex items-center gap-4 mb-5">
              <span className="text-5xl">{country.flag}</span>
              <div>
                <h1 className="text-4xl font-extrabold text-[#101B2D]">Hiring in {country.name}</h1>
                <p className="text-sm text-[#697586]">
                  {country.region} · Currency: {country.currency} · Illustrative demo guide
                </p>
              </div>
            </div>

            <p className="text-lg text-[#697586] leading-relaxed max-w-3xl">{country.summary}</p>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Payroll Cycle', value: country.payrollCycle },
                { label: 'Paid Leave', value: country.paidLeave },
                { label: 'Notice Period', value: country.noticePeriod },
                { label: 'Probation Period', value: country.probation },
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl bg-white border border-[#E7EBF2] p-5">
                  <p className="text-xs font-medium text-[#697586]">{stat.label}</p>
                  <p className="text-sm font-bold text-[#101B2D] mt-1">{stat.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-3xl bg-[#101B2D] text-white p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#A8D8FF] font-semibold">
                  Illustrative Employer Burden
                </p>
                <p className="text-3xl font-extrabold mt-1">
                  ~{Math.round(country.employerTaxRate * 100)}%
                </p>
                <div className="mt-2 flex flex-wrap gap-4 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#A8D8FF]" /> EOR Available
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#A8D8FF]" /> Global Payroll
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#A8D8FF]" /> Contractors
                  </span>
                </div>
              </div>
              <Button to="/book-a-demo" size="lg">
                Hire in {country.name} <ArrowRight className="w-4 h-4" />
              </Button>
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
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex px-3 py-1 rounded-full bg-[#625BFF]/10 text-[#625BFF] text-xs font-semibold uppercase tracking-wider mb-4">
            Global Country Directory
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#101B2D] tracking-tight">
            Explore Global Hiring Markets.
          </h1>
          <p className="mt-4 text-lg text-[#697586]">
            Browse illustrative employment snapshots, statutory leave, and payroll cycles across our
            demo country list.
          </p>

          <div className="mt-8 max-w-md mx-auto relative">
            <Search className="w-4.5 h-4.5 text-[#697586] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search countries..."
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-[#E7EBF2] text-sm focus:outline-none focus:ring-2 focus:ring-[#625BFF]"
            />
          </div>

          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {REGIONS.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRegion(r)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  region === r
                    ? 'bg-[#101B2D] text-white'
                    : 'bg-white border border-[#E7EBF2] text-[#697586] hover:text-[#101B2D]'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="text-center py-12 text-[#697586]">
              No countries match your current filter. Try clearing your search.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((country) => (
                <Link
                  key={country.code}
                  to={`/countries/${country.code.toLowerCase()}`}
                  className="group rounded-2xl bg-[#F7F9FC] border border-[#E7EBF2] p-6 hover:bg-white hover:shadow-lg hover:shadow-[#101B2D]/6 transition-all"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-3xl">{country.flag}</span>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white border border-[#E7EBF2] text-[#697586]">
                      {country.currency}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-[#101B2D] group-hover:text-[#625BFF] transition-colors">
                    {country.name}
                  </h2>
                  <p className="text-xs text-[#697586] mt-0.5">{country.region}</p>
                  <p className="text-xs text-[#172033] mt-3 line-clamp-2">{country.summary}</p>
                  <div className="mt-4 pt-4 border-t border-[#E7EBF2] flex items-center justify-between text-xs font-semibold text-[#625BFF]">
                    <span>View guide</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <FinalCTASection />
    </motion.div>
  );
}
