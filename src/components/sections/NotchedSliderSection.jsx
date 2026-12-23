import React from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';
import { ArrowRight } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const SLIDES = [
  {
    title: 'Global Payroll',
    subtitle: 'Unified multi-country cycles',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1000&q=85',
    to: '/products/global-payroll',
  },
  {
    title: 'Employer of Record',
    subtitle: 'Hire full-time in 150+ markets',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=85',
    to: '/products/employer-of-record',
  },
  {
    title: 'Contractor Management',
    subtitle: 'Invoices & batch payouts',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1000&q=85',
    to: '/products/contractor-management',
  },
  {
    title: 'Global HR Management',
    subtitle: 'Records, leave & org charts',
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1000&q=85',
    to: '/products/global-hr',
  },
  {
    title: 'Compliance Vault',
    subtitle: 'Localized contracts & alerts',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=85',
    to: '/products/compliance-management',
  },
];

export default function NotchedSliderSection() {
  return (
    <section className="py-20 sm:py-28 bg-[#0B111E] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          dark
          eyebrow="Platform Showcase"
          title="Everything Your Global Workforce Needs."
          description="Swipe through our modular workforce suite—designed with notched editorial cards and effortless navigation."
        />

        <div className="mt-14">
          <Swiper
            modules={[Pagination, Navigation]}
            spaceBetween={24}
            slidesPerView={1.15}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 2.1 },
              1024: { slidesPerView: 3.15 },
            }}
            className="!pb-14"
          >
            {SLIDES.map((slide) => (
              <SwiperSlide key={slide.title}>
                <Link
                  to={slide.to}
                  className="group block notched-card relative aspect-[4/5] bg-[#182740] overflow-hidden border border-white/10"
                >
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-85"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B111E] via-[#0B111E]/25 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#A8D8FF]">
                      {slide.subtitle}
                    </p>
                    <h3 className="text-2xl font-light text-white mt-1 tracking-tight">
                      {slide.title}
                    </h3>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-white group-hover:text-[#A8D8FF] transition-colors">
                      Explore Module <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
