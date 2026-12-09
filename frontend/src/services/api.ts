import type {
  ComplianceItem,
  ConsultationConfirmation,
  ConsultationPayload,
  ContactEnquiryConfirmation,
  ContactEnquiryPayload,
  DataSourceMode,
  InsightArticle,
  PartnerProfile,
  PracticeArea,
  TaxEstimateInput,
  TaxEstimateResult,
  WorkspaceOverview,
  WorkspaceTask,
} from '../types';
import {
  DEMO_COMPLIANCE_ITEMS,
  DEMO_INSIGHTS,
  DEMO_PARTNERS,
  DEMO_PRACTICE_AREAS,
  DEMO_WORKSPACE_OVERVIEW,
  DEMO_WORKSPACE_TASKS,
} from './demoData';
import { calculateTaxEstimateLocally } from '../features/taxation/taxCalculator';

const API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/+$/, '') ?? '';

interface ApiEnvelope<T> {
  status: string;
  data: T;
  meta?: Record<string, unknown>;
}

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 5000);
  try {
    const response = await fetch(`${API_BASE}${path}`, {
      ...init,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        ...(init?.headers ?? {}),
      },
    });
    if (!response.ok) {
      const errorPayload = await response.json().catch(() => null);
      const message =
        errorPayload?.error?.message ??
        errorPayload?.detail ??
        `Request failed with status ${response.status}`;
      throw new Error(message);
    }
    const body = (await response.json()) as ApiEnvelope<T>;
    return body.data;
  } finally {
    window.clearTimeout(timeout);
  }
}

export interface WithSource<T> {
  data: T;
  source: DataSourceMode;
}

export async function checkBackendHealth(): Promise<boolean> {
  try {
    await requestJson('/api/health');
    return true;
  } catch {
    return false;
  }
}

export async function fetchPracticeAreas(): Promise<WithSource<PracticeArea[]>> {
  try {
    const data = await requestJson<PracticeArea[]>('/api/practice-areas');
    return { data, source: 'api' };
  } catch {
    return { data: DEMO_PRACTICE_AREAS, source: 'demo-fallback' };
  }
}

export async function fetchComplianceItems(params?: {
  category?: string;
  status?: string;
  search?: string;
  sort?: 'asc' | 'desc';
}): Promise<WithSource<ComplianceItem[]>> {
  const qs = new URLSearchParams();
  if (params?.category && params.category !== 'All') qs.set('category', params.category);
  if (params?.status && params.status !== 'All') qs.set('status', params.status);
  if (params?.search?.trim()) qs.set('search', params.search.trim());
  if (params?.sort) qs.set('sort', params.sort);
  const query = qs.toString() ? `?${qs.toString()}` : '';

  try {
    const data = await requestJson<ComplianceItem[]>(`/api/compliance${query}`);
    return { data, source: 'api' };
  } catch {
    let items = [...DEMO_COMPLIANCE_ITEMS];
    if (params?.category && params.category !== 'All') {
      items = items.filter((i) => i.category === params.category);
    }
    if (params?.status && params.status !== 'All') {
      items = items.filter((i) => i.status === params.status);
    }
    if (params?.search?.trim()) {
      const q = params.search.trim().toLowerCase();
      items = items.filter(
        (i) =>
          i.filingName.toLowerCase().includes(q) ||
          i.category.toLowerCase().includes(q) ||
          i.applicableEntity.toLowerCase().includes(q)
      );
    }
    items.sort((a, b) =>
      params?.sort === 'desc'
        ? b.dueDate.localeCompare(a.dueDate)
        : a.dueDate.localeCompare(b.dueDate)
    );
    return { data: items, source: 'demo-fallback' };
  }
}

export async function fetchPartners(): Promise<WithSource<PartnerProfile[]>> {
  try {
    const data = await requestJson<PartnerProfile[]>('/api/partners');
    return { data, source: 'api' };
  } catch {
    return { data: DEMO_PARTNERS, source: 'demo-fallback' };
  }
}

export async function fetchInsights(): Promise<WithSource<InsightArticle[]>> {
  try {
    const data = await requestJson<InsightArticle[]>('/api/insights');
    return { data, source: 'api' };
  } catch {
    return { data: DEMO_INSIGHTS, source: 'demo-fallback' };
  }
}

export async function estimateTaxApi(
  payload: TaxEstimateInput
): Promise<WithSource<TaxEstimateResult>> {
  try {
    const data = await requestJson<TaxEstimateResult>('/api/tax/estimate', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    return { data, source: 'api' };
  } catch {
    return {
      data: calculateTaxEstimateLocally(payload),
      source: 'demo-fallback',
    };
  }
}

export async function fetchWorkspaceData(): Promise<
  WithSource<{ overview: WorkspaceOverview; tasks: WorkspaceTask[] }>
> {
  try {
    const [overview, tasks] = await Promise.all([
      requestJson<WorkspaceOverview>('/api/workspace/overview'),
      requestJson<WorkspaceTask[]>('/api/workspace/tasks'),
    ]);
    return { data: { overview, tasks }, source: 'api' };
  } catch {
    return {
      data: {
        overview: DEMO_WORKSPACE_OVERVIEW,
        tasks: DEMO_WORKSPACE_TASKS,
      },
      source: 'demo-fallback',
    };
  }
}

export async function patchWorkspaceTask(
  taskId: string,
  completed: boolean
): Promise<{ task: WorkspaceTask; source: DataSourceMode }> {
  try {
    const task = await requestJson<WorkspaceTask>(`/api/workspace/tasks/${taskId}`, {
      method: 'PATCH',
      body: JSON.stringify({ completed }),
    });
    return { task, source: 'api' };
  } catch {
    const existing = DEMO_WORKSPACE_TASKS.find((t) => t.id === taskId);
    if (!existing) throw new Error('Task not found.');
    return {
      task: {
        ...existing,
        completed,
        status: completed ? 'Verified' : 'Pending Verification',
      },
      source: 'demo-fallback',
    };
  }
}

export async function submitConsultationApi(
  payload: ConsultationPayload
): Promise<WithSource<ConsultationConfirmation>> {
  try {
    const data = await requestJson<ConsultationConfirmation>('/api/consultations', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    return { data, source: 'api' };
  } catch (err) {
    const ref = `AUR-INQ-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    if (err instanceof Error && err.message.includes('validation')) {
      throw err;
    }
    return {
      data: {
        reference_id: ref,
        submitted_at: new Date().toISOString(),
        consultation_type: payload.consultation_type,
        preferred_date: payload.preferred_date,
        preferred_time: payload.preferred_time,
        office_preference: payload.office_preference,
        demo_mode: true,
        message: `Inquiry reference ${ref} recorded for ${payload.full_name}. Formal scheduling confirmation will follow upon partner office review.`,
        disclaimer:
          'Online consultation inquiries are validated for scheduling review and do not establish a client-practitioner engagement.',
      },
      source: 'demo-fallback',
    };
  }
}

export async function submitContactEnquiryApi(
  payload: ContactEnquiryPayload
): Promise<ContactEnquiryConfirmation> {
  return requestJson<ContactEnquiryConfirmation>('/api/contact', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
