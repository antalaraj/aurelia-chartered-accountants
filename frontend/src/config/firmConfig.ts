export interface FirmOfficeConfig {
  id: string;
  city: string;
  state: string;
  deskFocus: string;
  verifiedAddress: string | null;
  verifiedTelephone: string | null;
  verifiedEmail: string | null;
}

export interface PracticeVerticalLead {
  id: string;
  vertical: string;
  office: string;
  responsibilities: string;
  governanceNote: string;
}

export interface FirmPublicConfig {
  firmName: string;
  designation: string;
  establishedYear: number | null;
  establishedYearConfirmed: boolean;
  officesConfirmed: boolean;
  offices: FirmOfficeConfig[];
  leadershipPublished: boolean;
  leadershipGovernanceNote: string;
  practiceVerticalLeads: PracticeVerticalLead[];
  enquiryDeliveryConfigured: boolean;
}

export const DEFAULT_FIRM_CONFIG: FirmPublicConfig = {
  firmName: 'Aurelia & Co.',
  designation: 'Chartered Accountants',
  establishedYear: null,
  establishedYearConfirmed: false,
  officesConfirmed: false,
  offices: [
    {
      id: 'mumbai',
      city: 'Mumbai',
      state: 'Maharashtra',
      deskFocus: 'Audit, Assurance & Governance',
      verifiedAddress: null,
      verifiedTelephone: null,
      verifiedEmail: null,
    },
    {
      id: 'ahmedabad',
      city: 'Ahmedabad',
      state: 'Gujarat',
      deskFocus: 'Direct Tax, GST & Corporate Filings',
      verifiedAddress: null,
      verifiedTelephone: null,
      verifiedEmail: null,
    },
    {
      id: 'bengaluru',
      city: 'Bengaluru',
      state: 'Karnataka',
      deskFocus: 'Transaction Diligence, Valuation & FEMA',
      verifiedAddress: null,
      verifiedTelephone: null,
      verifiedEmail: null,
    },
  ],
  leadershipPublished: false,
  leadershipGovernanceNote:
    'Partner names, ICAI membership details, and photographs will be published only after formal authorisation by the firm. Professional assignments are supervised by qualified engagement partners in accordance with ICAI standards.',
  practiceVerticalLeads: [
    {
      id: 'lead-assurance',
      vertical: 'Audit & Assurance Practice',
      office: 'Partner Supervision',
      responsibilities:
        'Statutory Audit, Internal Financial Controls (IFCoFR), Internal Audit, Tax Audit, and Accounting Standard Review',
      governanceNote:
        'Audit reports and assurance engagements are signed strictly by qualified Chartered Accountants under ICAI Standards on Auditing.',
    },
    {
      id: 'lead-tax-fema',
      vertical: 'Direct Tax, GST & Corporate Compliance',
      office: 'Partner Supervision',
      responsibilities:
        'Corporate and Individual Income-tax Filings, Cross-Border Withholding Tax (15CA/15CB), GST Reconciliations, and MCA / RBI FEMA Filings',
      governanceNote:
        'Tax filings, notice replies, and statutory representations are handled only under a signed engagement mandate.',
    },
    {
      id: 'lead-valuation',
      vertical: 'Financial Diligence & Advisory Practice',
      office: 'Partner Supervision',
      responsibilities:
        'Buy-Side and Sell-Side Financial Due Diligence, Management Reporting Systems, and Valuation Analysis',
      governanceNote:
        'Where statutory valuations are mandated under the Companies Act, 2013 or FEMA, reports are issued strictly through an eligible Registered Valuer or prescribed intermediary.',
    },
  ],
  enquiryDeliveryConfigured: false,
};
