import type { Guide } from '../types'

// Bands per s.140B(3) run from the end of the assessment year. Checked
// against Finance Act 2022, 2025 and 2026 text and Form ITR-U
// (Notification 52/2026) on 1 December 2026.
export const guide: Guide = {
  slug: 'itr-u-last-date-by-year',
  cluster: 'itr-filing',
  title: 'ITR-U Last Date and Additional Tax for Each Year Still Open',
  h1: 'ITR-U Last Date and Additional Tax for Each Year Still Open (AY 2022-23 to 2026-27)',
  metaTitle: 'ITR-U Last Date for Each Year and Additional Tax',
  metaDescription:
    'ITR-U for AY 2022-23 closes on 31 March 2027 at 70% additional tax. Last dates and rates for every open year, and how to file the updated return.',
  keywords: ['itr u last date', 'updated return last date', 'itr u for ay 2022-23', 'itr u additional tax', 'how to file itr u', 'updated return 139(8a)', 'itr u ay 2026-27'],
  excerpt: 'Which years you can still correct with an updated return, the extra tax for each, the dates the rate goes up, and the steps to file.',
  datePublished: '2026-12-01',
  dateModified: '2026-12-01',
  readMinutes: 6,
  sections: [
    { type: 'key-takeaways', items: [
      'An updated return (ITR-U) can be filed up to 48 months after the end of an assessment year, by paying additional tax of 25% to 70% of the tax and interest.',
      'AY 2022-23 closes for good on 31 March 2027. After that, income missed for that year can only come out in a notice.',
      'The rate for every open year goes up on 1 April 2027, so filing by 31 March saves money.',
      'AY 2026-27 cannot be updated yet. Use a belated return by 31 December 2026, or revise by 31 March 2027.',
    ] },
    { type: 'heading', text: 'Last date and additional tax for each year', id: 'by-year' },
    { type: 'table', head: ['Assessment year (income year)', 'Filed by 31 March 2027', 'Filed from 1 April 2027', 'Last date'], rows: [
      ['AY 2022-23 (FY 2021-22)', '70%', 'Closed', '31 March 2027'],
      ['AY 2023-24 (FY 2022-23)', '60%', '70%', '31 March 2028'],
      ['AY 2024-25 (FY 2023-24)', '50%', '60%', '31 March 2029'],
      ['AY 2025-26 (FY 2024-25)', '25%', '50%', '31 March 2030'],
      ['AY 2026-27 (FY 2025-26)', 'Not yet available', '25%', '31 March 2031'],
    ], caption: 'Additional tax as a percentage of tax plus interest. Add 10% if the ITR-U is filed in response to a reassessment notice under section 148.' },
    { type: 'paragraph', text: 'The percentage depends on how long after the end of the assessment year you file: 25% within 12 months, 50% within 24, 60% within 36 and 70% within 48. AY 2026-27 ends on 31 March 2027, and until then it can still be fixed with a belated or revised return, which cost far less.' },
    { type: 'heading', text: 'Worked example', id: 'example' },
    { type: 'example', title: 'Salaried, ₹1,00,000 of FD interest left out of the AY 2022-23 return, ITR-U filed in December 2026', lines: [
      { label: 'Tax on ₹1,00,000 at 30% plus 4% cess', value: '₹31,200' },
      { label: 'Interest under 234B, 1% a month from April 2022, about 57 months', value: '₹17,784' },
      { label: 'Tax plus interest', value: '₹48,984' },
      { label: 'Additional tax at 70%', value: '₹34,289' },
      { label: 'Total to pay before filing', value: '₹83,273', strong: true },
    ] },
    { type: 'paragraph', text: 'The same omission for AY 2025-26, filed by 31 March 2027, costs 25% instead of 70%. Interest figures are indicative; the utility computes them to the month.' },
    { type: 'heading', text: 'When you cannot file ITR-U', id: 'when-not' },
    { type: 'list', items: [
      'If it would reduce your tax or create or increase a refund.',
      'If it shows a loss, except to reduce a loss from a return of loss filed by the due date.',
      'If an updated return for that year has already been filed. Only one is allowed.',
      'If a search, requisition or survey has started against you, for that year and the two before it.',
      'If an assessment, reassessment or revision for that year is pending or done, unless the ITR-U is your reply to a section 148 notice.',
      'If prosecution has started for that year.',
    ] },
    { type: 'heading', text: 'How to file it', id: 'how-to-file' },
    { type: 'list', ordered: true, items: [
      'Rebuild the year\'s income from your AIS and Form 26AS for that year, and compare it with what you filed.',
      'Compute tax, interest and the additional tax. Add the late filing fee if you never filed for that year.',
      'Pay the full amount by challan before filing, as self-assessment tax for that assessment year.',
      'On the e-filing portal, choose the year and section 139(8A), fill Form ITR-U with the relevant ITR, and quote the challan.',
      'E-verify the return, normally within 30 days.',
    ] },
    { type: 'callout', tone: 'info', title: 'Why it is worth it', text: 'Income declared and taxed through ITR-U does not attract the under-reporting penalty, and it closes the gap before the department finds it. Once a notice arrives, most of the options disappear.' },
    { type: 'service-card', serviceSlug: 'itr-updated', text: 'We check whether ITR-U is allowed for your year, compute the tax, interest and additional tax, and file it.' },
  ],
  faqs: [
    { q: 'What is the last date to file ITR-U for AY 2022-23?', a: '31 March 2027, with 70% additional tax. After that the year cannot be updated.' },
    { q: 'Can I file ITR-U for AY 2026-27 now?', a: 'Not yet. The updated return becomes available for AY 2026-27 from 1 April 2027. Until then, file a belated return by 31 December 2026 or revise a filed return by 31 March 2027.' },
    { q: 'Can ITR-U be filed to claim a refund?', a: 'No. An updated return cannot create or increase a refund, or reduce the tax payable.' },
    { q: 'What is the extra 10% on ITR-U?', a: 'From 1 March 2026, an ITR-U filed in response to a reassessment notice under section 148 carries a further 10%, making the rates 35%, 60%, 70% or 80%. Filing it is then your reply to that notice.' },
    { q: 'Is there a penalty after filing ITR-U?', a: 'Income on which the tax and additional tax are paid through ITR-U is not treated as under-reported for penalty.' },
  ],
  relatedServiceSlug: 'itr-updated',
  relatedGuides: ['belated-revised-updated-return', 'income-tax-notices-explained', 'itr-filing-guide-ay-2026-27'],
  relatedCalculators: ['income-tax'],
}
