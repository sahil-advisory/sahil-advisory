import type { ServiceCategoryId } from './services'

// The one question the callback form asks, per service category. Shared by
// category and plan pages so a GST visitor is not asked for an income source.
export const CALLBACK_OPTIONS: Record<ServiceCategoryId, { label: string; values: string[] }> = {
  itr: { label: 'Income source', values: ['Salary / pension', 'Capital gains', 'F&O / intraday', 'Freelance / business', 'NRI', 'Not sure'] },
  gst: { label: 'Turnover', values: ['Not registered yet', 'Up to ₹1.5 Cr', '₹1.5 to 5 Cr', 'Above ₹5 Cr'] },
  tds: { label: 'Return type', values: ['Monthly deposit', 'Quarterly 24Q / 26Q', 'Correction', 'Property 26QB'] },
  registrations: { label: 'Registration', values: ['Pvt Ltd / LLP / OPC', 'MSME / IEC / DSC', 'GST / TAN / PAN', 'Bank loan report', 'Trademark', 'Drug licence', 'Not sure'] },
  notices: { label: 'Notice type', values: ['Income tax 143(1) / 139(9)', 'Scrutiny / reassessment', 'GST notice', 'TDS default', 'Not sure'] },
  audit: { label: 'Audit type', values: ['Tax audit 44AB', 'Statutory audit', 'Cost audit', 'Internal audit', 'Stock audit', 'Not sure'] },
  accounting: { label: 'You need', values: ['Monthly bookkeeping', 'Cleanup of old books', 'Payroll', 'MIS / virtual CFO', 'Business outside India', 'Not sure'] },
  roc: { label: 'Entity', values: ['Private Limited', 'OPC', 'LLP', 'Missed earlier filings', 'Not sure'] },
  loans: { label: 'Facility', values: ['Cash credit / overdraft', 'Term loan', 'Bank guarantee / LC', 'Mudra / CGTMSE', 'Renewal or takeover', 'Not sure'] },
}
