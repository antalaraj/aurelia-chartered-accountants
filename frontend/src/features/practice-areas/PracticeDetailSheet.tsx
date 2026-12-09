import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, BookOpen, CheckCircle2, FileCheck2, Layers, X } from 'lucide-react';
import type { PracticeArea } from '../../types';

interface PracticeDetailSheetProps {
  area: PracticeArea | null;
  allAreas: PracticeArea[];
  onClose: () => void;
  onSelectArea: (area: PracticeArea) => void;
  onOpenWorkspace: () => void;
}

export const PracticeDetailSheet: React.FC<PracticeDetailSheetProps> = ({
  area,
  allAreas,
  onClose,
  onSelectArea,
  onOpenWorkspace,
}) => {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!area) return;
    const timer = window.setTimeout(() => closeBtnRef.current?.focus(), 60);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [area, onClose]);

  const relatedAreas = area
    ? allAreas.filter((item) => area.relatedPracticeIds.includes(item.id))
    : [];

  return (
    <AnimatePresence>
      {area && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${area.title} Practice Sheet`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 bg-[#090D16]/55 backdrop-blur-xs flex justify-end"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-white h-full overflow-y-auto border-l border-[#E2E4E9] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md border-b border-[#E2E4E9] px-6 sm:px-8 py-5 flex items-start justify-between gap-4">
              <div>
                <span className="font-mono-tech text-[#9E7E43]">{area.code}</span>
                <h2 className="mt-1 font-display font-semibold text-[26px] text-[#090D16]">
                  {area.title}
                </h2>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close practice detail sheet"
                className="p-2 border border-[#E2E4E9] text-[#525866] hover:text-[#090D16] hover:border-[#090D16] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-8 flex-1">
              {/* 1. Service overview */}
              <div>
                <h3 className="font-mono-tech text-[#525866] mb-2">01. Service Overview</h3>
                <p className="text-[15px] text-[#090D16] leading-relaxed">{area.overview}</p>
              </div>

              {/* 2. Scope of work */}
              <div className="border-t border-[#E2E4E9] pt-6">
                <h3 className="font-mono-tech text-[#525866] mb-3 flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-[#9E7E43]" /> 02. Scope of Work
                </h3>
                <ul className="space-y-2.5">
                  {area.scopeOfWork.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[14px] text-[#525866]">
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 3. Applicable laws & standards */}
              <div className="border-t border-[#E2E4E9] pt-6">
                <h3 className="font-mono-tech text-[#525866] mb-3 flex items-center gap-2">
                  <BookOpen className="w-3.5 h-3.5 text-[#9E7E43]" /> 03. Applicable Laws &amp; Standards
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {area.applicableLawsAndStandards.map((law) => (
                    <div
                      key={law}
                      className="bg-[#F7F7F5] border border-[#E2E4E9] px-3.5 py-2.5 text-[13px] font-medium text-[#090D16]"
                    >
                      {law}
                    </div>
                  ))}
                </div>
              </div>

              {/* 4. Typical deliverables */}
              <div className="border-t border-[#E2E4E9] pt-6">
                <h3 className="font-mono-tech text-[#525866] mb-3 flex items-center gap-2">
                  <FileCheck2 className="w-3.5 h-3.5 text-[#9E7E43]" /> 04. Typical Deliverables
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {area.typicalDeliverables.map((deliv) => (
                    <li
                      key={deliv}
                      className="border border-[#E2E4E9] px-3.5 py-2.5 text-[13px] text-[#525866]"
                    >
                      {deliv}
                    </li>
                  ))}
                </ul>
              </div>

              {/* 5. Engagement process */}
              <div className="border-t border-[#E2E4E9] pt-6">
                <h3 className="font-mono-tech text-[#525866] mb-3">05. Engagement Process</h3>
                <ol className="space-y-2.5">
                  {area.engagementProcess.map((step, index) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 bg-[#F7F7F5] px-3.5 py-2.5 border border-[#E2E4E9]"
                    >
                      <span className="font-mono-tech text-[#9E7E43] pt-0.5">
                        0{index + 1}
                      </span>
                      <span className="text-[13.5px] text-[#090D16]">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* 6. Related services */}
              {relatedAreas.length > 0 && (
                <div className="border-t border-[#E2E4E9] pt-6">
                  <h3 className="font-mono-tech text-[#525866] mb-3">06. Related Practice Verticals</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {relatedAreas.map((rel) => (
                      <button
                        key={rel.id}
                        type="button"
                        onClick={() => onSelectArea(rel)}
                        className="text-left border border-[#E2E4E9] hover:border-[#9E7E43] p-3.5 transition-colors flex items-center justify-between gap-2"
                      >
                        <div>
                          <p className="font-mono-tech text-[#9E7E43] text-[10px]">{rel.index}</p>
                          <p className="text-[14px] font-medium text-[#090D16]">{rel.title}</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#525866]" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="bg-[#F7F7F5] border border-[#E2E4E9] p-4 text-[12px] text-[#525866]">
                {area.disclaimer}
              </div>
            </div>

            <div className="sticky bottom-0 bg-white border-t border-[#E2E4E9] px-6 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
              <span className="text-[12px] text-[#525866]">
                Explore sample scoping &amp; schedules in the demo portal
              </span>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenWorkspace();
                }}
                className="bg-[#090D16] text-white px-4 py-2.5 text-[13px] font-medium hover:bg-[#192134] transition-colors"
              >
                Open Client Workspace Demo
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
