import React, { useMemo, useState } from 'react';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { RevealText } from '../../components/animations/RevealText';
import type { InsightArticle, InsightCategory } from '../../types';

interface InsightsSectionProps {
  insights: InsightArticle[];
  loading: boolean;
  onSelectArticle: (article: InsightArticle) => void;
}

const INSIGHT_CATEGORIES: InsightCategory[] = [
  'All',
  'Taxation',
  'GST',
  'Audit & Assurance',
  'Corporate Law',
  'Regulatory Updates',
];

export const InsightsSection: React.FC<InsightsSectionProps> = ({
  insights,
  loading,
  onSelectArticle,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<InsightCategory>('All');

  const visible = useMemo(
    () =>
      selectedCategory === 'All'
        ? insights
        : insights.filter((item) => item.category === selectedCategory),
    [insights, selectedCategory]
  );

  return (
    <section id="insights" className="py-20 sm:py-28 bg-white border-b border-[#E2E4E9]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10">
          <div className="lg:col-span-7">
            <span className="font-mono-tech text-[#9E7E43]">
              SECTION 10 // INSIGHTS &amp; KNOWLEDGE
            </span>
            <RevealText className="mt-3">
              <h2 className="font-display font-semibold text-[32px] sm:text-[42px] text-[#090D16]">
                Technical Briefings &amp; Commentary
              </h2>
            </RevealText>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[14px] text-[#525866]">
              Technical briefings and regulatory commentary across direct tax, GST, audit, and
              corporate law. General informational commentary; not a substitute for formal
              statutory advice.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-1.5 mb-8">
          {INSIGHT_CATEGORIES.map((category) => {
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

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-64 bg-[#F7F7F5] border border-[#E2E4E9] animate-pulse" />
            ))}
          </div>
        ) : visible.length === 0 ? (
          <div className="border border-[#E2E4E9] p-8 text-center text-[14px] text-[#525866]">
            No illustrative articles match the selected category.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map((article) => (
              <article
                key={article.id}
                className="border border-[#E2E4E9] bg-[#F7F7F5]/60 hover:bg-white hover:border-[#9E7E43] transition-colors p-6 sm:p-7 flex flex-col justify-between gap-6"
              >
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
                </div>

                <div className="pt-4 border-t border-[#E2E4E9] space-y-3">
                  <div className="flex items-center justify-between text-[12px] text-[#525866]">
                    <span>{article.author}</span>
                    <span>{article.publishedAt}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[10px] text-[#525866]">
                      TECHNICAL BRIEFING
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectArticle(article)}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#090D16] hover:text-[#9E7E43] transition-colors"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Read Briefing</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
