import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpDown, AlertTriangle, Calendar, Search } from 'lucide-react';
import { RevealText } from '../../components/animations/RevealText';
import { FadeUp } from '../../components/animations/FadeUp';
import { SectionTransition } from '../../components/animations/SectionTransition';
import type { ComplianceCategory, ComplianceItem, ComplianceStatus } from '../../types';

interface ComplianceCalendarSectionProps {
  items: ComplianceItem[];
  loading: boolean;
  error: string | null;
  selectedCategory: ComplianceCategory;
  onCategoryChange: (category: ComplianceCategory) => void;
  selectedStatus: 'All' | ComplianceStatus;
  onStatusChange: (status: 'All' | ComplianceStatus) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  sortOrder: 'asc' | 'desc';
  onToggleSort: () => void;
  onRetry: () => void;
}

const CATEGORIES: ComplianceCategory[] = ['All', 'GST', 'Income Tax', 'TDS', 'MCA / ROC'];
const STATUSES: Array<'All' | ComplianceStatus> = [
  'All',
  'Monthly Return',
  'Quarterly Instalment',
  'Annual Statutory',
  'Needs Verification',
];

function statusStyle(status: ComplianceStatus): string {
  switch (status) {
    case 'Monthly Return':
      return 'bg-[#090D16]/5 text-[#090D16] border-[#E2E4E9]';
    case 'Quarterly Instalment':
      return 'bg-[#9E7E43]/12 text-[#7C602D] border-[#9E7E43]/35';
    case 'Annual Statutory':
      return 'bg-[#10B981]/10 text-[#047857] border-[#10B981]/30';
    case 'Needs Verification':
      return 'bg-slate-100 text-slate-700 border-slate-300';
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
  items,
  loading,
  error,
  selectedCategory,
  onCategoryChange,
  selectedStatus,
  onStatusChange,
  searchQuery,
  onSearchChange,
  sortOrder,
  onToggleSort,
  onRetry,
}) => {
  const [selectedMonth, setSelectedMonth] = useState<string>('All');
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  const monthOptions = useMemo(() => {
    const months = Array.from(new Set(items.map((i) => getMonthTag(i.dueDate))));
    return ['All', ...months];
  }, [items]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items
      .filter((item) => selectedCategory === 'All' || item.category === selectedCategory)
      .filter((item) => selectedStatus === 'All' || item.status === selectedStatus)
      .filter((item) => selectedMonth === 'All' || getMonthTag(item.dueDate) === selectedMonth)
      .filter(
        (item) =>
          !q ||
          item.filingName.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.applicableEntity.toLowerCase().includes(q) ||
          item.filingPeriod.toLowerCase().includes(q)
      )
      .sort((a, b) =>
        sortOrder === 'asc'
          ? a.dueDate.localeCompare(b.dueDate)
          : b.dueDate.localeCompare(a.dueDate)
      );
  }, [items, selectedCategory, selectedStatus, selectedMonth, searchQuery, sortOrder]);

  return (
    <section
      id="compliance"
      className="py-20 sm:py-28 bg-[#F7F7F5] border-b border-[#E2E4E9]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <SectionTransition index="09" label="REGULATORY REFERENCE TOOL" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10">
          <div className="lg:col-span-7">
            <RevealText
              variant="word"
              text="Compliance Information & Calendar"
              className="font-display font-semibold text-[32px] sm:text-[42px] text-[#090D16]"
            />
          </div>
          <FadeUp y={14} delay={0.1} className="lg:col-span-5">
            <div className="bg-white border border-[#E2E4E9] p-3.5 flex items-start gap-2.5 text-[12px] text-[#525866]">
              <AlertTriangle className="w-4 h-4 text-[#9E7E43] shrink-0 mt-0.5" />
              <span>
                Entries marked <strong>Pending Verification</strong> are indicative reference dates
                and are not published as confirmed statutory deadlines. Verify prevailing CBIC,
                CBDT, and MCA notifications prior to statutory filing.
              </span>
            </div>
          </FadeUp>
        </div>

        {/* Architectural Obsidian Reference Summary Bar */}
        <div className="bg-[#090D16] text-white p-4 sm:p-5 mb-4 flex flex-wrap items-center justify-between gap-4 border border-[#090D16]">
          <div className="space-y-1">
            <span className="font-mono-tech text-[#9E7E43] block">
              PERIOD TIMELINE · SELECT REFERENCE WINDOW
            </span>
            <p className="text-[12.5px] text-white/70">
              Showing {filteredItems.length} of {items.length} statutory &amp; compliance entries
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
                  {month === 'All' ? 'All Periods' : month}
                </button>
              );
            })}
          </div>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="bg-white border border-[#E2E4E9] p-4 sm:p-5 mb-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Category filter pills */}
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

            {/* Chronological sort button */}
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
                placeholder="Search by filing name, period, or entity applicability..."
                className="w-full pl-9 pr-4 py-2 text-[13.5px] bg-[#F7F7F5] border border-[#E2E4E9] text-[#090D16] placeholder:text-[#525866]/70 focus:outline-none focus:border-[#9E7E43]"
              />
            </div>

            <div className="md:col-span-4">
              <select
                aria-label="Filter compliance by status"
                value={selectedStatus}
                onChange={(e) => onStatusChange(e.target.value as 'All' | ComplianceStatus)}
                className="w-full px-3 py-2 text-[13.5px] bg-[#F7F7F5] border border-[#E2E4E9] text-[#090D16] focus:outline-none focus:border-[#9E7E43]"
              >
                {STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st === 'All' ? 'All Statuses' : st}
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
                onStatusChange('All');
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
                    <th className="py-3.5 px-5 font-mono-tech text-[#525866]">Filing Name</th>
                    <th className="py-3.5 px-5 font-mono-tech text-[#525866]">Category</th>
                    <th className="py-3.5 px-5 font-mono-tech text-[#525866]">FY / Period</th>
                    <th className="py-3.5 px-5 font-mono-tech text-[#525866]">Applicable Entity</th>
                    <th className="py-3.5 px-5 font-mono-tech text-[#525866]">Status</th>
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
                        <td className="py-4 px-5 font-mono-tech text-[#090D16] whitespace-nowrap">
                          <span className="inline-flex items-center gap-2">
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                isActive ? 'bg-[#9E7E43]' : 'bg-[#E2E4E9]'
                              }`}
                            />
                            {item.displayDate}
                          </span>
                        </td>
                        <td className="py-4 px-5 text-[14px] font-medium text-[#090D16]">
                          {item.filingName}
                        </td>
                        <td className="py-4 px-5">
                          <span className="font-mono-tech text-[#9E7E43] border border-[#9E7E43]/30 bg-[#9E7E43]/5 px-2 py-0.5 whitespace-nowrap">
                            {item.category}
                          </span>
                        </td>
                        <td className="py-4 px-5 text-[13px] text-[#525866] whitespace-nowrap">
                          {item.financialYear} · {item.filingPeriod}
                        </td>
                        <td className="py-4 px-5 text-[13px] text-[#525866]">
                          {item.applicableEntity}
                        </td>
                        <td className="py-4 px-5 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 text-[11.5px] font-medium border ${statusStyle(
                              item.status
                            )}`}
                          >
                            {item.status}
                          </span>
                        </td>
                        <td className="py-4 px-5 text-[11.5px] text-[#525866] space-y-1">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 text-[10.5px] font-medium border ${
                              item.verificationStatus === 'Verified'
                                ? 'bg-[#10B981]/10 text-[#047857] border-[#10B981]/30'
                                : 'bg-amber-50 text-amber-800 border-amber-200'
                            }`}
                          >
                            {item.verificationStatus}
                          </span>
                          <div className="text-[#090D16]">{item.verificationSource}</div>
                          <div className="text-[11px] text-[#525866]">
                            Verified on: {item.verificationDate}
                          </div>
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
                      className={`inline-flex items-center px-2 py-0.5 text-[11px] font-medium border ${statusStyle(
                        item.status
                      )}`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <h3 className="text-[15.5px] font-medium text-[#090D16] leading-snug">
                    {item.filingName}
                  </h3>
                  <div className="text-[12.5px] text-[#525866] space-y-1">
                    <p>
                      <strong className="text-[#090D16]">Category:</strong> {item.category} ·{' '}
                      {item.financialYear} ({item.filingPeriod})
                    </p>
                    <p>
                      <strong className="text-[#090D16]">Applicability:</strong>{' '}
                      {item.applicableEntity}
                    </p>
                    <div className="text-[11.5px] text-[#525866]/85 pt-2 border-t border-[#E2E4E9] space-y-1">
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
                        {item.verificationSource} · {item.verificationDate}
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
