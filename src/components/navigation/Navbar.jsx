import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import Icon from '../common/Icon';
import Button from '../common/Button';
import { PRODUCTS_MENU, SOLUTIONS_MENU, RESOURCES_MENU } from '../../data/navigation';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState(null);
  const navRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setActiveMenu(null);
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const toggleMenu = (name) => {
    setActiveMenu((prev) => (prev === name ? null : name));
  };

  const isHome = location.pathname === '/';

  return (
    <header
      ref={navRef}
      className={`${
        isHome ? 'fixed top-3 sm:top-4 left-0 right-0' : 'sticky top-3 sm:top-4'
      } z-50 w-full px-3 sm:px-6 pointer-events-none`}
    >
      <div
        className={`pointer-events-auto max-w-6xl mx-auto rounded-full px-4 sm:px-6 h-15 flex items-center justify-between gap-4 transition-all duration-300 backdrop-blur-xl border ${
          scrolled
            ? 'bg-white/85 border-white/80 shadow-[0_12px_36px_-10px_rgba(16,27,45,0.18)]'
            : 'bg-white/60 border-white/70 shadow-[0_8px_30px_-8px_rgba(16,27,45,0.12)]'
        }`}
      >
        <BrandLogo dark={false} size="sm" />

        {/* Desktop Navigation — centered-right inside floating pill */}
        <div className="hidden lg:flex items-center gap-2 ml-auto">
          <nav className="flex items-center gap-0.5" aria-label="Primary">
          <Link
            to="/"
            className={`px-3 py-1.5 text-sm font-semibold rounded-full transition-colors ${
              location.pathname === '/'
                ? 'bg-[#625BFF] text-white'
                : 'text-[#101B2D] hover:bg-white/60 hover:text-[#625BFF]'
            }`}
          >
            Home
          </Link>

          {/* Products Mega Menu Trigger */}
          <div
            className="relative"
            onMouseEnter={() => setActiveMenu('products')}
            onMouseLeave={() => setActiveMenu(null)}
          >
            <button
              type="button"
              onClick={() => toggleMenu('products')}
              className={`inline-flex items-center gap-1 px-3 py-1.5 text-sm font-semibold rounded-full transition-colors cursor-pointer ${
                activeMenu === 'products' || location.pathname.startsWith('/products')
                  ? 'bg-[#625BFF] text-white'
                  : 'text-[#101B2D] hover:bg-white/60 hover:text-[#625BFF]'
              }`}
              aria-expanded={activeMenu === 'products'}
            >
              Products
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  activeMenu === 'products' ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {activeMenu === 'products' && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-0 top-full pt-3 w-[640px]"
                >
                  <div className="bg-white rounded-2xl border border-[#E7EBF2] shadow-xl shadow-[#101B2D]/8 p-6 grid grid-cols-2 gap-6">
                    {PRODUCTS_MENU.map((group) => (
                      <div key={group.category}>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#697586] mb-3 px-2">
                          {group.category}
                        </p>
                        <div className="space-y-1">
                          {group.items.map((item) => (
                            <Link
                              key={item.slug}
                              to={item.path}
                              className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#F7F9FC] transition-colors group"
                            >
                              <div className="w-9 h-9 rounded-lg bg-[#625BFF]/10 text-[#625BFF] flex items-center justify-center shrink-0 group-hover:bg-[#625BFF] group-hover:text-white transition-colors">
                                <Icon name={item.icon} className="w-4.5 h-4.5" />
                              </div>
                              <div>
                                <div className="text-sm font-semibold text-[#101B2D] group-hover:text-[#625BFF] transition-colors">
                                  {item.title}
                                </div>
                                <div className="text-xs text-[#697586] leading-snug mt-0.5">
                                  {item.description}
                                </div>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                    <div className="col-span-2 pt-4 border-t border-[#E7EBF2] flex items-center justify-between">
                      <span className="text-xs text-[#697586]">
                        Explore the full Nexora Global workforce suite.
                      </span>
                      <Link
                        to="/products"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#625BFF] hover:text-[#5048E5]"
                      >
                        View all products <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Solutions Mega Menu Trigger */}
          <div
            className="relative"
            onMouseEnter={() => setActiveMenu('solutions')}
            onMouseLeave={() => setActiveMenu(null)}
          >
            <button
              type="button"
              onClick={() => toggleMenu('solutions')}
              className={`inline-flex items-center gap-1 px-3 py-1.5 text-sm font-semibold rounded-full transition-colors cursor-pointer ${
                activeMenu === 'solutions' || location.pathname.startsWith('/solutions')
                  ? 'bg-[#625BFF] text-white'
                  : 'text-[#101B2D] hover:bg-white/60 hover:text-[#625BFF]'
              }`}
              aria-expanded={activeMenu === 'solutions'}
            >
              Solutions
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  activeMenu === 'solutions' ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {activeMenu === 'solutions' && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute -left-16 top-full pt-3 w-[600px]"
                >
                  <div className="bg-white rounded-2xl border border-[#E7EBF2] shadow-xl shadow-[#101B2D]/8 p-6 grid grid-cols-2 gap-6">
                    {SOLUTIONS_MENU.map((group) => (
                      <div key={group.category}>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#697586] mb-3 px-2">
                          {group.category}
                        </p>
                        <div className="space-y-1">
                          {group.items.map((item) => (
                            <Link
                              key={item.title}
                              to={item.path}
                              className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#F7F9FC] transition-colors group"
                            >
                              <div className="w-9 h-9 rounded-lg bg-[#101B2D]/6 text-[#101B2D] flex items-center justify-center shrink-0 group-hover:bg-[#101B2D] group-hover:text-white transition-colors">
                                <Icon name={item.icon} className="w-4.5 h-4.5" />
                              </div>
                              <div>
                                <div className="text-sm font-semibold text-[#101B2D] group-hover:text-[#625BFF] transition-colors">
                                  {item.title}
                                </div>
                                <div className="text-xs text-[#697586] leading-snug mt-0.5">
                                  {item.description}
                                </div>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            to="/countries"
            className={`px-3 py-1.5 text-sm font-semibold rounded-full transition-colors ${
              location.pathname.startsWith('/countries')
                ? 'bg-[#625BFF] text-white'
                : 'text-[#101B2D] hover:bg-white/60 hover:text-[#625BFF]'
            }`}
          >
            Countries
          </Link>

          <Link
            to="/pricing"
            className={`px-3 py-1.5 text-sm font-semibold rounded-full transition-colors ${
              location.pathname === '/pricing'
                ? 'bg-[#625BFF] text-white'
                : 'text-[#101B2D] hover:bg-white/60 hover:text-[#625BFF]'
            }`}
          >
            Pricing
          </Link>

          {/* Resources Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveMenu('resources')}
            onMouseLeave={() => setActiveMenu(null)}
          >
            <button
              type="button"
              onClick={() => toggleMenu('resources')}
              className={`inline-flex items-center gap-1 px-3 py-1.5 text-sm font-semibold rounded-full transition-colors cursor-pointer ${
                activeMenu === 'resources' || location.pathname.startsWith('/resources')
                  ? 'bg-[#625BFF] text-white'
                  : 'text-[#101B2D] hover:bg-white/60 hover:text-[#625BFF]'
              }`}
              aria-expanded={activeMenu === 'resources'}
            >
              Resources
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  activeMenu === 'resources' ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {activeMenu === 'resources' && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute right-0 top-full pt-3 w-[320px]"
                >
                  <div className="bg-white rounded-2xl border border-[#E7EBF2] shadow-xl shadow-[#101B2D]/8 p-3 space-y-1">
                    {RESOURCES_MENU.map((item) => (
                      <Link
                        key={item.title}
                        to={item.path}
                        className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#F7F9FC] transition-colors group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#625BFF]/10 text-[#625BFF] flex items-center justify-center shrink-0">
                          <Icon name={item.icon} className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-[#101B2D] group-hover:text-[#625BFF]">
                            {item.title}
                          </div>
                          <div className="text-xs text-[#697586]">{item.description}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            to="/about"
            className={`px-3 py-1.5 text-sm font-semibold rounded-full transition-colors ${
              location.pathname === '/about'
                ? 'bg-[#625BFF] text-white'
                : 'text-[#101B2D] hover:bg-white/60 hover:text-[#625BFF]'
            }`}
          >
            Company
          </Link>
        </nav>

        {/* Desktop Actions */}
        <div className="flex items-center gap-2.5 pl-3 ml-1 border-l border-[#101B2D]/10">
          <Link
            to="/contact"
            className="text-sm font-semibold text-[#101B2D] hover:text-[#625BFF] px-3 py-1.5 rounded-full hover:bg-white/60 transition-colors"
          >
            Login
          </Link>
          <Button to="/book-a-demo" size="sm" className="!rounded-full !px-5 !py-2">
            Book a Demo
          </Button>
        </div>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="lg:hidden p-2 rounded-full text-[#101B2D] hover:bg-white/60 transition-colors cursor-pointer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto lg:hidden mt-2 max-w-6xl mx-auto overflow-hidden bg-white/95 backdrop-blur-xl rounded-3xl border border-[#E7EBF2] shadow-xl"
          >
            <div className="px-4 py-5 space-y-2 max-h-[82vh] overflow-y-auto">
              <Link to="/" className="block py-2.5 text-base font-semibold text-[#101B2D]">
                Home
              </Link>

              {/* Products accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileAccordion(mobileAccordion === 'products' ? null : 'products')}
                  className="w-full flex items-center justify-between py-2.5 text-base font-semibold text-[#101B2D]"
                >
                  Products
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileAccordion === 'products' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileAccordion === 'products' && (
                  <div className="pl-3 pb-2 space-y-2">
                    {PRODUCTS_MENU.flatMap((g) => g.items).map((item) => (
                      <Link
                        key={item.slug}
                        to={item.path}
                        className="flex items-center gap-2.5 py-2 text-sm text-[#697586] hover:text-[#625BFF]"
                      >
                        <Icon name={item.icon} className="w-4 h-4 text-[#625BFF]" />
                        {item.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Solutions accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileAccordion(mobileAccordion === 'solutions' ? null : 'solutions')}
                  className="w-full flex items-center justify-between py-2.5 text-base font-semibold text-[#101B2D]"
                >
                  Solutions
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileAccordion === 'solutions' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileAccordion === 'solutions' && (
                  <div className="pl-3 pb-2 space-y-2">
                    {SOLUTIONS_MENU.flatMap((g) => g.items).map((item) => (
                      <Link
                        key={item.title}
                        to={item.path}
                        className="flex items-center gap-2.5 py-2 text-sm text-[#697586] hover:text-[#625BFF]"
                      >
                        <Icon name={item.icon} className="w-4 h-4 text-[#101B2D]" />
                        {item.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link to="/countries" className="block py-2.5 text-base font-semibold text-[#101B2D]">
                Countries
              </Link>
              <Link to="/pricing" className="block py-2.5 text-base font-semibold text-[#101B2D]">
                Pricing
              </Link>

              {/* Resources accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileAccordion(mobileAccordion === 'resources' ? null : 'resources')}
                  className="w-full flex items-center justify-between py-2.5 text-base font-semibold text-[#101B2D]"
                >
                  Resources
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileAccordion === 'resources' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileAccordion === 'resources' && (
                  <div className="pl-3 pb-2 space-y-2">
                    {RESOURCES_MENU.map((item) => (
                      <Link
                        key={item.title}
                        to={item.path}
                        className="flex items-center gap-2.5 py-2 text-sm text-[#697586] hover:text-[#625BFF]"
                      >
                        <Icon name={item.icon} className="w-4 h-4 text-[#625BFF]" />
                        {item.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link to="/about" className="block py-2.5 text-base font-semibold text-[#101B2D]">
                Company
              </Link>

              <div className="pt-4 mt-2 border-t border-[#E7EBF2] flex flex-col gap-2.5">
                <Button to="/book-a-demo" size="lg" className="w-full">
                  Book a Demo
                </Button>
                <Button to="/contact" variant="secondary" size="lg" className="w-full">
                  Login / Contact
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
