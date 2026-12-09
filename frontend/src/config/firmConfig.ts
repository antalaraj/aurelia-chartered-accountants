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
  establishedYear: number;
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
  establishedYear: 2004,
  establishedYearConfirmed: false,
  officesConfirmed: false,
  offices: [
    {
      id: 'mumbai',
      city: 'Mumbai',
      state: 'Maharashtra',
      deskFocus: 'Audit, Assurance & Governance Desk',
      verifiedAddress: null,
      verifiedTelephone: null,
      verifiedEmail: null,
    },
    {
      id: 'ahmedabad',
      city: 'Ahmedabad',
      state: 'Gujarat',
      deskFocus: 'Direct Tax, GST & Corporate Advisory Desk',
      verifiedAddress: null,
      verifiedTelephone: null,
      verifiedEmail: null,
    },
    {
      id: 'bengaluru',
      city: 'Bengaluru',
      state: 'Karnataka',
      deskFocus: 'Transaction, Valuation & FEMA Advisory Desk',
      verifiedAddress: null,
      verifiedTelephone: null,
      verifiedEmail: null,
    },
  ],
  leadershipPublished: false,
  leadershipGovernanceNote:
    'Partner profiles, ICAI membership particulars, and photographs will be published once formally authorised by the firm. Active assignments are supervised directly by the firm’s engagement partners.',
  practiceVerticalLeads: [
    {
      id: 'lead-assurance',
      vertical: 'Audit & Assurance Practice',
      office: 'India Practice Desk',
      responsibilities:
        'Statutory Audit, Internal Financial Controls (IFCoFR), Internal Audit, Tax Audit & Ind AS Advisory',
      governanceNote:
        'Assurance engagements are conducted under the supervision of qualified Chartered Accountants in accordance with ICAI Standards on Auditing.',
    },
    {
      id: 'lead-tax-fema',
      vertical: 'Direct Tax, GST & Corporate Compliance',
      office: 'India Practice Desk',
      responsibilities:
        'Corporate & Direct Taxation, Cross-Border Withholding Tax & DTAA, GST Compliance & Assessment Support, MCA & RBI FEMA Reporting',
      governanceNote:
        'Tax representations and regulatory filings are undertaken strictly under formal engagement mandates.',
    },
    {
      id: 'lead-valuation',
      vertical: 'Financial Diligence & Advisory Practice',
      office: 'India Practice Desk',
      responsibilities:
        'Buy-Side & Sell-Side Financial Due Diligence, Management MIS & Cashflow Oversight, and Valuation Advisory',
      governanceNote:
        'Statutory valuations under the Companies Act, 2013 or FEMA are undertaken strictly by eligible Registered Valuers or prescribed intermediaries.',
    },
  ],
  enquiryDeliveryConfigured: false,
};
