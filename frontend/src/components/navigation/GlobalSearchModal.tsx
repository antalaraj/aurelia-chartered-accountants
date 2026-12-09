import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, CalendarClock, FileText, Layers, Search, X } from 'lucide-react';
import type { ComplianceItem, InsightArticle, PracticeArea } from '../../types';

interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
  practiceAreas: PracticeArea[];
  complianceItems: ComplianceItem[];
  insights: InsightArticle[];
  onSelectPracticeArea: (area: PracticeArea) => void;
  onSelectInsight: (article: InsightArticle) => void;
  onJumpToCompliance: (query: string) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  open,
  onClose,
  practiceAreas,
  complianceItems,
  insights,
  onSelectPracticeArea,
  onSelectInsight,
  onJumpToCompliance,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
      return () => window.clearTimeout(timer);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const normalized = query.trim().toLowerCase();

  const results = useMemo(() => {
    const matchedPractice = practiceAreas.filter(
      (area) =>
        !normalized ||
        area.title.toLowerCase().includes(normalized) ||
        area.tagline.toLowerCase().includes(normalized) ||
        area.services.some((s) => s.toLowerCase().includes(normalized))
    );

    const matchedCompliance = complianceItems.filter(
      (item) =>
        !normalized ||
        item.title.toLowerCase().includes(normalized) ||
        item.authority.toLowerCase().includes(normalized) ||
        item.category.toLowerCase().includes(normalized) ||
        item.applicableTaxpayerCategory.toLowerCase().includes(normalized)
    );

    const matchedInsights = insights.filter(
      (art) =>
        !normalized ||
        art.title.toLowerCase().includes(normalized) ||
        art.category.toLowerCase().includes(normalized) ||
        art.summary.toLowerCase().includes(normalized)
    );

    return {
      practice: matchedPractice.slice(0, 4),
      compliance: matchedCompliance.slice(0, 5),
      insights: matchedInsights.slice(0, 4),
    };
  }, [normalized, practiceAreas, complianceItems, insights]);

  const totalMatches =
    results.practice.length + results.compliance.length + results.insights.length;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Global Knowledge and Compliance Search"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 bg-[#090D16]/60 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-white border border-[#E2E4E9] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#E2E4E9]">
              <Search className="w-4 h-4 text-[#9E7E43] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search practice areas, services, GST/ITR deadlines, or insights..."
                className="w-full text-[14.5px] text-[#090D16] placeholder:text-[#525866]/70 focus:outline-none bg-transparent"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="p-1 text-[#525866] hover:text-[#090D16]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[65vh] overflow-y-auto divide-y divide-[#E2E4E9]">
              {totalMatches === 0 && (
                <div className="p-8 text-center">
                  <p className="text-[14px] font-medium text-[#090D16]">
                    No matching records for &ldquo;{query}&rdquo;
                  </p>
                  <p className="text-[12.5px] text-[#525866] mt-1">
                    Try searching for Audit, Ind AS, GSTR-3B, Advance Tax, FEMA, or Valuation.
                  </p>
                </div>
              )}

              {results.practice.length > 0 && (
                <div className="p-4">
                  <p className="font-mono-tech text-[#525866] mb-2.5 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-[#9E7E43]" /> Practice Areas &amp; Services
                  </p>
                  <div className="space-y-1">
                    {results.practice.map((area) => (
                      <button
                        key={area.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectPracticeArea(area);
                        }}
                        className="w-full text-left px-3 py-2.5 hover:bg-[#F7F7F5] transition-colors flex items-center justify-between gap-3 group"
                      >
                        <div>
                          <p className="text-[13.5px] font-medium text-[#090D16]">{area.title}</p>
                          <p className="text-[12px] text-[#525866]">
                            {area.services.join(' · ')}
                          </p>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-[#525866] group-hover:text-[#9E7E43] shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.compliance.length > 0 && (
                <div className="p-4">
                  <p className="font-mono-tech text-[#525866] mb-2.5 flex items-center gap-1.5">
                    <CalendarClock className="w-3.5 h-3.5 text-[#9E7E43]" /> Compliance Calendar
                  </p>
                  <div className="space-y-1">
                    {results.compliance.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          onJumpToCompliance(item.title);
                        }}
                        className="w-full text-left px-3 py-2.5 hover:bg-[#F7F7F5] transition-colors flex items-center justify-between gap-3"
                      >
                        <div>
                          <p className="text-[13.5px] font-medium text-[#090D16]">
                            {item.title}
                          </p>
                          <p className="text-[12px] text-[#525866]">
                            {item.category} · {item.applicableTaxpayerCategory}
                          </p>
                        </div>
                        <span className="font-mono-tech text-[#9E7E43] shrink-0">
                          {item.displayDate}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.insights.length > 0 && (
                <div className="p-4">
                  <p className="font-mono-tech text-[#525866] mb-2.5 flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-[#9E7E43]" /> Insights &amp; Briefings
                  </p>
                  <div className="space-y-1">
                    {results.insights.map((article) => (
                      <button
                        key={article.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectInsight(article);
                        }}
                        className="w-full text-left px-3 py-2.5 hover:bg-[#F7F7F5] transition-colors flex items-center justify-between gap-3"
                      >
                        <div>
                          <p className="text-[13.5px] font-medium text-[#090D16]">
                            {article.title}
                          </p>
                          <p className="text-[12px] text-[#525866]">
                            {article.category} · {article.readingTime}
                          </p>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-[#525866] shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="px-4 py-2.5 bg-[#F7F7F5] border-t border-[#E2E4E9] flex items-center justify-between text-[11px] text-[#525866]">
              <span>Practice directory across services, compliance &amp; insights</span>
              <span className="font-mono-tech">ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
