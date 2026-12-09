# Final Content Review — Aurelia & Co. Chartered Accountants

## 1. Content Upgrade Summary

Every section across the frontend components, backend APIs, JSON datasets, and HTML metadata was audited and upgraded for authentic Indian CA practice communication, strict factual honesty, and consistent editorial restraint:
- **Removed AI-Style Marketing & Sample Data:** Eliminated buzzword triads, vague `"India Practice Desk"` labels, internal `"Verify CBIC / CBDT / MCA"` research notes from public APIs, `"Needs Verification"` statuses, and sample partner identities (`partners.json` cleared to `[]`).
- **Upgraded Six-Stage Engagement Approach (`ApproachSection.tsx`):** Replaced abstract four-step agency copy with six clear operational steps (`Initial Discussion & Scope Clarification`, `Information & Documentation Requirements`, `Engagement Acceptance & Terms`, `Review, Verification & Execution`, `Communication of Findings & Deliverables`, `Follow-Up & Ongoing Compliance`) distinguishing general enquiries from formal engagement acceptance.
- **Compliance Calendar Separation (`compliance.json`, `compliance_service.py`, `ComplianceCalendarSection.tsx`):** Upgraded schema (`title`, `authority`, `applicableTaxpayerCategory`, `financialYear`, `assessmentYear`, `reportingPeriod`, `dueDate`, `deadlineBasis`, `frequency`, `officialSourceUrl`, `notificationReference`, `verificationStatus`, `lastVerifiedDate`). Confirmed public calendar defaults to **0 confirmed entries**; unverified recurring entries appear only under the explicitly labelled **Provisional Schedule (Pending CA Review)** tab.
- **Cautious Tax Estimator Framing (`tax_service.py`, `taxCalculator.ts`, `TaxEstimatorSection.tsx`):** Replaced assertive `"yields lower estimated liability"` wording with conditional `"Based on the information entered, the estimated liability is lower under..."` and added an explicit `"Calculation assumptions and exclusions"` panel covering FY/AY, Income-tax Act, 2025 / Finance Act, 2026 assumptions, rounding, and excluded income categories.
- **Refined Reference Notes (`insights.json`, `InsightsSection.tsx`, `InsightModal.tsx`):** Trimmed to 4 focused, issue-led general notes (`GST Reconciliation`, `Statutory Audit Readiness`, `TDS Compliance`, `Working Capital Due Diligence`) with `audience`, `applicablePeriod`, `statutoryReference`, `adviceDistinction`, and `Pending CA review` attribution.

---

## 2. Records & Articles Excluded Pending Verification

- **Compliance Records Excluded from All Views:**
  - `comp-2026-11-mgt7` (Form MGT-7 / MGT-7A — annual return due 60 days post-AGM; omitted because fixed date `Nov 29` assumed an illustrative `Sep 30` AGM).
  - `comp-2026-12-gstr9` (GSTR-9 / GSTR-9C — excluded from recurring calendar pending verification of annual optionality threshold and prevailing CBIC extension notifications).
- **Compliance Records Excluded from Confirmed Calendar (Shown Only in Provisional Tab):**
  - All 8 recurring entries (`comp-2026-12-gstr1`, `comp-2026-12-advtax`, `comp-2026-12-gstr3b`, `comp-2026-12-belated-itr`, `comp-2027-01-tds-deposit`, `comp-2027-01-tds-q3`, `comp-2027-04-msme`, `comp-2027-06-dpt3`) remain excluded from the default Confirmed Calendar until a qualified CA confirms dates, notification references, and official source URLs.
- **Technical Notes Excluded Pending CA Sign-Off:**
  - `insight-ita-2025-transition` (Direct tax section renumbering commentary under Income-tax Act, 2025 — pending CA verification).
  - `insight-fema-firms-governance` (Inbound share allotment FIRMS FC-GPR sequencing note — pending current RBI Master Direction review).
  - `insight-regulatory-checklist-q3` (Pre-closing MSME/audit-trail checklist — pending circular verification).

---

## 3. Items Requiring Partner or Qualified CA Confirmation

1. **Firm Registration & Constitution Details ([firm_config.json](file:///d:/Aurelia%20%26%20Co.%20Chartered%20Accountants/backend/app/data/firm_config.json)):** Firm Registration Number (FRN), verified establishment year (`establishedYearConfirmed`), verified office addresses/telephones/emails (`officesConfirmed`), and authorised partner names/ICAI memberships (`partners.json` + `leadershipPublished`).
2. **Authorised Practice Scope:** Final sign-off on all described services, particularly confirming Registered Valuer eligibility prior to offering statutory Companies Act or FEMA valuations.
3. **Compliance Calendar Verification:** Sign-off against current CBDT, CBIC, and MCA notifications before setting `verificationStatus: "Verified"`, `lastVerifiedDate`, and `officialSourceUrl` on any record.
4. **FY 2026–27 Tax Estimator Rules:** Qualified CA legal review of slab, Section 156 / 202 transition assumptions, surcharge relief, and boundary rules in `tax_service.py` / `taxCalculator.ts`.
5. **Technical Notes Publication Sign-Off:** Partner approval for attribution (e.g., `"Aurelia & Co. — Technical Note"`) and technical accuracy review dates in `insights.json`.
6. **Verified Online Contact Delivery:** Configuration of `RESEND_API_KEY` + `CONTACT_RECIPIENT_EMAIL` or `CRM_WEBHOOK_URL` environment variables on Vercel before public enquiries are enabled.
