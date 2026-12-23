import React from 'react';
import { motion } from 'framer-motion';
import ScrollProgressBar from '../components/common/ScrollProgressBar';
import HeroSection from '../components/sections/HeroSection';
import AboutEditorialSection from '../components/sections/AboutEditorialSection';
import ServicesStripSection from '../components/sections/ServicesStripSection';
import TextRevealStatementSection from '../components/sections/TextRevealStatementSection';
import TrustedBySection from '../components/sections/TrustedBySection';
import AIWorkforceCarousel from '../components/sections/AIWorkforceCarousel';
import FeatureStackSection from '../components/sections/FeatureStackSection';
import NumberedPillarsSection from '../components/sections/NumberedPillarsSection';
import NotchedSliderSection from '../components/sections/NotchedSliderSection';
import WhyChooseSection from '../components/sections/WhyChooseSection';
import GlobalCoverageSection from '../components/sections/GlobalCoverageSection';
import DashboardPreviewSection from '../components/sections/DashboardPreviewSection';
import LeadershipCarouselSection from '../components/sections/LeadershipCarouselSection';
import CostCalculatorsSection from '../components/sections/CostCalculatorsSection';
import PricingPreviewSection from '../components/sections/PricingPreviewSection';
import FinalCTASection from '../components/sections/FinalCTASection';
import { pageTransition } from '../animations/variants';

export default function HomePage() {
  return (
    <motion.div variants={pageTransition} initial="initial" animate="animate" exit="exit">
      <ScrollProgressBar />
      <HeroSection />
      <TrustedBySection />
      <AboutEditorialSection />
      <ServicesStripSection />
      <TextRevealStatementSection />
      <AIWorkforceCarousel />
      <FeatureStackSection />
      <NumberedPillarsSection />
      <NotchedSliderSection />
      <WhyChooseSection />
      <GlobalCoverageSection />
      <DashboardPreviewSection />
      <LeadershipCarouselSection />
      <CostCalculatorsSection />
      <PricingPreviewSection />
      <FinalCTASection />
    </motion.div>
  );
}
