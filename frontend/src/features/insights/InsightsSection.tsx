import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { RevealText } from '../../components/animations/RevealText';
import { FadeUp } from '../../components/animations/FadeUp';
import { SectionTransition } from '../../components/animations/SectionTransition';
import type { InsightArticle, InsightCategory } from '../../types';

interface InsightsSectionProps {
  insights: InsightArticle[];
  loading: boolean;
  onSelectArticle: (article: InsightArticle) => void;
}

const EditorialMarginSvg: React.FC = () => (
  <svg viewBox="0 0 360 190" fill="none" className="w-full h-auto" aria-hidden="true">
    <rect x="4" y="4" width="352" height="182" fill="#F7F7F5" stroke="#E2E4E9" />
    <line x1="24" y1="36" x2="336" y2="36" stroke="#9E7E43" strokeWidth="1.2" />
    <line x1="24" y1="72" x2="264" y2="72" stroke="#090D16" strokeOpacity="0.16" />
    <line x1="24" y1="100" x2="310" y2="100" stroke="#090D16" strokeOpacity="0.12" />
    <line x1="24" y1="128" x2="220" y2="128" stroke="#090D16" strokeOpacity="0.12" />
    <circle cx="292" cy="128" r="32" stroke="#9E7E43" strokeOpacity="0.6" strokeWidth="1.2" />
    <circle cx="292" cy="128" r="18" stroke="#090D16" strokeOpacity="0.35" strokeWidth="1.2" />
    <circle cx="292" cy="128" r="3" fill="#10B981" />
    <text
      x="24"
      y="164"
      fill="#525866"
      fontSize="8.5"
      letterSpacing="1.6"
      fontFamily="Geist Mono, monospace"
    >
      TECHNICAL REFERENCE · PENDING PARTNER REVIEW
    </text>
  </svg>
);

export const InsightsSection: React.FC<InsightsSectionProps> = ({
  insights,
  loading,
  onSelectArticle,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<InsightCategory>('All');

  const categories = useMemo<InsightCategory[]>(() => {
    const present = Array.from(new Set(insights.map((i) => i.category)));
    return ['All', ...present];
  }, [insights]);

  const visible = useMemo(
    () =>
      selectedCategory === 'All'
        ? insights
        : insights.filter((item) => item.category === selectedCategory),
    [insights, selectedCategory]
  );

  const leadArticle = visible[0];
  const secondaryArticles = visible.slice(1);

  return (
    <section id="insights" className="py-20 sm:py-28 bg-white border-b border-[#E2E4E9]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <SectionTransition index="12" label="Technical Reference Notes" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10">
          <div className="lg:col-span-7">
            <RevealText
              variant="word"
              text="Technical Notes & Compliance Guides"
              className="font-display font-semibold text-[32px] sm:text-[42px] text-[#090D16]"
            />
          </div>
          <FadeUp y={16} delay={0.1} className="lg:col-span-5">
            <p className="text-[14px] text-[#525866] leading-relaxed">
              Practical issue notes explaining recurring GST, audit, TDS, and working-capital
              checks. All notes are unattributed general information awaiting formal partner review.
            </p>
          </FadeUp>
        </div>

        {/* Category Filter Tabs */}
        {categories.length > 2 && (
          <div className="flex flex-wrap gap-1.5 mb-8">
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-[12.5px] font-medium border transition-colors ${
                    active
                      ? 'bg-[#090D16] text-white border-[#090D16]'
                      : 'bg-[#F7F7F5] text-[#525866] border-[#E2E4E9] hover:text-[#090D16]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-64 bg-[#F7F7F5] border border-[#E2E4E9] animate-pulse" />
            ))}
          </div>
        ) : visible.length === 0 ? (
          <div className="border border-[#E2E4E9] p-8 text-center text-[14px] text-[#525866]">
            No technical notes match the selected category.
          </div>
        ) : (
          <div className="space-y-6">
            {/* Lead Note */}
            {leadArticle && (
              <motion.article
                key={leadArticle.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 border border-[#E2E4E9] hover:border-[#9E7E43] transition-colors bg-[#F7F7F5]/45 group"
              >
                <div className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E2E4E9]">
                      <span className="font-mono-tech text-[#9E7E43]">
                        {leadArticle.category} · {leadArticle.applicablePeriod}
                      </span>
                      <span className="font-mono-tech text-[#525866]">
                        {leadArticle.readingTime}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display font-semibold text-[25px] sm:text-[30px] text-[#090D16] leading-tight">
                      {leadArticle.title}
                    </h3>
                    <p className="mt-3 text-[15px] text-[#525866] leading-relaxed max-w-2xl">
                      {leadArticle.summary}
                    </p>
                    <p className="mt-3 text-[12.5px] text-[#525866]">
                      <strong className="font-medium text-[#090D16]">Audience:</strong>{' '}
                      {leadArticle.audience}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E2E4E9] flex flex-wrap items-center justify-between gap-4">
                    <div className="text-[12px] text-[#525866]">
                      <strong className="font-medium text-[#090D16]">{leadArticle.author}</strong>{' '}
                      · Review status: {leadArticle.publishedAt}
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectArticle(leadArticle)}
                      className="inline-flex items-center gap-2 bg-[#090D16] text-white px-4 py-2 text-[13px] font-medium hover:bg-[#192134] transition-colors"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-[#9E7E43]" />
                      <span>Read Note</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5 p-6 sm:p-8 flex items-center justify-center bg-white border-t lg:border-t-0 lg:border-l border-[#E2E4E9]">
                  <EditorialMarginSvg />
                </div>
              </motion.article>
            )}

            {/* Secondary Notes Grid (balanced 3-column or 2-column row) */}
            {secondaryArticles.length > 0 && (
              <div
                className={`grid grid-cols-1 gap-6 ${
                  secondaryArticles.length === 1
                    ? 'md:grid-cols-1'
                    : secondaryArticles.length === 2
                      ? 'md:grid-cols-2'
                      : 'md:grid-cols-3'
                }`}
              >
                {secondaryArticles.map((article, idx) => (
                  <motion.article
                    key={article.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: Math.min(idx * 0.05, 0.25),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group relative border border-[#E2E4E9] bg-[#F7F7F5]/45 hover:bg-white hover:border-[#9E7E43] transition-colors p-6 sm:p-7 flex flex-col justify-between gap-6"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute top-0 left-0 right-0 h-[2px] bg-[#9E7E43] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-editorial"
                    />
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-tech text-[#9E7E43]">{article.category}</span>
                        <span className="font-mono-tech text-[#525866]">{article.readingTime}</span>
                      </div>

                      <h3 className="mt-4 font-display font-medium text-[20px] text-[#090D16] leading-snug">
                        {article.title}
                      </h3>
                      <p className="mt-2.5 text-[13.5px] text-[#525866] leading-relaxed">
                        {article.summary}
                      </p>
                      <p className="mt-3 text-[12px] text-[#525866]">
                        <strong className="font-medium text-[#090D16]">Audience:</strong>{' '}
                        {article.audience}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#E2E4E9] space-y-3">
                      <div className="text-[11.5px] text-[#525866]">
                        {article.statutoryReference} · Review: {article.publishedAt}
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] text-[#525866] truncate max-w-[60%]">
                          {article.applicablePeriod}
                        </span>
                        <button
                          type="button"
                          onClick={() => onSelectArticle(article)}
                          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#090D16] hover:text-[#9E7E43] transition-colors shrink-0"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>Read Note</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
