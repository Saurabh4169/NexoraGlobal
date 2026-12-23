import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowRight, CheckCircle2, Globe2, MapPin } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import SpotlightCard from '../common/SpotlightCard';
import { COUNTRIES, REGIONS } from '../../data/countries';
import worldMapImg from '../../assets/world-map.jpg';

export default function GlobalCoverageSection() {
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState('All');
  const [selectedCode, setSelectedCode] = useState('DE');

  const filteredCountries = useMemo(() => {
    const q = search.trim().toLowerCase();
    return COUNTRIES.filter((c) => {
      const matchRegion = region === 'All' || c.region === region;
      const matchSearch =
        !q || c.name.toLowerCase().includes(q) || c.region.toLowerCase().includes(q);
      return matchRegion && matchSearch;
    });
  }, [search, region]);

  const selected = COUNTRIES.find((c) => c.code === selectedCode) || COUNTRIES[0];

  return (
    <section className="py-20 sm:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Global Coverage"
          title="Your Business Has No Borders. Neither Should Your Workforce."
          description="Explore illustrative employment rules, statutory payroll cycles, and hiring models across major global talent hubs."
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive World Map Canvas */}
          <div className="lg:col-span-7 rounded-xl bg-gradient-to-br from-[#0B111E] via-[#101B2D] to-[#152540] p-5 sm:p-7 border border-white/10 shadow-2xl shadow-[#101B2D]/18 relative overflow-hidden">
            <div
              className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#625BFF]/20 blur-3xl pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative flex flex-wrap items-center justify-between gap-2 mb-5">
              <div className="flex items-center gap-2 text-white font-semibold text-sm">
                <span className="w-2 h-2 rounded-full bg-[#A8D8FF] animate-pulse" />
                <Globe2 className="w-4 h-4 text-[#A8D8FF]" />
                Interactive Coverage Map
              </div>
              <span className="text-[11px] text-slate-300 bg-white/8 border border-white/10 px-3 py-1 rounded-full">
                Illustrative country dataset
              </span>
            </div>

            <div className="relative h-72 sm:h-96 rounded-lg bg-[#0B1528] border border-white/10 overflow-hidden">
              {/* AI-Generated Glowing World Map Backdrop */}
              <img
                src={worldMapImg}
                alt="Global workforce coverage world map"
                className="absolute inset-0 w-full h-full object-cover object-center opacity-90"
              />
              <div className="absolute inset-0 bg-[#0B1528]/20 pointer-events-none" />

              {/* Animated Connection Arcs */}
              <svg
                viewBox="0 0 100 100"
                className="absolute inset-0 w-full h-full pointer-events-none"
                preserveAspectRatio="none"
              >
                {/* Animated Connection Arcs to Selected Country */}
                {COUNTRIES.slice(0, 7).map((c) =>
                  c.code !== selected.code ? (
                    <motion.path
                      key={`arc-${c.code}-${selected.code}`}
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 0.65 }}
                      transition={{ duration: 0.75, ease: 'easeOut' }}
                      d={`M ${c.coordinates.x} ${c.coordinates.y} Q ${
                        (c.coordinates.x + selected.coordinates.x) / 2
                      } ${Math.min(c.coordinates.y, selected.coordinates.y) - 12}, ${
                        selected.coordinates.x
                      } ${selected.coordinates.y}`}
                      stroke="#A8D8FF"
                      strokeWidth="0.4"
                      fill="none"
                      strokeDasharray="1.6 1.6"
                    />
                  ) : null
                )}
              </svg>

              {/* Clickable Country Markers */}
              {COUNTRIES.map((country) => {
                const isActive = country.code === selected.code;
                return (
                  <button
                    key={country.code}
                    type="button"
                    onClick={() => setSelectedCode(country.code)}
                    style={{
                      left: `${country.coordinates.x}%`,
                      top: `${country.coordinates.y}%`,
                    }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus:outline-none z-10"
                    aria-label={`Select ${country.name}`}
                  >
                    <span className="relative flex items-center justify-center">
                      {isActive && (
                        <span className="absolute w-8 h-8 rounded-full bg-[#625BFF]/55 animate-pulse-ring" />
                      )}
                      <span
                        className={`relative w-3.5 h-3.5 rounded-full border-2 transition-all duration-200 ${
                          isActive
                            ? 'bg-[#A8D8FF] border-[#625BFF] scale-125 shadow-[0_0_12px_#A8D8FF]'
                            : 'bg-white/85 border-[#0F1B2E] group-hover:bg-[#A8D8FF] group-hover:scale-115'
                        }`}
                      />
                    </span>
                    <span
                      className={`mt-1.5 block px-2 py-0.5 rounded-md text-[10px] font-semibold whitespace-nowrap transition-all ${
                        isActive
                          ? 'bg-[#625BFF] text-white opacity-100 shadow-lg'
                          : 'bg-[#0B111E]/90 text-slate-200 opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      {country.code} · {country.name}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Region Filter Tabs with Smooth Shared Pill */}
            <div className="mt-5 flex flex-wrap gap-1.5">
              {REGIONS.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRegion(r)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    region === r ? 'text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {region === r && (
                    <motion.span
                      layoutId="coverageRegionPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#625BFF] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{r}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Search + Info Panel */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative">
              <Search className="w-4.5 h-4.5 text-[#697586] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search country or region..."
                aria-label="Search country or region"
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#F7F9FC] border border-[#E7EBF2] text-sm text-[#172033] placeholder:text-[#697586] focus:outline-none focus:ring-2 focus:ring-[#625BFF] transition-shadow"
              />
            </div>

            {/* Clean Uniform Country Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {filteredCountries.length > 0 ? (
                filteredCountries.map((c) => {
                  const isActive = c.code === selected.code;
                  return (
                    <motion.button
                      key={c.code}
                      type="button"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedCode(c.code)}
                      className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer text-left ${
                        isActive
                          ? 'bg-[#101B2D] text-white border-[#101B2D] shadow-sm'
                          : 'bg-white text-[#172033] border-[#E7EBF2] hover:border-[#625BFF]'
                      }`}
                    >
                      <span
                        className={`px-1.5 py-0.5 rounded text-[10px] font-bold shrink-0 ${
                          isActive
                            ? 'bg-[#625BFF] text-white'
                            : 'bg-[#F7F9FC] text-[#697586]'
                        }`}
                      >
                        {c.code}
                      </span>
                      <span className="truncate">{c.name}</span>
                    </motion.button>
                  );
                })
              ) : (
                <p className="col-span-full text-xs text-[#697586] py-2">
                  No matching countries in demo list.
                </p>
              )}
            </div>

            {/* Active Country Detail Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.code}
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.25 }}
              >
                <SpotlightCard className="rounded-xl bg-[#F7F9FC] border border-[#E7EBF2] p-6 shadow-sm">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-lg bg-[#101B2D] text-[#A8D8FF] font-display font-bold text-sm flex items-center justify-center shadow-sm">
                        {selected.code}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-[#101B2D]">{selected.name}</h3>
                        <p className="text-xs text-[#697586] inline-flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3 text-[#625BFF]" /> {selected.region} ·{' '}
                          {selected.currency}
                        </p>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-semibold">
                      Demo Ready
                    </span>
                  </div>

                  <p className="mt-4 text-sm text-[#697586] leading-relaxed">{selected.summary}</p>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-white border border-[#E7EBF2] p-3">
                      <p className="text-[11px] text-[#697586]">Payroll Cycle</p>
                      <p className="text-xs font-semibold text-[#101B2D] mt-0.5">
                        {selected.payrollCycle}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white border border-[#E7EBF2] p-3">
                      <p className="text-[11px] text-[#697586]">Paid Leave</p>
                      <p className="text-xs font-semibold text-[#101B2D] mt-0.5">
                        {selected.paidLeave}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white border border-[#E7EBF2] p-3">
                      <p className="text-[11px] text-[#697586]">Notice Period</p>
                      <p className="text-xs font-semibold text-[#101B2D] mt-0.5">
                        {selected.noticePeriod}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white border border-[#E7EBF2] p-3">
                      <p className="text-[11px] text-[#697586]">Est. Employer Burden</p>
                      <p className="text-xs font-semibold text-[#625BFF] mt-0.5">
                        ~{Math.round(selected.employerTaxRate * 100)}% (illustrative)
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-3 text-xs font-medium text-[#172033]">
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#625BFF]" /> EOR
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#625BFF]" /> Global Payroll
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#625BFF]" /> Contractors
                    </span>
                  </div>

                  <Link
                    to={`/countries/${selected.code.toLowerCase()}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#625BFF] hover:text-[#5048E5]"
                  >
                    View full country guide <ArrowRight className="w-4 h-4" />
                  </Link>
                </SpotlightCard>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
