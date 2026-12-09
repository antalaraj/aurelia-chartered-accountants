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
  DEMO_INSIGHTS,
  DEMO_PRACTICE_AREAS,
  DEMO_PROVISIONAL_COMPLIANCE_ITEMS,
  DEMO_WORKSPACE_OVERVIEW,
  DEMO_WORKSPACE_TASKS,
} from './demoData';
import { DEFAULT_FIRM_CONFIG, type FirmPublicConfig } from '../config/firmConfig';
import { calculateTaxEstimateLocally } from '../features/taxation/taxCalculator';

const API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/+$/, '') ?? '';

interface ApiEnvelope<T> {
  status: string;
  data: T;
  meta?: Record<string, unknown>;
}

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 6000);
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

export async function fetchFirmConfig(): Promise<FirmPublicConfig> {
  try {
    return await requestJson<FirmPublicConfig>('/api/firm-config');
  } catch {
    return DEFAULT_FIRM_CONFIG;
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
  frequency?: string;
  search?: string;
  sort?: 'asc' | 'desc';
  scope?: 'confirmed' | 'provisional' | 'all';
}): Promise<WithSource<ComplianceItem[]>> {
  const scope = params?.scope ?? 'confirmed';
  const qs = new URLSearchParams();
  qs.set('scope', scope);
  if (params?.category && params.category !== 'All') qs.set('category', params.category);
  if (params?.frequency && params.frequency !== 'All') qs.set('frequency', params.frequency);
  if (params?.search?.trim()) qs.set('search', params.search.trim());
  if (params?.sort) qs.set('sort', params.sort);
  const query = qs.toString() ? `?${qs.toString()}` : '';

  try {
    const data = await requestJson<ComplianceItem[]>(`/api/compliance${query}`);
    return { data, source: 'api' };
  } catch {
    let items =
      scope === 'confirmed'
        ? DEMO_PROVISIONAL_COMPLIANCE_ITEMS.filter((i) => i.verificationStatus === 'Verified')
        : [...DEMO_PROVISIONAL_COMPLIANCE_ITEMS];

    if (params?.category && params.category !== 'All') {
      items = items.filter((i) => i.category === params.category);
    }
    if (params?.frequency && params.frequency !== 'All') {
      items = items.filter((i) => i.frequency === params.frequency);
    }
    if (params?.search?.trim()) {
      const q = params.search.trim().toLowerCase();
      items = items.filter(
        (i) =>
          i.title.toLowerCase().includes(q) ||
          i.authority.toLowerCase().includes(q) ||
          i.category.toLowerCase().includes(q) ||
          i.applicableTaxpayerCategory.toLowerCase().includes(q) ||
          i.reportingPeriod.toLowerCase().includes(q)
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
    // Never publish unverified fallback profiles if API fails
    return { data: [], source: 'demo-fallback' };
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
        status: completed ? 'Marked Ready (Preview)' : 'Standard Requirement',
      },
      source: 'demo-fallback',
    };
  }
}

export async function submitConsultationApi(
  payload: ConsultationPayload
): Promise<ConsultationConfirmation> {
  return requestJson<ConsultationConfirmation>('/api/consultations', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function submitContactEnquiryApi(
  payload: ContactEnquiryPayload
): Promise<ContactEnquiryConfirmation> {
  return requestJson<ContactEnquiryConfirmation>('/api/contact', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
