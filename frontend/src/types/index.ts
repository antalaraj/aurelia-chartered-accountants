export type DataSourceMode = 'api' | 'demo-fallback';

export interface PracticeArea {
  id: string;
  index: string;
  code: string;
  title: string;
  tagline: string;
  services: string[];
  overview: string;
  scopeOfWork: string[];
  applicableLawsAndStandards: string[];
  typicalDeliverables: string[];
  engagementProcess: string[];
  relatedPracticeIds: string[];
  disclaimer: string;
}

export type ComplianceCategory = 'All' | 'GST' | 'Income Tax' | 'TDS' | 'MCA / ROC';

export type ComplianceFrequency = 'Monthly' | 'Quarterly' | 'Half-Yearly' | 'Annual';

export type VerificationStatus = 'Verified' | 'Provisional (Pending CA Review)';

export interface ComplianceItem {
  id: string;
  title: string;
  authority: string;
  category: Exclude<ComplianceCategory, 'All'>;
  applicableTaxpayerCategory: string;
  financialYear: string;
  assessmentYear: string | null;
  reportingPeriod: string;
  dueDate: string;
  displayDate: string;
  deadlineBasis: string;
  frequency: ComplianceFrequency;
  officialSourceUrl: string | null;
  notificationReference: string;
  verificationStatus: VerificationStatus;
  lastVerifiedDate: string | null;
}

export interface PartnerProfile {
  id: string;
  name: string;
  credentials: string;
  role: string;
  domain: string;
  office: string;
  initials: string;
  experience: string;
  bio: string;
  isSampleProfile: boolean;
}

export type InsightCategory =
  | 'All'
  | 'Taxation'
  | 'GST'
  | 'Audit & Assurance'
  | 'Corporate Law'
  | 'Financial Advisory'
  | 'Regulatory Developments';

export interface InsightArticle {
  id: string;
  title: string;
  summary: string;
  category: Exclude<InsightCategory, 'All'>;
  audience: string;
  applicablePeriod: string;
  statutoryReference: string;
  adviceDistinction: string;
  publishedAt: string;
  author: string;
  readingTime: string;
  source: string;
  isIllustrative: boolean;
  content: string[];
}

export type ResidentialStatus = 'resident' | 'non_resident';
export type AgeCategory = 'below_60' | 'senior_60_80' | 'super_senior_80_plus';

export interface TaxEstimateInput {
  gross_income: number;
  old_regime_deductions: number;
  is_salaried: boolean;
  residential_status: ResidentialStatus;
  age_category: AgeCategory;
  other_taxable_adjustments: number;
}

export interface SlabBreakdownItem {
  label: string;
  rate_percent: number;
  taxable_amount: number;
  tax_amount: number;
}

export interface RegimeResult {
  regime: 'new' | 'old';
  regime_label: string;
  gross_adjusted_income: number;
  standard_deduction: number;
  other_deductions: number;
  taxable_income: number;
  slab_tax: number;
  rebate_87a: number;
  marginal_relief: number;
  tax_after_rebate: number;
  surcharge: number;
  health_education_cess: number;
  total_annual_tax: number;
  monthly_equivalent: number;
  effective_tax_rate_percent: number;
  slabs: SlabBreakdownItem[];
}

export interface TaxEstimateResult {
  financial_year: string;
  assessment_year: string;
  legal_reference: string;
  new_regime: RegimeResult;
  old_regime: RegimeResult;
  recommended_regime: 'new' | 'old' | 'equal';
  lower_liability_label: string;
  tax_difference: number;
  disclaimer: string;
}

export interface WorkspaceTracker {
  id: string;
  label: string;
  period: string;
  progress: number;
  completedTasks: number;
  totalTasks: number;
}

export interface WorkspaceOverview {
  clientName: string;
  clientCode: string;
  financialYear: string;
  engagementPartner: string;
  engagementStatus: string;
  notice: string;
  trackers: WorkspaceTracker[];
  completedChecklistCount: number;
  totalChecklistCount: number;
  pendingChecklistCount: number;
  persistenceMode: string;
}

export interface WorkspaceTask {
  id: string;
  title: string;
  category: string;
  trackerKey: 'itr' | 'gst' | 'audit';
  completed: boolean;
  status: string;
  owner: string;
  dueDate: string;
  documentMeta: {
    fileName: string;
    format: string;
    size: string;
    lastUpdated: string;
  };
  notes: string;
}

export interface ConsultationPayload {
  full_name: string;
  organization?: string;
  email: string;
  consultation_type:
    | 'Audit & Assurance Briefing'
    | 'Direct Tax & FY 2026–27 Planning'
    | 'GST Advisory & Reconciliation'
    | 'Transaction & Valuation Scoping'
    | 'Corporate & FEMA Compliance';
  preferred_date: string;
  preferred_time: '10:30 IST' | '12:00 IST' | '15:00 IST' | '17:00 IST';
  office_preference: 'Mumbai' | 'Ahmedabad' | 'Bengaluru' | 'Virtual Briefing';
  notes?: string;
  website?: string;
}

export interface ConsultationConfirmation {
  reference_id: string;
  submitted_at: string;
  consultation_type: string;
  preferred_date: string;
  preferred_time: string;
  office_preference: string;
  status: 'delivered' | 'stored';
  delivery_channel: string;
  message: string;
  disclaimer: string;
}

export interface ContactEnquiryPayload {
  name: string;
  organisation?: string;
  email: string;
  contact_number: string;
  service_of_interest:
    | 'Audit & Assurance'
    | 'Direct & Indirect Tax'
    | 'Transaction & Valuation'
    | 'Corporate & FEMA'
    | 'General Practice Enquiry';
  message: string;
  website?: string;
}

export interface ContactEnquiryConfirmation {
  reference_id: string;
  submitted_at: string;
  service_of_interest: string;
  status: 'delivered' | 'stored';
  delivery_channel: string;
  message: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  tone: 'neutral' | 'success' | 'warning' | 'error';
}
