import React, { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ToastProvider } from './components/ui/ToastProvider';
import { Header } from './components/navigation/Header';
import { GlobalSearchModal } from './components/navigation/GlobalSearchModal';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './features/hero/HeroSection';
import { BentoMetrics } from './features/hero/BentoMetrics';
import { PracticeAreasSection } from './features/practice-areas/PracticeAreasSection';
import { PracticeDetailSheet } from './features/practice-areas/PracticeDetailSheet';
import { MethodologySection } from './features/methodology/MethodologySection';
import { ComplianceCalendarSection } from './features/compliance/ComplianceCalendarSection';
import { TaxEstimatorSection } from './features/taxation/TaxEstimatorSection';
import { PartnersSection } from './features/partners/PartnersSection';
import { ClientWorkspaceModal } from './features/workspace/ClientWorkspaceModal';
import { InsightsSection } from './features/insights/InsightsSection';
import { InsightModal } from './features/insights/InsightModal';
import {
  checkBackendHealth,
  fetchComplianceItems,
  fetchInsights,
  fetchPartners,
  fetchPracticeAreas,
} from './services/api';
import {
  DEMO_COMPLIANCE_ITEMS,
  DEMO_INSIGHTS,
  DEMO_PARTNERS,
  DEMO_PRACTICE_AREAS,
} from './services/demoData';
import type {
  ComplianceCategory,
  ComplianceItem,
  ComplianceStatus,
  InsightArticle,
  PartnerProfile,
  PracticeArea,
} from './types';

const SECTION_IDS = [
  'practice-areas',
  'framework',
  'compliance',
  'tax-estimator',
  'partners',
  'insights',
];

export const App: React.FC = () => {
  const [apiConnected, setApiConnected] = useState<boolean | null>(null);
  const [activeSection, setActiveSection] = useState<string>('practice-areas');

  // Datasets
  const [practiceAreas, setPracticeAreas] = useState<PracticeArea[]>(DEMO_PRACTICE_AREAS);
  const [practiceLoading, setPracticeLoading] = useState(true);

  const [complianceItems, setComplianceItems] = useState<ComplianceItem[]>(DEMO_COMPLIANCE_ITEMS);
  const [complianceLoading, setComplianceLoading] = useState(true);
  const [complianceError, setComplianceError] = useState<string | null>(null);

  const [partners, setPartners] = useState<PartnerProfile[]>(DEMO_PARTNERS);
  const [partnersLoading, setPartnersLoading] = useState(true);

  const [insights, setInsights] = useState<InsightArticle[]>(DEMO_INSIGHTS);
  const [insightsLoading, setInsightsLoading] = useState(true);

  // Compliance filters
  const [compCategory, setCompCategory] = useState<ComplianceCategory>('All');
  const [compStatus, setCompStatus] = useState<'All' | ComplianceStatus>('All');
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

    const [healthy, practiceRes, compRes, partnersRes, insightsRes] = await Promise.all([
      checkBackendHealth(),
      fetchPracticeAreas(),
      fetchComplianceItems(),
      fetchPartners(),
      fetchInsights(),
    ]);

    setApiConnected(healthy);
    setPracticeAreas(practiceRes.data);
    setComplianceItems(compRes.data);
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
            <HeroSection apiConnected={apiConnected} onJumpTo={jumpToSection} />
            <BentoMetrics />
            <PracticeAreasSection
              practiceAreas={practiceAreas}
              loading={practiceLoading}
              onSelectArea={setSelectedPractice}
            />
            <MethodologySection />
            <ComplianceCalendarSection
              items={complianceItems}
              loading={complianceLoading}
              error={complianceError}
              selectedCategory={compCategory}
              onCategoryChange={setCompCategory}
              selectedStatus={compStatus}
              onStatusChange={setCompStatus}
              searchQuery={compSearch}
              onSearchChange={setCompSearch}
              sortOrder={compSort}
              onToggleSort={() => setCompSort((s) => (s === 'asc' ? 'desc' : 'asc'))}
              onRetry={() => void loadInitialData()}
            />
            <TaxEstimatorSection />
            <PartnersSection partners={partners} loading={partnersLoading} />
            <InsightsSection
              insights={insights}
              loading={insightsLoading}
              onSelectArticle={setSelectedInsight}
            />
          </main>

          <Footer />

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
            complianceItems={complianceItems}
            insights={insights}
            onSelectPracticeArea={(area) => setSelectedPractice(area)}
            onSelectInsight={(article) => setSelectedInsight(article)}
            onJumpToCompliance={(query) => {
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
