import React, { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ToastProvider } from './components/ui/ToastProvider';
import { Header } from './components/navigation/Header';
import { GlobalSearchModal } from './components/navigation/GlobalSearchModal';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './features/hero/HeroSection';
import { AboutSection } from './features/about/AboutSection';
import { ValuesSection } from './features/about/ValuesSection';
import { ApproachSection } from './features/about/ApproachSection';
import { PracticeAreasSection } from './features/practice-areas/PracticeAreasSection';
import { PracticeDetailSheet } from './features/practice-areas/PracticeDetailSheet';
import { IndustriesSection } from './features/industries/IndustriesSection';
import { MethodologySection } from './features/methodology/MethodologySection';
import { LifecycleSection } from './features/lifecycle/LifecycleSection';
import { ComplianceCalendarSection } from './features/compliance/ComplianceCalendarSection';
import { TaxEstimatorSection } from './features/taxation/TaxEstimatorSection';
import { PartnersSection } from './features/partners/PartnersSection';
import { ClientWorkspaceModal } from './features/workspace/ClientWorkspaceModal';
import { InsightsSection } from './features/insights/InsightsSection';
import { InsightModal } from './features/insights/InsightModal';
import { FaqSection } from './features/faq/FaqSection';
import { ContactSection } from './features/contact/ContactSection';
import {
  fetchComplianceItems,
  fetchFirmConfig,
  fetchInsights,
  fetchPartners,
  fetchPracticeAreas,
} from './services/api';
import {
  DEFAULT_FIRM_CONFIG,
  type FirmPublicConfig,
} from './config/firmConfig';
import {
  DEMO_INSIGHTS,
  DEMO_PRACTICE_AREAS,
  DEMO_PROVISIONAL_COMPLIANCE_ITEMS,
} from './services/demoData';
import type {
  ComplianceCategory,
  ComplianceFrequency,
  ComplianceItem,
  InsightArticle,
  PartnerProfile,
  PracticeArea,
} from './types';

const SECTION_IDS = [
  'about',
  'values',
  'approach',
  'practice-areas',
  'industries',
  'framework',
  'lifecycle',
  'compliance',
  'tax-estimator',
  'partners',
  'insights',
  'faqs',
  'contact',
];

export const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('about');

  // Datasets
  const [practiceAreas, setPracticeAreas] = useState<PracticeArea[]>(DEMO_PRACTICE_AREAS);
  const [practiceLoading, setPracticeLoading] = useState(true);

  const [confirmedCompliance, setConfirmedCompliance] = useState<ComplianceItem[]>([]);
  const [provisionalCompliance, setProvisionalCompliance] = useState<ComplianceItem[]>(
    DEMO_PROVISIONAL_COMPLIANCE_ITEMS
  );
  const [complianceLoading, setComplianceLoading] = useState(true);
  const [complianceError, setComplianceError] = useState<string | null>(null);

  const [partners, setPartners] = useState<PartnerProfile[]>([]);
  const [partnersLoading, setPartnersLoading] = useState(true);
  const [firmConfig, setFirmConfig] = useState<FirmPublicConfig>(DEFAULT_FIRM_CONFIG);

  const [insights, setInsights] = useState<InsightArticle[]>(DEMO_INSIGHTS);
  const [insightsLoading, setInsightsLoading] = useState(true);

  // Compliance filters
  const [compScope, setCompScope] = useState<'confirmed' | 'provisional'>('confirmed');
  const [compCategory, setCompCategory] = useState<ComplianceCategory>('All');
  const [compFrequency, setCompFrequency] = useState<'All' | ComplianceFrequency>('All');
  const [compSearch, setCompSearch] = useState('');
  const [compSort, setCompSort] = useState<'asc' | 'desc'>('asc');

  // Interactive overlays
  const [selectedPractice, setSelectedPractice] = useState<PracticeArea | null>(null);
  const [selectedInsight, setSelectedInsight] = useState<InsightArticle | null>(null);
  const [workspaceOpen, setWorkspaceOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const loadInitialData = useCallback(async () => {
    setPracticeLoading(true);
    setComplianceLoading(true);
    setPartnersLoading(true);
    setInsightsLoading(true);
    setComplianceError(null);

    const [firmCfg, practiceRes, confirmedCompRes, provisionalCompRes, partnersRes, insightsRes] =
      await Promise.all([
        fetchFirmConfig(),
        fetchPracticeAreas(),
        fetchComplianceItems({ scope: 'confirmed' }),
        fetchComplianceItems({ scope: 'provisional' }),
        fetchPartners(),
        fetchInsights(),
      ]);

    setFirmConfig(firmCfg);
    setPracticeAreas(practiceRes.data);
    setConfirmedCompliance(confirmedCompRes.data);
    setProvisionalCompliance(provisionalCompRes.data);
    setPartners(partnersRes.data);
    setInsights(insightsRes.data);

    setPracticeLoading(false);
    setComplianceLoading(false);
    setPartnersLoading(false);
    setInsightsLoading(false);
  }, []);

  useEffect(() => {
    void loadInitialData();
  }, [loadInitialData]);

  // Track active section on scroll
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const jumpToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <div className="min-h-screen flex flex-col bg-[#F7F7F5] text-[#090D16]">
          <Header
            activeSection={activeSection}
            onOpenSearch={() => setSearchOpen(true)}
            onOpenWorkspace={() => setWorkspaceOpen(true)}
          />

          <main className="flex-1">
            {/* 02. Corporate Editorial Hero */}
            <HeroSection firmConfig={firmConfig} onJumpTo={jumpToSection} />

            {/* 03. About Aurelia & Co. */}
            <AboutSection firmConfig={firmConfig} />

            {/* 04. Our Vision, Mission & Core Values */}
            <ValuesSection />

            {/* 05. Our Professional Approach */}
            <ApproachSection />

            {/* 06. Practice Areas & Services */}
            <PracticeAreasSection
              practiceAreas={practiceAreas}
              loading={practiceLoading}
              onSelectArea={setSelectedPractice}
            />

            {/* 07. Industries We Serve */}
            <IndustriesSection />

            {/* 08. Assurance & Advisory Framework */}
            <MethodologySection />

            {/* 09. Client Relationship & Business Lifecycle */}
            <LifecycleSection />

            {/* 10. Compliance Information & Calendar */}
            <ComplianceCalendarSection
              confirmedItems={confirmedCompliance}
              provisionalItems={provisionalCompliance}
              scope={compScope}
              onScopeChange={setCompScope}
              loading={complianceLoading}
              error={complianceError}
              selectedCategory={compCategory}
              onCategoryChange={setCompCategory}
              selectedFrequency={compFrequency}
              onFrequencyChange={setCompFrequency}
              searchQuery={compSearch}
              onSearchChange={setCompSearch}
              sortOrder={compSort}
              onToggleSort={() => setCompSort((s) => (s === 'asc' ? 'desc' : 'asc'))}
              onRetry={() => void loadInitialData()}
            />

            {/* 11. Tax Estimator */}
            <TaxEstimatorSection />

            {/* 12. Professional Leadership */}
            <PartnersSection
              partners={partners}
              firmConfig={firmConfig}
              loading={partnersLoading}
            />

            {/* 13. Insights & Knowledge */}
            <InsightsSection
              insights={insights}
              loading={insightsLoading}
              onSelectArticle={setSelectedInsight}
            />

            {/* 14. Frequently Asked Questions */}
            <FaqSection />

            {/* 15. Contact Aurelia & Co. */}
            <ContactSection firmConfig={firmConfig} />
          </main>

          {/* 16. Corporate Footer & ICAI Disclaimer */}
          <Footer firmConfig={firmConfig} />

          {/* Overlays & Modals */}
          <PracticeDetailSheet
            area={selectedPractice}
            allAreas={practiceAreas}
            onClose={() => setSelectedPractice(null)}
            onSelectArea={setSelectedPractice}
            onOpenWorkspace={() => setWorkspaceOpen(true)}
          />

          <ClientWorkspaceModal
            open={workspaceOpen}
            firmConfig={firmConfig}
            onClose={() => setWorkspaceOpen(false)}
          />

          <InsightModal
            article={selectedInsight}
            onClose={() => setSelectedInsight(null)}
          />

          <GlobalSearchModal
            open={searchOpen}
            onClose={() => setSearchOpen(false)}
            practiceAreas={practiceAreas}
            complianceItems={confirmedCompliance}
            insights={insights}
            onSelectPracticeArea={(area) => setSelectedPractice(area)}
            onSelectInsight={(article) => setSelectedInsight(article)}
            onJumpToCompliance={(query) => {
              setCompScope('confirmed');
              setCompCategory('All');
              setCompSearch(query);
              jumpToSection('compliance');
            }}
          />
        </div>
      </ToastProvider>
    </MotionConfig>
  );
};

export default App;
