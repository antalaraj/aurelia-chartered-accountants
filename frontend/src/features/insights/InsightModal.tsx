import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, X } from 'lucide-react';
import type { InsightArticle } from '../../types';

interface InsightModalProps {
  article: InsightArticle | null;
  onClose: () => void;
}

export const InsightModal: React.FC<InsightModalProps> = ({ article, onClose }) => {
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!article) return;
    const timer = window.setTimeout(() => closeRef.current?.focus(), 60);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [article, onClose]);

  return (
    <AnimatePresence>
      {article && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={article.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 bg-[#090D16]/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.article
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[88vh] bg-white border border-[#E2E4E9] shadow-2xl overflow-y-auto"
          >
            <div className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-[#E2E4E9] px-6 py-4 flex items-center justify-between gap-4">
              <span className="font-mono-tech text-[#9E7E43]">
                {article.category} · {article.readingTime}
              </span>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close article"
                className="p-1.5 border border-[#E2E4E9] text-[#525866] hover:text-[#090D16]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <h2 className="font-display font-semibold text-[24px] sm:text-[28px] text-[#090D16] leading-tight">
                {article.title}
              </h2>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px] text-[#525866] pb-4 border-b border-[#E2E4E9]">
                <span>{article.author}</span>
                <span>·</span>
                <span>Status: {article.publishedAt}</span>
                <span>·</span>
                <span>{article.applicablePeriod}</span>
              </div>

              <div className="bg-[#F7F7F5] border border-[#E2E4E9] p-4 space-y-2 text-[12px] text-[#525866]">
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-[#9E7E43] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p>
                      <strong className="text-[#090D16]">Applicable audience:</strong>{' '}
                      {article.audience}
                    </p>
                    <p>
                      <strong className="text-[#090D16]">Statutory basis:</strong>{' '}
                      {article.statutoryReference}
                    </p>
                    <p>{article.adviceDistinction}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4 text-[15px] text-[#090D16]/90 leading-[1.7]">
                {article.content.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
