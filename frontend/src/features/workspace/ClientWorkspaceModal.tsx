import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  CalendarCheck,
  CheckSquare,
  FileText,
  FolderKanban,
  ShieldAlert,
  Square,
  X,
} from 'lucide-react';
import type {
  ConsultationConfirmation,
  ConsultationPayload,
  WorkspaceOverview,
  WorkspaceTask,
} from '../../types';
import {
  fetchWorkspaceData,
  patchWorkspaceTask,
  submitConsultationApi,
} from '../../services/api';
import {
  DEMO_WORKSPACE_OVERVIEW,
  DEMO_WORKSPACE_TASKS,
} from '../../services/demoData';
import { useToast } from '../../components/ui/ToastProvider';

interface ClientWorkspaceModalProps {
  open: boolean;
  onClose: () => void;
}

type WorkspaceTab = 'overview' | 'checklist' | 'consultation';

export const ClientWorkspaceModal: React.FC<ClientWorkspaceModalProps> = ({
  open,
  onClose,
}) => {
  const { pushToast } = useToast();
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('overview');
  const [overview, setOverview] = useState<WorkspaceOverview>(DEMO_WORKSPACE_OVERVIEW);
  const [tasks, setTasks] = useState<WorkspaceTask[]>(DEMO_WORKSPACE_TASKS);
  const [selectedTaskId, setSelectedTaskId] = useState<string>(DEMO_WORKSPACE_TASKS[0].id);
  const [onlyPending, setOnlyPending] = useState(false);
  const [loading, setLoading] = useState(false);

  // Consultation Scheduler state
  const [form, setForm] = useState<ConsultationPayload>({
    full_name: '',
    organization: '',
    email: '',
    consultation_type: 'Audit & Assurance Briefing',
    preferred_date: '2026-12-22',
    preferred_time: '10:30 IST',
    office_preference: 'Mumbai',
    notes: '',
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<ConsultationConfirmation | null>(null);

  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => closeRef.current?.focus(), 60);
    setLoading(true);
    fetchWorkspaceData()
      .then((res) => {
        setOverview(res.data.overview);
        setTasks(res.data.tasks);
        if (res.data.tasks.length > 0) {
          setSelectedTaskId(res.data.tasks[0].id);
        }
      })
      .finally(() => setLoading(false));

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const computedTrackers = useMemo(() => {
    return overview.trackers.map((tracker) => {
      const rel = tasks.filter((t) => t.trackerKey === tracker.id);
      if (rel.length === 0) return tracker;
      const done = rel.filter((t) => t.completed).length;
      const progress = Math.min(100, Math.round(40 + (done / rel.length) * 60));
      return {
        ...tracker,
        completedTasks: done,
        totalTasks: rel.length,
        progress,
      };
    });
  }, [overview.trackers, tasks]);

  const completedCount = useMemo(() => tasks.filter((t) => t.completed).length, [tasks]);
  const pendingCount = tasks.length - completedCount;

  const visibleTasks = useMemo(
    () => (onlyPending ? tasks.filter((t) => !t.completed) : tasks),
    [tasks, onlyPending]
  );

  const selectedTask = useMemo(
    () => tasks.find((t) => t.id === selectedTaskId) ?? tasks[0],
    [tasks, selectedTaskId]
  );

  const handleToggleTask = async (task: WorkspaceTask) => {
    const nextCompleted = !task.completed;
    // Optimistic update
    setTasks((prev) =>
      prev.map((item) =>
        item.id === task.id
          ? {
              ...item,
              completed: nextCompleted,
              status: nextCompleted ? 'Verified (Demo)' : 'Pending Verification (Demo)',
            }
          : item
      )
    );

    try {
      const res = await patchWorkspaceTask(task.id, nextCompleted);
      setTasks((prev) => prev.map((item) => (item.id === task.id ? res.task : item)));
      pushToast({
        tone: 'success',
        title: `${task.title}`,
        description: nextCompleted
          ? 'Marked complete in demo workspace (in-memory state).'
          : 'Reopened as pending in demo workspace.',
      });
    } catch {
      pushToast({
        tone: 'warning',
        title: 'Updated in local UI state',
        description: 'Demo checklist updated locally.',
      });
    }
  };

  const handleConsultationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (form.full_name.trim().length < 2) {
      setFormError('Please enter at least 2 characters for your name.');
      return;
    }
    if (!form.email.includes('@') || !form.email.split('@')[1]?.includes('.')) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (!form.preferred_date) {
      setFormError('Please select a preferred demonstration date.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitConsultationApi({
        ...form,
        full_name: form.full_name.trim(),
        email: form.email.trim(),
      });
      setConfirmation(res.data);
      pushToast({
        tone: 'success',
        title: `Demo Reference ${res.data.reference_id}`,
        description: 'Validated demo consultation request (no live booking made).',
      });
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : 'Unable to validate demo consultation payload.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Client Workspace Demonstration Portal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 bg-[#090D16]/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl max-h-[92vh] bg-white border border-[#E2E4E9] shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Modal Header */}
            <div className="bg-[#090D16] text-white px-5 sm:px-7 py-4 flex items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono-tech text-[#9E7E43]">
                    CLIENT WORKSPACE // DEMO PORTAL
                  </span>
                  <span className="font-mono-tech text-[10px] bg-white/10 text-white/80 px-2 py-0.5">
                    {overview.financialYear}
                  </span>
                </div>
                <h2 className="font-display text-[20px] sm:text-[22px] font-medium mt-1">
                  {overview.clientName}
                </h2>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close Client Workspace"
                className="p-2 border border-white/15 text-white/75 hover:text-white hover:border-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Demo safety notice */}
            <div className="bg-[#9E7E43]/12 border-b border-[#9E7E43]/30 px-5 sm:px-7 py-2.5 flex items-center gap-2.5 text-[12px] text-[#090D16]">
              <ShieldAlert className="w-4 h-4 text-[#9E7E43] shrink-0" />
              <span>
                <strong>Demonstration Portal Only:</strong> {overview.notice}
              </span>
            </div>

            {/* Navigation Tabs */}
            <div
              role="tablist"
              aria-label="Client Workspace Sections"
              className="px-5 sm:px-7 border-b border-[#E2E4E9] bg-[#F7F7F5] flex flex-wrap gap-2 py-2.5"
            >
              {[
                { id: 'overview', label: 'Overview & Trackers', icon: FolderKanban },
                { id: 'checklist', label: `Document Checklist (${pendingCount} Pending)`, icon: FileText },
                { id: 'consultation', label: 'Consultation Scheduler', icon: CalendarCheck },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => setActiveTab(tab.id as WorkspaceTab)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 text-[12.5px] font-medium border transition-colors ${
                      active
                        ? 'bg-[#090D16] text-white border-[#090D16]'
                        : 'bg-white text-[#525866] border-[#E2E4E9] hover:text-[#090D16]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 text-[#9E7E43]" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab Content */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-7">
              {loading ? (
                <div className="space-y-4">
                  <div className="h-24 bg-[#F7F7F5] animate-pulse" />
                  <div className="h-44 bg-[#F7F7F5] animate-pulse" />
                </div>
              ) : (
                <>
                  {activeTab === 'overview' && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-[#F7F7F5] border border-[#E2E4E9] p-4">
                          <span className="font-mono-tech text-[#525866]">SAMPLE ENTITY</span>
                          <p className="mt-1 text-[15px] font-medium text-[#090D16]">
                            {overview.clientName}
                          </p>
                          <p className="text-[12px] text-[#525866] mt-0.5">
                            Code: {overview.clientCode}
                          </p>
                        </div>
                        <div className="bg-[#F7F7F5] border border-[#E2E4E9] p-4">
                          <span className="font-mono-tech text-[#525866]">ENGAGEMENT LEAD</span>
                          <p className="mt-1 text-[15px] font-medium text-[#090D16]">
                            {overview.engagementPartner}
                          </p>
                          <p className="text-[12px] text-[#525866] mt-0.5">
                            {overview.engagementStatus}
                          </p>
                        </div>
                        <div className="bg-[#F7F7F5] border border-[#E2E4E9] p-4">
                          <span className="font-mono-tech text-[#525866]">CHECKLIST READINESS</span>
                          <p className="mt-1 text-[22px] font-display font-semibold text-[#090D16] tabular-nums">
                            {completedCount} / {tasks.length} Items
                          </p>
                          <p className="text-[12px] text-[#525866] mt-0.5">
                            {pendingCount} pending demonstration items
                          </p>
                        </div>
                      </div>

                      <div>
                        <h3 className="font-mono-tech text-[#525866] mb-3">
                          FILING &amp; AUDIT TRACKERS (DYNAMIC DEMO STATE)
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {computedTrackers.map((tracker) => (
                            <div
                              key={tracker.id}
                              className="border border-[#E2E4E9] p-5 bg-white space-y-3"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-mono-tech text-[#9E7E43]">
                                  {tracker.period}
                                </span>
                                <span className="font-display text-[20px] font-semibold tabular-nums text-[#090D16]">
                                  {tracker.progress}%
                                </span>
                              </div>
                              <p className="text-[14.5px] font-medium text-[#090D16]">
                                {tracker.label}
                              </p>
                              <div className="h-1.5 w-full bg-[#F7F7F5] overflow-hidden">
                                <div
                                  className="h-full bg-[#090D16] transition-all duration-500"
                                  style={{ width: `${tracker.progress}%` }}
                                />
                              </div>
                              <p className="text-[12px] text-[#525866]">
                                {tracker.completedTasks} of {tracker.totalTasks} linked documents
                                marked ready
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="border border-[#E2E4E9] bg-[#F7F7F5] p-4 flex flex-wrap items-center justify-between gap-3">
                        <p className="text-[13px] text-[#525866]">
                          Toggle items in the Document Checklist to see tracker percentages update
                          live.
                        </p>
                        <button
                          type="button"
                          onClick={() => setActiveTab('checklist')}
                          className="bg-[#090D16] text-white px-4 py-2 text-[12.5px] font-medium"
                        >
                          Review Document Checklist →
                        </button>
                      </div>
                    </div>
                  )}

                  {activeTab === 'checklist' && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                      <div className="lg:col-span-7 space-y-3">
                        <div className="flex items-center justify-between gap-3 pb-2 border-b border-[#E2E4E9]">
                          <span className="font-mono-tech text-[#525866]">
                            DOCUMENT CHECKLIST ({visibleTasks.length})
                          </span>
                          <button
                            type="button"
                            onClick={() => setOnlyPending((p) => !p)}
                            className={`px-3 py-1 text-[12px] border transition-colors ${
                              onlyPending
                                ? 'bg-[#090D16] text-white border-[#090D16]'
                                : 'bg-white text-[#525866] border-[#E2E4E9]'
                            }`}
                          >
                            {onlyPending ? 'Showing Pending Only' : 'Filter: Pending Items'}
                          </button>
                        </div>

                        {visibleTasks.length === 0 ? (
                          <div className="border border-[#E2E4E9] p-6 text-center text-[13.5px] text-[#525866]">
                            All demonstration checklist items are marked complete.
                          </div>
                        ) : (
                          visibleTasks.map((task) => {
                            const isSelected = selectedTask?.id === task.id;
                            return (
                              <div
                                key={task.id}
                                className={`border p-4 flex items-start gap-3 transition-colors ${
                                  isSelected
                                    ? 'border-[#9E7E43] bg-[#F7F7F5]'
                                    : 'border-[#E2E4E9] bg-white'
                                }`}
                              >
                                <button
                                  type="button"
                                  aria-label={`Toggle completion for ${task.title}`}
                                  onClick={() => handleToggleTask(task)}
                                  className="mt-0.5 text-[#090D16] hover:text-[#9E7E43] shrink-0"
                                >
                                  {task.completed ? (
                                    <CheckSquare className="w-4 h-4 text-[#10B981]" />
                                  ) : (
                                    <Square className="w-4 h-4 text-[#525866]" />
                                  )}
                                </button>

                                <button
                                  type="button"
                                  onClick={() => setSelectedTaskId(task.id)}
                                  className="flex-1 text-left"
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="font-mono-tech text-[#9E7E43] text-[10px]">
                                      {task.category}
                                    </span>
                                    <span className="font-mono-tech text-[10px] text-[#525866]">
                                      {task.dueDate}
                                    </span>
                                  </div>
                                  <p
                                    className={`text-[14px] font-medium mt-0.5 ${
                                      task.completed
                                        ? 'line-through text-[#525866]'
                                        : 'text-[#090D16]'
                                    }`}
                                  >
                                    {task.title}
                                  </p>
                                  <p className="text-[12px] text-[#525866] mt-0.5">
                                    Status: {task.status}
                                  </p>
                                </button>
                              </div>
                            );
                          })
                        )}
                      </div>

                      {/* Selected Task & Sample Document Metadata */}
                      {selectedTask && (
                        <div className="lg:col-span-5 border border-[#E2E4E9] bg-[#F7F7F5] p-5 space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="font-mono-tech text-[#9E7E43]">
                              TASK &amp; DOCUMENT METADATA
                            </span>
                            <span className="font-mono-tech text-[#525866]">DEMO RECORD</span>
                          </div>

                          <h4 className="font-display font-medium text-[18px] text-[#090D16]">
                            {selectedTask.title}
                          </h4>
                          <p className="text-[13px] text-[#525866] leading-relaxed">
                            {selectedTask.notes}
                          </p>

                          <dl className="border-t border-[#E2E4E9] pt-3 space-y-2 text-[12.5px]">
                            <div className="flex justify-between gap-2">
                              <dt className="text-[#525866]">Assigned Owner</dt>
                              <dd className="font-medium text-[#090D16]">{selectedTask.owner}</dd>
                            </div>
                            <div className="flex justify-between gap-2">
                              <dt className="text-[#525866]">Sample File Name</dt>
                              <dd className="font-mono text-[11.5px] text-[#090D16] truncate">
                                {selectedTask.documentMeta.fileName}
                              </dd>
                            </div>
                            <div className="flex justify-between gap-2">
                              <dt className="text-[#525866]">Format / Size</dt>
                              <dd className="text-[#090D16]">
                                {selectedTask.documentMeta.format} · {selectedTask.documentMeta.size}
                              </dd>
                            </div>
                            <div className="flex justify-between gap-2">
                              <dt className="text-[#525866]">Last Updated</dt>
                              <dd className="text-[#090D16]">
                                {selectedTask.documentMeta.lastUpdated}
                              </dd>
                            </div>
                          </dl>

                          <div className="pt-2 border-t border-[#E2E4E9] text-[11.5px] text-[#525866]">
                            Note: Sample metadata only. No real files are uploaded or stored on this
                            demonstration portal.
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {activeTab === 'consultation' && (
                    <div className="max-w-2xl">
                      {confirmation ? (
                        <div className="border border-[#10B981] bg-[#10B981]/[0.04] p-6 space-y-4">
                          <div className="flex items-center justify-between gap-3">
                            <span className="font-mono-tech text-[#047857]">
                              DEMO SUBMISSION VALIDATED
                            </span>
                            <span className="font-mono-tech text-[#090D16] border border-[#E2E4E9] bg-white px-2.5 py-1">
                              {confirmation.reference_id}
                            </span>
                          </div>
                          <h3 className="font-display text-[22px] font-semibold text-[#090D16]">
                            Demonstration Consultation Request Recorded
                          </h3>
                          <p className="text-[14px] text-[#090D16] leading-relaxed">
                            {confirmation.message}
                          </p>
                          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-white border border-[#E2E4E9] p-4 text-[13px]">
                            <div>
                              <dt className="font-mono-tech text-[#525866]">TOPIC</dt>
                              <dd className="font-medium mt-0.5">
                                {confirmation.consultation_type}
                              </dd>
                            </div>
                            <div>
                              <dt className="font-mono-tech text-[#525866]">PREFERRED SLOT</dt>
                              <dd className="font-medium mt-0.5">
                                {confirmation.preferred_date} · {confirmation.preferred_time}
                              </dd>
                            </div>
                            <div>
                              <dt className="font-mono-tech text-[#525866]">OFFICE / MODE</dt>
                              <dd className="font-medium mt-0.5">
                                {confirmation.office_preference}
                              </dd>
                            </div>
                            <div>
                              <dt className="font-mono-tech text-[#525866]">MODE</dt>
                              <dd className="font-medium mt-0.5">
                                Demo Only (No Real Appointment Booked)
                              </dd>
                            </div>
                          </dl>
                          <p className="text-[12px] text-[#525866]">{confirmation.disclaimer}</p>
                          <button
                            type="button"
                            onClick={() => setConfirmation(null)}
                            className="px-4 py-2 bg-[#090D16] text-white text-[13px] font-medium"
                          >
                            Submit Another Demo Request
                          </button>
                        </div>
                      ) : (
                        <form onSubmit={handleConsultationSubmit} className="space-y-4">
                          <div className="border-b border-[#E2E4E9] pb-3">
                            <h3 className="font-display text-[20px] font-semibold text-[#090D16]">
                              Schedule Demonstration Advisory Briefing
                            </h3>
                            <p className="text-[13px] text-[#525866] mt-0.5">
                              Validates against the FastAPI consultation endpoint without sending
                              real emails or booking a live appointment.
                            </p>
                          </div>

                          {formError && (
                            <div className="border border-rose-300 bg-rose-50 px-3.5 py-2.5 text-[13px] text-rose-800 flex items-center gap-2">
                              <AlertCircle className="w-4 h-4 shrink-0" />
                              <span>{formError}</span>
                            </div>
                          )}

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label
                                htmlFor="cons-name"
                                className="block text-[12.5px] font-medium text-[#090D16] mb-1"
                              >
                                Full Name *
                              </label>
                              <input
                                id="cons-name"
                                type="text"
                                required
                                value={form.full_name}
                                onChange={(e) =>
                                  setForm((prev) => ({ ...prev, full_name: e.target.value }))
                                }
                                placeholder="e.g. Siddharth Mehta"
                                className="w-full px-3 py-2 text-[13.5px] border border-[#E2E4E9] bg-[#F7F7F5] focus:outline-none focus:border-[#9E7E43]"
                              />
                            </div>
                            <div>
                              <label
                                htmlFor="cons-email"
                                className="block text-[12.5px] font-medium text-[#090D16] mb-1"
                              >
                                Email Address *
                              </label>
                              <input
                                id="cons-email"
                                type="email"
                                required
                                value={form.email}
                                onChange={(e) =>
                                  setForm((prev) => ({ ...prev, email: e.target.value }))
                                }
                                placeholder="demo.user@example.com"
                                className="w-full px-3 py-2 text-[13.5px] border border-[#E2E4E9] bg-[#F7F7F5] focus:outline-none focus:border-[#9E7E43]"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label
                                htmlFor="cons-type"
                                className="block text-[12.5px] font-medium text-[#090D16] mb-1"
                              >
                                Consultation Type
                              </label>
                              <select
                                id="cons-type"
                                value={form.consultation_type}
                                onChange={(e) =>
                                  setForm((prev) => ({
                                    ...prev,
                                    consultation_type: e.target.value as ConsultationPayload['consultation_type'],
                                  }))
                                }
                                className="w-full px-3 py-2 text-[13.5px] border border-[#E2E4E9] bg-[#F7F7F5] focus:outline-none focus:border-[#9E7E43]"
                              >
                                <option value="Audit & Assurance Briefing">
                                  Audit &amp; Assurance Briefing
                                </option>
                                <option value="Direct Tax & FY 2026–27 Planning">
                                  Direct Tax &amp; FY 2026–27 Planning
                                </option>
                                <option value="GST Advisory & Reconciliation">
                                  GST Advisory &amp; Reconciliation
                                </option>
                                <option value="Transaction & Valuation Scoping">
                                  Transaction &amp; Valuation Scoping
                                </option>
                                <option value="Corporate & FEMA Compliance">
                                  Corporate &amp; FEMA Compliance
                                </option>
                              </select>
                            </div>
                            <div>
                              <label
                                htmlFor="cons-office"
                                className="block text-[12.5px] font-medium text-[#090D16] mb-1"
                              >
                                Office / Mode
                              </label>
                              <select
                                id="cons-office"
                                value={form.office_preference}
                                onChange={(e) =>
                                  setForm((prev) => ({
                                    ...prev,
                                    office_preference: e.target.value as ConsultationPayload['office_preference'],
                                  }))
                                }
                                className="w-full px-3 py-2 text-[13.5px] border border-[#E2E4E9] bg-[#F7F7F5] focus:outline-none focus:border-[#9E7E43]"
                              >
                                <option value="Mumbai">Mumbai</option>
                                <option value="Ahmedabad">Ahmedabad</option>
                                <option value="Bengaluru">Bengaluru</option>
                                <option value="Virtual Briefing">Virtual Briefing</option>
                              </select>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label
                                htmlFor="cons-date"
                                className="block text-[12.5px] font-medium text-[#090D16] mb-1"
                              >
                                Preferred Date *
                              </label>
                              <input
                                id="cons-date"
                                type="date"
                                required
                                value={form.preferred_date}
                                onChange={(e) =>
                                  setForm((prev) => ({ ...prev, preferred_date: e.target.value }))
                                }
                                className="w-full px-3 py-2 text-[13.5px] border border-[#E2E4E9] bg-[#F7F7F5] focus:outline-none focus:border-[#9E7E43]"
                              />
                            </div>
                            <div>
                              <label
                                htmlFor="cons-time"
                                className="block text-[12.5px] font-medium text-[#090D16] mb-1"
                              >
                                Available Demo Time Slot
                              </label>
                              <select
                                id="cons-time"
                                value={form.preferred_time}
                                onChange={(e) =>
                                  setForm((prev) => ({
                                    ...prev,
                                    preferred_time: e.target.value as ConsultationPayload['preferred_time'],
                                  }))
                                }
                                className="w-full px-3 py-2 text-[13.5px] border border-[#E2E4E9] bg-[#F7F7F5] focus:outline-none focus:border-[#9E7E43]"
                              >
                                <option value="10:30 IST">10:30 IST</option>
                                <option value="12:00 IST">12:00 IST</option>
                                <option value="15:00 IST">15:00 IST</option>
                                <option value="17:00 IST">17:00 IST</option>
                              </select>
                            </div>
                          </div>

                          <div>
                            <label
                              htmlFor="cons-notes"
                              className="block text-[12.5px] font-medium text-[#090D16] mb-1"
                            >
                              Non-Confidential Topic Notes (Optional)
                            </label>
                            <textarea
                              id="cons-notes"
                              rows={3}
                              value={form.notes}
                              onChange={(e) =>
                                setForm((prev) => ({ ...prev, notes: e.target.value }))
                              }
                              placeholder="Do not enter real client financials, PANs, or confidential data..."
                              className="w-full px-3 py-2 text-[13.5px] border border-[#E2E4E9] bg-[#F7F7F5] focus:outline-none focus:border-[#9E7E43]"
                            />
                          </div>

                          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                            <span className="text-[11.5px] text-[#525866]">
                              Demo endpoint validation only — no persistent storage.
                            </span>
                            <button
                              type="submit"
                              disabled={submitting}
                              className="bg-[#090D16] text-white px-5 py-2.5 text-[13.5px] font-medium hover:bg-[#192134] disabled:opacity-50 transition-colors"
                            >
                              {submitting ? 'Submitting Demo Request...' : 'Submit Demo Request'}
                            </button>
                          </div>
                        </form>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
