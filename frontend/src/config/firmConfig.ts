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
    'Individual partner names, ICAI fellowship/membership particulars, and authorised portraits are withheld from public display until formally confirmed by the firm.',
  practiceVerticalLeads: [
    {
      id: 'lead-assurance',
      vertical: 'Audit & Assurance Practice',
      office: 'Mumbai',
      responsibilities:
        'Statutory Audit, Internal Financial Controls (IFCoFR), Internal Audit & Ind AS Advisory',
      governanceNote:
        'Engagements are supervised by qualified Chartered Accountants under applicable ICAI Standards on Auditing.',
    },
    {
      id: 'lead-valuation',
      vertical: 'Transaction & Valuation Practice',
      office: 'Bengaluru',
      responsibilities:
        'Financial Due Diligence, Valuation Standards Advisory & Virtual CFO Support',
      governanceNote:
        'Valuation assignments requiring statutory registration are executed strictly by eligible Registered Valuers.',
    },
    {
      id: 'lead-tax-fema',
      vertical: 'Direct Tax, GST & FEMA Practice',
      office: 'Ahmedabad',
      responsibilities:
        'Corporate Taxation, International Tax & DTAA, GST Representation, MCA & RBI FEMA Reporting',
      governanceNote:
        'Tax and regulatory representations are undertaken strictly against formal engagement mandates.',
    },
  ],
  enquiryDeliveryConfigured: false,
};
