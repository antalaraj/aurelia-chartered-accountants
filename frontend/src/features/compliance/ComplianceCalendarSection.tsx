import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpDown, AlertTriangle, Calendar, CheckCircle2, Search } from 'lucide-react';
import { RevealText } from '../../components/animations/RevealText';
import { FadeUp } from '../../components/animations/FadeUp';
import { SectionTransition } from '../../components/animations/SectionTransition';
import type { ComplianceCategory, ComplianceFrequency, ComplianceItem } from '../../types';

interface ComplianceCalendarSectionProps {
  confirmedItems: ComplianceItem[];
  provisionalItems: ComplianceItem[];
  scope: 'confirmed' | 'provisional';
  onScopeChange: (scope: 'confirmed' | 'provisional') => void;
  loading: boolean;
  error: string | null;
  selectedCategory: ComplianceCategory;
  onCategoryChange: (category: ComplianceCategory) => void;
  selectedFrequency: 'All' | ComplianceFrequency;
  onFrequencyChange: (freq: 'All' | ComplianceFrequency) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  sortOrder: 'asc' | 'desc';
  onToggleSort: () => void;
  onRetry: () => void;
}

const CATEGORIES: ComplianceCategory[] = ['All', 'GST', 'Income Tax', 'TDS', 'MCA / ROC'];
const FREQUENCIES: Array<'All' | ComplianceFrequency> = [
  'All',
  'Monthly',
  'Quarterly',
  'Half-Yearly',
  'Annual',
];

function frequencyStyle(frequency: ComplianceFrequency): string {
  switch (frequency) {
    case 'Monthly':
      return 'bg-[#090D16]/5 text-[#090D16] border-[#E2E4E9]';
    case 'Quarterly':
      return 'bg-[#9E7E43]/12 text-[#7C602D] border-[#9E7E43]/35';
    case 'Half-Yearly':
      return 'bg-slate-100 text-slate-700 border-slate-300';
    case 'Annual':
      return 'bg-[#10B981]/10 text-[#047857] border-[#10B981]/30';
  }
}

function getMonthTag(isoDate: string): string {
  const parts = isoDate.split('-');
  if (parts.length < 2) return 'All';
  const year = parts[0];
  const monthIdx = Number(parts[1]) - 1;
  const names = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${names[monthIdx] ?? 'Ref'} ${year}`;
}

export const ComplianceCalendarSection: React.FC<ComplianceCalendarSectionProps> = ({
  confirmedItems,
  provisionalItems,
  scope,
  onScopeChange,
  loading,
  error,
  selectedCategory,
  onCategoryChange,
  selectedFrequency,
  onFrequencyChange,
  searchQuery,
  onSearchChange,
  sortOrder,
  onToggleSort,
  onRetry,
}) => {
  const [selectedMonth, setSelectedMonth] = useState<string>('All');
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  const activeSourceItems = scope === 'confirmed' ? confirmedItems : provisionalItems;

  const monthOptions = useMemo(() => {
    const months = Array.from(new Set(activeSourceItems.map((i) => getMonthTag(i.dueDate))));
    return ['All', ...months];
  }, [activeSourceItems]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return activeSourceItems
      .filter((item) => selectedCategory === 'All' || item.category === selectedCategory)
      .filter((item) => selectedFrequency === 'All' || item.frequency === selectedFrequency)
      .filter((item) => selectedMonth === 'All' || getMonthTag(item.dueDate) === selectedMonth)
      .filter(
        (item) =>
          !q ||
          item.title.toLowerCase().includes(q) ||
          item.authority.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.applicableTaxpayerCategory.toLowerCase().includes(q) ||
          item.reportingPeriod.toLowerCase().includes(q)
      )
      .sort((a, b) =>
        sortOrder === 'asc'
          ? a.dueDate.localeCompare(b.dueDate)
          : b.dueDate.localeCompare(a.dueDate)
      );
  }, [
    activeSourceItems,
    selectedCategory,
    selectedFrequency,
    selectedMonth,
    searchQuery,
    sortOrder,
  ]);

  return (
    <section
      id="compliance"
      className="py-20 sm:py-28 bg-[#F7F7F5] border-b border-[#E2E4E9]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <SectionTransition index="09" label="Statutory Calendar" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-8">
          <div className="lg:col-span-7">
            <RevealText
              variant="word"
              text="Statutory Compliance Calendar"
              className="font-display font-semibold text-[32px] sm:text-[42px] text-[#090D16]"
            />
          </div>
          <FadeUp y={14} delay={0.1} className="lg:col-span-5">
            <div className="bg-white border border-[#E2E4E9] p-3.5 flex items-start gap-2.5 text-[12.5px] text-[#525866]">
              <AlertTriangle className="w-4 h-4 text-[#9E7E43] shrink-0 mt-0.5" />
              <span>
                Only due dates verified by a Chartered Accountant against official CBDT, CBIC, and
                MCA notifications are published in the confirmed calendar.
              </span>
            </div>
          </FadeUp>
        </div>

        {/* Confirmed vs. Provisional Scope Tabs */}
        <div
          role="tablist"
          aria-label="Compliance calendar verification scope"
          className="flex flex-wrap gap-2 mb-5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={scope === 'confirmed'}
            onClick={() => {
              onScopeChange('confirmed');
              setSelectedMonth('All');
            }}
            className={`inline-flex items-center gap-2 px-4 py-2.5 text-[13px] font-medium border transition-colors ${
              scope === 'confirmed'
                ? 'bg-[#090D16] text-white border-[#090D16]'
                : 'bg-white text-[#525866] border-[#E2E4E9] hover:text-[#090D16]'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
            <span>Confirmed Deadlines ({confirmedItems.length})</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={scope === 'provisional'}
            onClick={() => {
              onScopeChange('provisional');
              setSelectedMonth('All');
            }}
            className={`inline-flex items-center gap-2 px-4 py-2.5 text-[13px] font-medium border transition-colors ${
              scope === 'provisional'
                ? 'bg-[#090D16] text-white border-[#090D16]'
                : 'bg-white text-[#525866] border-[#E2E4E9] hover:text-[#090D16]'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5 text-[#9E7E43]" />
            <span>Provisional Schedule — Pending CA Review ({provisionalItems.length})</span>
          </button>
        </div>

        {scope === 'provisional' && (
          <div className="mb-5 bg-amber-50 border border-amber-200 px-4 py-3 text-[12.5px] text-amber-900 flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <span>
              <strong>Provisional Reference Only:</strong> These entries reflect standard recurring
              statutory cycles and have not yet been verified against current extensions or official
              circulars. They must not be treated as confirmed filing deadlines.
            </span>
          </div>
        )}

        {/* Month Filter Bar */}
        {activeSourceItems.length > 0 && (
          <div className="bg-[#090D16] text-white p-4 sm:p-5 mb-4 flex flex-wrap items-center justify-between gap-4 border border-[#090D16]">
            <div className="space-y-1">
              <span className="font-mono-tech text-[#9E7E43] block">
                {scope === 'confirmed'
                  ? 'CONFIRMED ENTRIES BY MONTH'
                  : 'PROVISIONAL REFERENCE BY MONTH (UNVERIFIED)'}
              </span>
              <p className="text-[12.5px] text-white/70">
                Showing {filteredItems.length} of {activeSourceItems.length} entries
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {monthOptions.map((month) => {
                const active = selectedMonth === month;
                return (
                  <button
                    key={month}
                    type="button"
                    onClick={() => setSelectedMonth(month)}
                    className={`relative px-3 py-1.5 font-mono-tech text-[10.5px] border transition-colors ${
                      active
                        ? 'bg-[#9E7E43] text-white border-[#9E7E43]'
                        : 'bg-white/5 text-white/75 border-white/15 hover:border-[#9E7E43]'
                    }`}
                  >
                    {month === 'All' ? 'All Months' : month}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Filter & Search Toolbar */}
        <div className="bg-white border border-[#E2E4E9] p-4 sm:p-5 mb-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div role="tablist" aria-label="Filter compliance by category" className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => onCategoryChange(category)}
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

            <button
              type="button"
              onClick={onToggleSort}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-[12px] font-medium border border-[#E2E4E9] bg-[#F7F7F5] text-[#090D16] hover:border-[#090D16] transition-colors"
            >
              <ArrowUpDown className="w-3.5 h-3.5 text-[#9E7E43]" />
              <span>Due Date: {sortOrder === 'asc' ? 'Earliest First' : 'Latest First'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-2 border-t border-[#E2E4E9]">
            <div className="md:col-span-8 relative">
              <Search className="w-4 h-4 text-[#525866] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                aria-label="Search compliance filings"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search by return name, authority, reporting period, or taxpayer category..."
                className="w-full pl-9 pr-4 py-2 text-[13.5px] bg-[#F7F7F5] border border-[#E2E4E9] text-[#090D16] placeholder:text-[#525866]/70 focus:outline-none focus:border-[#9E7E43]"
              />
            </div>

            <div className="md:col-span-4">
              <select
                aria-label="Filter compliance by frequency"
                value={selectedFrequency}
                onChange={(e) => onFrequencyChange(e.target.value as 'All' | ComplianceFrequency)}
                className="w-full px-3 py-2 text-[13.5px] bg-[#F7F7F5] border border-[#E2E4E9] text-[#090D16] focus:outline-none focus:border-[#9E7E43]"
              >
                {FREQUENCIES.map((freq) => (
                  <option key={freq} value={freq}>
                    {freq === 'All' ? 'All Frequencies' : `${freq} Filings`}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Error / Loading / Empty / Data views */}
        {error ? (
          <div className="bg-white border border-rose-200 p-8 text-center">
            <p className="text-[14px] font-medium text-[#090D16]">{error}</p>
            <button
              type="button"
              onClick={onRetry}
              className="mt-3 px-4 py-2 bg-[#090D16] text-white text-[13px]"
            >
              Retry Loading
            </button>
          </div>
        ) : loading ? (
          <div className="bg-white border border-[#E2E4E9] p-6 space-y-3">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-14 bg-[#F7F7F5] animate-pulse" />
            ))}
          </div>
        ) : scope === 'confirmed' && confirmedItems.length === 0 ? (
          <div className="bg-white border border-[#E2E4E9] p-8 sm:p-10 text-center space-y-3">
            <Calendar className="w-6 h-6 text-[#9E7E43] mx-auto" />
            <h3 className="font-display text-[19px] font-medium text-[#090D16]">
              No Confirmed Deadlines Published Currently
            </h3>
            <p className="text-[13.5px] text-[#525866] max-w-2xl mx-auto leading-relaxed">
              Statutory filing dates appear in this confirmed view only after a practising Chartered
              Accountant has checked them against current CBDT, CBIC, and MCA notifications and
              recorded a formal verification date.
            </p>
            {provisionalItems.length > 0 && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onScopeChange('provisional')}
                  className="px-4 py-2.5 bg-[#090D16] text-white text-[13px] font-medium hover:bg-[#192134] transition-colors"
                >
                  View Provisional Schedule ({provisionalItems.length} Unverified Entries)
                </button>
              </div>
            )}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="bg-white border border-[#E2E4E9] p-10 text-center">
            <Calendar className="w-6 h-6 text-[#9E7E43] mx-auto mb-2" />
            <p className="text-[15px] font-medium text-[#090D16]">
              No matching compliance entries found
            </p>
            <p className="text-[13px] text-[#525866] mt-1">
              Clear your search filter or switch to &ldquo;All&rdquo; categories.
            </p>
            <button
              type="button"
              onClick={() => {
                onCategoryChange('All');
                onFrequencyChange('All');
                onSearchChange('');
                setSelectedMonth('All');
              }}
              className="mt-4 px-4 py-2 border border-[#E2E4E9] text-[13px] text-[#090D16] hover:border-[#090D16]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden lg:block bg-white border border-[#E2E4E9] overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E2E4E9] bg-[#F7F7F5]">
                    <th className="py-3.5 px-5 font-mono-tech text-[#525866]">Due Date</th>
                    <th className="py-3.5 px-5 font-mono-tech text-[#525866]">Filing &amp; Authority</th>
                    <th className="py-3.5 px-5 font-mono-tech text-[#525866]">FY / AY / Period</th>
                    <th className="py-3.5 px-5 font-mono-tech text-[#525866]">Applicable Taxpayer</th>
                    <th className="py-3.5 px-5 font-mono-tech text-[#525866]">Deadline Basis</th>
                    <th className="py-3.5 px-5 font-mono-tech text-[#525866]">Verification</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E4E9]">
                  {filteredItems.map((item, idx) => {
                    const isActive = highlightedId === item.id;
                    return (
                      <motion.tr
                        key={item.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.25,
                          delay: Math.min(idx * 0.02, 0.2),
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        onMouseEnter={() => setHighlightedId(item.id)}
                        className={`transition-colors ${
                          isActive ? 'bg-[#F7F7F5]' : 'hover:bg-[#F7F7F5]/70'
                        }`}
                      >
                        <td className="py-4 px-5 font-mono-tech text-[#090D16] whitespace-nowrap align-top">
                          <span className="inline-flex items-center gap-2">
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                isActive ? 'bg-[#9E7E43]' : 'bg-[#E2E4E9]'
                              }`}
                            />
                            {item.displayDate}
                          </span>
                          <div className="mt-2">
                            <span
                              className={`inline-flex items-center px-2 py-0.5 text-[11px] font-sans font-medium border ${frequencyStyle(
                                item.frequency
                              )}`}
                            >
                              {item.frequency}
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-5 align-top">
                          <div className="text-[14px] font-medium text-[#090D16]">
                            {item.title}
                          </div>
                          <div className="text-[12px] text-[#525866] mt-0.5">
                            {item.authority} · {item.category}
                          </div>
                        </td>
                        <td className="py-4 px-5 text-[12.5px] text-[#525866] whitespace-nowrap align-top space-y-0.5">
                          <div className="font-medium text-[#090D16]">
                            {item.financialYear}
                            {item.assessmentYear ? ` (${item.assessmentYear})` : ''}
                          </div>
                          <div>Period: {item.reportingPeriod}</div>
                        </td>
                        <td className="py-4 px-5 text-[13px] text-[#525866] align-top">
                          {item.applicableTaxpayerCategory}
                        </td>
                        <td className="py-4 px-5 text-[12.5px] text-[#525866] align-top">
                          {item.deadlineBasis}
                        </td>
                        <td className="py-4 px-5 text-[11.5px] text-[#525866] space-y-1 align-top">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 text-[10.5px] font-medium border ${
                              item.verificationStatus === 'Verified'
                                ? 'bg-[#10B981]/10 text-[#047857] border-[#10B981]/30'
                                : 'bg-amber-50 text-amber-800 border-amber-200'
                            }`}
                          >
                            {item.verificationStatus}
                          </span>
                          <div className="text-[#090D16]">{item.notificationReference}</div>
                          <div className="text-[11px] text-[#525866]">
                            Last verified: {item.lastVerifiedDate ?? 'Pending CA review'}
                          </div>
                          {item.officialSourceUrl ? (
                            <a
                              href={item.officialSourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[11px] text-[#9E7E43] underline"
                            >
                              Official Source
                            </a>
                          ) : null}
                        </td>
                      </motion.tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile & Tablet Cards */}
            <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredItems.map((item) => (
                <article key={item.id} className="bg-white border border-[#E2E4E9] p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[#9E7E43]">{item.displayDate}</span>
                    <span
                      className={`inline-flex items-center px-2 py-0.5 text-[11px] font-medium border ${frequencyStyle(
                        item.frequency
                      )}`}
                    >
                      {item.frequency}
                    </span>
                  </div>
                  <h3 className="text-[15.5px] font-medium text-[#090D16] leading-snug">
                    {item.title}
                  </h3>
                  <div className="text-[12.5px] text-[#525866] space-y-1">
                    <p>
                      <strong className="text-[#090D16]">Authority:</strong> {item.authority} (
                      {item.category})
                    </p>
                    <p>
                      <strong className="text-[#090D16]">Period:</strong> {item.financialYear}
                      {item.assessmentYear ? ` / ${item.assessmentYear}` : ''} · {item.reportingPeriod}
                    </p>
                    <p>
                      <strong className="text-[#090D16]">Applicability:</strong>{' '}
                      {item.applicableTaxpayerCategory}
                    </p>
                    <p>
                      <strong className="text-[#090D16]">Basis:</strong> {item.deadlineBasis}
                    </p>
                    <div className="text-[11.5px] text-[#525866]/90 pt-2 border-t border-[#E2E4E9] space-y-1">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 text-[10.5px] font-medium border ${
                          item.verificationStatus === 'Verified'
                            ? 'bg-[#10B981]/10 text-[#047857] border-[#10B981]/30'
                            : 'bg-amber-50 text-amber-800 border-amber-200'
                        }`}
                      >
                        {item.verificationStatus}
                      </span>
                      <p>
                        {item.notificationReference} · Last verified:{' '}
                        {item.lastVerifiedDate ?? 'Pending CA review'}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
};
