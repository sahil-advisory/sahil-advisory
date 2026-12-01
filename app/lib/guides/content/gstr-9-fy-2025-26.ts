import type { Guide } from '../types'

export const guide: Guide = {
  slug: 'gstr-9-fy-2025-26',
  cluster: 'gst',
  title: 'GSTR-9 for FY 2025-26: Due Date, New Tables, Late Fee and Checklist',
  h1: 'GSTR-9 for FY 2025-26: Due Date, New Tables, Late Fee and Checklist',
  metaTitle: 'GSTR-9 FY 2025-26: Due Date, New Tables, Checklist',
  metaDescription:
    'GSTR-9 for FY 2025-26 is due on 31 December 2026. Who must file, the new tables, the 22 September rate split, late fees and a step-by-step filing checklist.',
  keywords: ['gstr 9 fy 2025-26', 'gstr 9 due date fy 2025-26', 'gstr 9 changes 2025-26', 'gstr 9 new tables', 'gstr 9 checklist', 'gstr 9 late fee'],
  excerpt: 'Who must file, what is new in the form this year, what it costs to be late, and the order to work through it before 31 December.',
  datePublished: '2026-12-01',
  dateModified: '2026-12-01',
  readMinutes: 6,
  sections: [
    { type: 'key-takeaways', items: [
      'GSTR-9 for FY 2025-26 is due on 31 December 2026. No extension had been notified as of 1 December 2026.',
      'It is mandatory above ₹2 crore aggregate turnover. GSTR-9C is also required above ₹5 crore.',
      'The form has new tables this year, and rate-wise figures are split at 22 September 2025.',
      'ITC for FY 2025-26 can no longer be claimed: that window closed on 30 November 2026.',
    ] },
    { type: 'stat-grid', stats: [
      { label: 'Due date', value: '31 Dec 2026', note: 'Late fee runs from 1 January' },
      { label: 'Mandatory above', value: '₹2 crore', note: 'Aggregate turnover' },
      { label: 'GSTR-9C above', value: '₹5 crore', note: 'Self-certified' },
    ] },
    { type: 'heading', text: 'What is new in GSTR-9 for FY 2025-26', id: 'whats-new' },
    { type: 'list', items: [
      'Table 8A, the ITC auto-filled from suppliers, now comes from the Invoice Management System.',
      'Table 8H1 captures ITC on imports of FY 2025-26 taken in the following year.',
      'Tables 6A1 and 6H show ITC that belongs to earlier years and ITC reversed and reclaimed.',
      'Rate-wise outward and HSN tables are split at 22 September 2025, the day GST moved to 5%, 18% and 40%.',
    ] },
    { type: 'callout', tone: 'warning', title: 'Plan the year in two halves', text: 'An item sold at 12% until 21 September 2025 and at 5% from 22 September appears twice in the rate tables. Reconcile April to 21 September and 22 September to March separately, or the totals will not tie to your GSTR-1.' },
    { type: 'heading', text: 'Checklist, in order', id: 'checklist' },
    { type: 'list', ordered: true, items: [
      'File every GSTR-1 and GSTR-3B for the year. The portal opens GSTR-9 only after that.',
      'Agree turnover in your books with GSTR-1, GSTR-1A and amendments, half-year by half-year.',
      'Agree ITC claimed in GSTR-3B with GSTR-2B and Table 8A, and list every difference.',
      'Check ITC reversals for blocked credits and for rules 42 and 43.',
      'Pay any shortfall through DRC-03 with interest before filing.',
      'Download the draft, review it, file with DSC or EVC, and keep the computation on file.',
    ] },
    { type: 'heading', text: 'Late fee', id: 'late-fee' },
    { type: 'table', head: ['Aggregate turnover', 'Per day', 'Maximum'], rows: [
      ['Up to ₹5 crore', '₹50', '0.04% of turnover'],
      ['₹5 crore to ₹20 crore', '₹100', '0.04% of turnover'],
      ['Above ₹20 crore', '₹200', '0.5% of turnover'],
    ], caption: 'Combined CGST and SGST. A GSTR-9 cannot be revised after filing, so check before you submit.' },
    { type: 'paragraph', text: 'Returns can no longer be filed more than three years after their due date, and that applies to GSTR-9 too. A year left unfiled becomes a year you cannot correct.' },
    { type: 'service-card', serviceSlug: 'gst-annual-9', text: 'We reconcile the year in two halves, agree ITC with 2B and IMS, and file before 31 December.' },
  ],
  faqs: [
    { q: 'What is the GSTR-9 due date for FY 2025-26?', a: '31 December 2026. If CBIC extends it, the new date will be in a notification, and we update our due date page the same day.' },
    { q: 'Is GSTR-9 mandatory for turnover below ₹2 crore?', a: 'No. Taxpayers with aggregate turnover up to ₹2 crore are exempt for FY 2025-26, though they may file voluntarily.' },
    { q: 'Can I claim missed ITC in GSTR-9?', a: 'Not for FY 2025-26. The time limit was 30 November 2026, or the GSTR-9 filing date if earlier, and it has passed.' },
    { q: 'Can GSTR-9 be revised?', a: 'No. Once filed it cannot be changed, so any tax found short is paid separately through DRC-03.' },
  ],
  relatedServiceSlug: 'gst-annual-9',
  relatedGuides: ['gst-return-filing-guide', 'gst-registration-guide'],
  relatedCalculators: ['gst'],
}
