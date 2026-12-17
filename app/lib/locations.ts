// Local landing pages. Each must carry facts that differ by city (GST state,
// payroll levies, how we meet clients), never the same copy with a new name.
// Only list an office in SITE.address; Mohali and the industrial belts have none.
// Industrial pages must lead with what is different there (state GST, sector
// rules such as pharma cost audit, job work), not a renamed city page.
export type LocationGroup = 'tricity' | 'industrial'
export interface Location {
  slug: string
  city: string
  region: string
  group: LocationGroup
  /** Visible H1. Defaults to "Tax consultant in <city>". */
  h1?: string
  /** Neighbouring pages to cross-link, by slug. */
  nearby: string[]
  callbackValues?: string[]
  metaTitle: string
  metaDescription: string
  intro: string
  meeting: string
  facts: { label: string; value: string }[]
  notes: { heading: string; text: string }[]
  serviceSlugs: string[]
  faqs: { q: string; a: string }[]
  dateModified: string
}

export const LOCATIONS: Location[] = [
  {
    slug: 'chandigarh', city: 'Chandigarh', region: 'Chandigarh', group: 'tricity', nearby: ['mohali', 'panchkula', 'zirakpur'],
    metaTitle: 'Tax Consultant in Chandigarh | ITR, GST, Accounting',
    metaDescription: 'Tax consultant in Chandigarh, Sector 63. ITR from ₹499, GST returns from ₹999 a month, bookkeeping and CMA reports for bank loans by a Cost Accountant.',
    intro: 'Sahil Advisory is a Cost Accountant-led practice in Sector 63, Chandigarh. We file income tax and GST returns, keep books and prepare bank loan reports at published prices.',
    meeting: 'Meet us at the Sector 63 office by appointment, Monday to Saturday, 10 AM to 7 PM, or work with us entirely on WhatsApp and the dashboard.',
    facts: [
      { label: 'GST state code', value: '04' },
      { label: 'Tax on local sales', value: 'CGST and UTGST' },
      { label: 'Professional tax', value: 'Not levied' },
      { label: 'QRMP GSTR-3B', value: '24th after the quarter' },
    ],
    notes: [
      { heading: 'Selling to Mohali or Panchkula is inter-state', text: 'Chandigarh is a union territory, Mohali is in Punjab and Panchkula is in Haryana. A Chandigarh business selling goods across the road to either generally charges IGST, not CGST and UTGST. Using the wrong tax is one of the most common errors in Tricity GST returns.' },
      { heading: 'HRA for Chandigarh employees', text: 'Chandigarh is a 40% city for HRA, in both FY 2025-26 and tax year 2026-27. The exemption is available only in the old regime.' },
    ],
    serviceSlugs: ['itr-salaried', 'itr-capital-gains', 'gst-monthly', 'bookkeeping-monthly', 'roc-company-annual', 'drug-licence', 'trademark-registration', 'cma-project-report', 'gst-notice-reply'],
    faqs: [
      { q: 'Where is your Chandigarh office?', a: 'In the Chandigarh Housing Board Flats, Phase 9, Sector 63, Chandigarh 160047. Please book before visiting.' },
      { q: 'How much does ITR filing cost in Chandigarh?', a: 'A salaried return starts at ₹499 plus GST. Returns with capital gains, business or F&O income cost more and are listed on the pricing page.' },
      { q: 'Is UTGST charged in Chandigarh?', a: 'Yes. On sales within Chandigarh the GST is split between CGST and UTGST. Sales to Punjab or Haryana carry IGST.' },
    ],
    dateModified: '2026-12-17',
  },
  {
    slug: 'panchkula', city: 'Panchkula', region: 'Haryana', group: 'tricity', nearby: ['chandigarh', 'pinjore-kalka', 'barwala', 'parwanoo'],
    metaTitle: 'Tax Consultant in Panchkula | ITR, GST, TDS, Loans',
    metaDescription: 'Tax consultant in Panchkula, Sector 12. ITR and GST filing at fixed prices, TDS, payroll, and CMA reports for business loans, by a Cost Accountant-led team.',
    intro: 'From Sector 12, Panchkula, we handle income tax, GST, TDS, payroll and bank loan reports for salaried families, traders and small manufacturers.',
    meeting: 'Meetings in Sector 12 are by appointment. Documents and approvals can all be handled online.',
    facts: [
      { label: 'GST state code', value: '06 (Haryana)' },
      { label: 'Tax on local sales', value: 'CGST and Haryana SGST' },
      { label: 'Professional tax', value: 'Not levied' },
      { label: 'QRMP GSTR-3B', value: '24th after the quarter' },
    ],
    notes: [
      { heading: 'A second branch can mean a second GSTIN', text: 'GST registration is state by state. A Panchkula business that opens a shop or godown in Chandigarh or Mohali needs a registration there, and stock moved between the two is a taxable supply between distinct persons.' },
      { heading: 'Loans for units in the Panchkula and Barwala belt', text: 'Banks size a cash credit limit on turnover, stock and debtors. We prepare the CMA data from your Haryana GST returns and books, so the sales in the proposal agree with what the bank sees on the portal.' },
    ],
    serviceSlugs: ['gst-registration', 'gst-monthly', 'itr-business', 'payroll-processing', 'drug-licence', 'working-capital-loan', 'cma-project-report', 'roc-llp-annual', 'trademark-registration'],
    faqs: [
      { q: 'Do you have an office in Panchkula?', a: 'Yes, in Sector 12, by appointment. The main office is in Sector 63, Chandigarh.' },
      { q: 'Is GST the same in Panchkula and Chandigarh?', a: 'The rates are the same. Panchkula sales within Haryana carry CGST and SGST, while sales to Chandigarh or Mohali are inter-state and carry IGST.' },
      { q: 'Do Panchkula employers deduct professional tax?', a: 'No. Haryana does not levy professional tax. PF and ESI apply as usual once an employer is covered.' },
    ],
    dateModified: '2026-12-17',
  },
  {
    slug: 'mohali', city: 'Mohali', region: 'Punjab', group: 'tricity', h1: 'Tax consultant for Mohali', nearby: ['chandigarh', 'kharar', 'zirakpur', 'derabassi'],
    metaTitle: 'Tax Consultant for Mohali | ITR, GST, Startups, NRI',
    metaDescription: 'Tax consultant for Mohali businesses, startups, IT staff and NRIs. ITR, GST, payroll and company registration at fixed prices, from nearby Sector 63 Chandigarh.',
    intro: 'We serve Mohali (SAS Nagar) from our office in Sector 63, Chandigarh: startups, IT professionals, exporters of services and NRI families.',
    meeting: 'We do not have an office in Mohali. The Sector 63 office in Chandigarh takes appointments, and everything can be handled online.',
    facts: [
      { label: 'GST state code', value: '03 (Punjab)' },
      { label: 'Tax on local sales', value: 'CGST and Punjab SGST' },
      { label: 'Payroll levy', value: 'Punjab State Development Tax' },
      { label: 'QRMP GSTR-3B', value: '24th after the quarter' },
    ],
    notes: [
      { heading: 'IT exporters and freelancers', text: 'Services to overseas clients can be zero-rated when the export conditions are met. Supplying without paying IGST needs a Letter of Undertaking for the year. Remote employees with foreign company shares must also report them in their income tax return.' },
      { heading: 'Punjab State Development Tax', text: 'Punjab has a State Development Tax law of its own, unlike Chandigarh and Haryana. An employer with staff in Mohali should confirm its registration and current deduction on the state portal.' },
    ],
    serviceSlugs: ['itr-salaried-plus', 'itr-freelancer', 'itr-nri', 'gst-registration', 'pvt-ltd-incorporation', 'roc-company-annual', 'trademark-registration', 'drug-licence', 'global-accounting'],
    faqs: [
      { q: 'Do you have an office in Mohali?', a: 'No. We serve Mohali clients from Sector 63, Chandigarh, and online.' },
      { q: 'My client is in Chandigarh and I am in Mohali. Which GST applies?', a: 'Usually IGST, because Punjab and Chandigarh are different for GST even though they adjoin. Place of supply rules decide some services, such as those tied to a property or event.' },
      { q: 'Can you file returns for NRIs with property in Mohali?', a: 'Yes. We handle rent and sale of Indian property, TDS credits and treaty relief, fully online.' },
    ],
    dateModified: '2026-12-17',
  },
  {
    slug: 'baddi', city: 'Baddi', region: 'Himachal Pradesh', group: 'industrial',
    h1: 'CA and Cost Accountant for Baddi industries',
    nearby: ['nalagarh', 'parwanoo', 'kala-amb'],
    callbackValues: ['Cost audit', 'GST and job work', 'Statutory or tax audit', 'Bank loan / CMA report', 'Accounting and payroll', 'Company compliance'],
    metaTitle: 'CA and CMA in Baddi | GST, Cost Audit, Bank Loans',
    metaDescription: 'GST, job work returns, cost audit, statutory audit and CMA reports for bank loans for pharma and manufacturing units in Baddi, Barotiwala and Nalagarh.',
    intro: 'We work with pharma and manufacturing units in the Baddi, Barotiwala and Nalagarh belt: GST and job work returns, cost records and cost audit, statutory and tax audit coordination, and CMA data for bank limits.',
    meeting: 'We do not have an office in Baddi. Clients meet us in Sector 12, Panchkula or Sector 63, Chandigarh, and day-to-day work runs on WhatsApp and the dashboard. Audit and stock verification visits to the unit are planned as part of those engagements.',
    facts: [
      { label: 'GST state code', value: '02 (Himachal Pradesh)' },
      { label: 'Tax on local sales', value: 'CGST and Himachal SGST' },
      { label: 'Sales to Punjab, Haryana, Chandigarh', value: 'IGST' },
      { label: 'Professional tax', value: 'Not levied (repealed 2005)' },
    ],
    notes: [
      { heading: 'Cost audit for pharma companies is a Cost Accountant\'s signature', text: 'Drugs and pharmaceuticals are a regulated sector under the Companies (Cost Records and Audit) Rules. A company in the sector keeps cost records once overall turnover reaches ₹35 crore, and needs a cost audit once overall turnover reaches ₹50 crore and the turnover of the product reaches ₹25 crore. Micro and small companies are exempt. The cost audit report (CRA-3) can only be signed by a Cost Accountant, which is what our founder is.' },
      { heading: 'Loan licence and third-party manufacturing', text: 'When a brand owner sends materials to a Baddi plant under a loan licence, the arrangement is job work for GST. Inputs go out on a challan and must come back within one year (three years for capital goods and moulds), and the principal reports the movements in ITC-04: half-yearly if turnover last year was above ₹5 crore, otherwise once a year. Where the plant buys the materials itself and sells finished goods to the marketer, it is an ordinary sale with tax on the invoice.' },
      { heading: 'Depots in other states', text: 'Stock sent from Baddi to your own depot in Punjab, Haryana or Chandigarh is a taxable supply between distinct persons, invoiced with IGST at a value the rules accept. Each depot needs its own GSTIN, and inter-state movements above ₹50,000 need an e-way bill. E-invoicing applies once turnover has crossed ₹5 crore in any year since 2017-18.' },
    ],
    serviceSlugs: ['cost-audit-148', 'gst-monthly', 'gst-9c', 'statutory-audit', 'tax-audit-44ab', 'cma-project-report', 'working-capital-loan', 'payroll-processing', 'roc-company-annual'],
    faqs: [
      { q: 'Is cost audit compulsory for pharma companies in Baddi?', a: 'Only above the limits. Drugs and pharmaceuticals are a regulated sector, so a company needs a cost audit once its overall turnover reaches ₹50 crore and the product turnover reaches ₹25 crore, and must keep cost records from ₹35 crore. Micro and small companies are exempt. We check applicability free of charge.' },
      { q: 'Can a Chartered Accountant sign our cost audit?', a: 'No. Section 148 cost audit is signed by a Cost Accountant in practice. Your statutory audit and tax audit are signed by a Chartered Accountant. We handle the cost audit ourselves and coordinate the other two.' },
      { q: 'Do Himachal employers deduct professional tax?', a: 'No. Himachal Pradesh repealed its professional tax law with effect from 1 November 2005. PF and ESI still apply once an establishment is covered.' },
      { q: 'We supply from Baddi to a buyer in Chandigarh. Which GST do we charge?', a: 'IGST. Himachal Pradesh and Chandigarh are different states for GST, so the supply is inter-state even over a short distance. Charging CGST and SGST by mistake means paying again as IGST and claiming a refund of the wrong tax.' },
    ],
    dateModified: '2026-12-17',
  },
  {
    slug: 'nalagarh', city: 'Nalagarh', region: 'Himachal Pradesh', group: 'industrial',
    h1: 'CA and Cost Accountant for Nalagarh units',
    nearby: ['baddi', 'parwanoo', 'kala-amb'],
    callbackValues: ['New unit setup', 'Term loan / project report', 'GST registration', 'Company registration', 'Accounting and payroll', 'Audit'],
    metaTitle: 'CA and CMA in Nalagarh | New Unit Setup, GST, Loans',
    metaDescription: 'Setting up a unit in Nalagarh? Company and GST registration, Udyam, project reports for term loans, then GST, payroll and audit once production starts.',
    intro: 'Nalagarh, next to Baddi in Solan district, is where many new plants in the belt are being set up. We take a unit from incorporation and registrations through the project report for the bank to monthly GST, payroll and audit.',
    meeting: 'We do not have an office in Nalagarh. Clients meet us in Sector 12, Panchkula or Sector 63, Chandigarh, and documents and approvals are handled online. Audit visits to the unit are planned with the engagement.',
    facts: [
      { label: 'GST state code', value: '02 (Himachal Pradesh)' },
      { label: 'Tax on local sales', value: 'CGST and Himachal SGST' },
      { label: 'Supplies to Punjab', value: 'IGST' },
      { label: 'Professional tax', value: 'Not levied' },
    ],
    notes: [
      { heading: 'Order of registrations for a new plant', text: 'Incorporate the company or LLP first, then GST registration with the factory as the principal place of business, then Udyam. The Udyam certificate decides your MSME status for collateral-free loans under CGTMSE and for the 45-day payment protection when you sell to larger buyers. Licences from the drug, pollution and factory departments follow the plant layout and are applied for by the unit.' },
      { heading: 'Project report for the term loan', text: 'Banks fund plant and machinery with a term loan and stock with a cash credit limit. The project report sets out the cost of the project, how it is funded, five years of projected profit and cash flow, and the debt service coverage ratio. We prepare it in the bank\'s CMA format so the appraisal does not come back for rework.' },
      { heading: 'ITC on the plant', text: 'GST paid on machinery is input tax credit once the machine is received and capitalised without claiming depreciation on the tax portion. GST on construction of the factory building is blocked. Separating the two in the books from the first invoice saves a long reconciliation later.' },
    ],
    serviceSlugs: ['pvt-ltd-incorporation', 'gst-registration', 'msme-udyam', 'cma-project-report', 'term-loan', 'msme-scheme-loans', 'bookkeeping-monthly', 'payroll-processing', 'statutory-audit'],
    faqs: [
      { q: 'Can you prepare the project report for a new unit in Nalagarh?', a: 'Yes. We prepare the project report and CMA data for the term loan and working capital limit, with projections based on your quotations and capacity, in the format your bank uses.' },
      { q: 'Should a new plant be a company or an LLP?', a: 'A private limited company if you plan to bring in investors or a large bank limit; banks are used to lending to companies. An LLP has lighter compliance. We compare both for your case before filing.' },
      { q: 'Can we claim GST paid on the factory building?', a: 'No. GST on works contracts and goods or services used to construct an immovable property is blocked under section 17(5), except plant and machinery. Credit on machinery is allowed.' },
    ],
    dateModified: '2026-12-17',
  },
  {
    slug: 'parwanoo', city: 'Parwanoo', region: 'Himachal Pradesh', group: 'industrial',
    h1: 'CA and Cost Accountant for Parwanoo units',
    nearby: ['panchkula', 'baddi', 'kala-amb'],
    callbackValues: ['GST returns', 'Accounting and payroll', 'Statutory or tax audit', 'Bank loan / CMA report', 'Company compliance', 'Notice reply'],
    metaTitle: 'CA and CMA in Parwanoo | GST, Accounting, Audit',
    metaDescription: 'GST returns, bookkeeping, payroll, audit and bank loan reports for small and medium units in Parwanoo, served from our Panchkula office across the border.',
    intro: 'Parwanoo was Himachal\'s first planned industrial town and sits on the Haryana border, a short drive from our Panchkula office. We keep the books, file GST and TDS, run payroll and prepare bank renewals for its small and medium units.',
    meeting: 'Our nearest office is Sector 12, Panchkula. Meetings are by appointment, and documents and approvals can all be handled online.',
    facts: [
      { label: 'GST state code', value: '02 (Himachal Pradesh)' },
      { label: 'Tax on local sales', value: 'CGST and Himachal SGST' },
      { label: 'Purchases from Panchkula', value: 'IGST' },
      { label: 'Professional tax', value: 'Not levied' },
    ],
    notes: [
      { heading: 'Across the border is inter-state', text: 'A Parwanoo unit buying from a Panchkula or Kalka supplier pays IGST, and the supplier must show your Himachal GSTIN and place of supply. When the supplier wrongly charges CGST and Haryana SGST, the credit is not available to you. We catch these in the monthly GSTR-2B check, before the return is filed.' },
      { heading: 'Staff who live in Haryana', text: 'Many Parwanoo employees live in Kalka, Pinjore or Panchkula. Neither Himachal nor Haryana levies professional tax, so salary deductions are income tax, PF and ESI. Form 16 is issued in the new Form 130 from tax year 2026-27.' },
      { heading: 'Renewing the bank limit', text: 'Banks review cash credit limits every year against stock statements, audited accounts and projections. We prepare the CMA data and stock audit support so the renewal goes through before the limit falls due.' },
    ],
    serviceSlugs: ['gst-monthly', 'bookkeeping-monthly', 'payroll-processing', 'tds-quarterly', 'tax-audit-44ab', 'loan-renewal-takeover', 'stock-audit', 'cost-audit-148', 'gst-notice-reply'],
    faqs: [
      { q: 'Do you serve Parwanoo from Panchkula?', a: 'Yes. Our Sector 12, Panchkula office is the nearest. Most work happens online, and meetings are by appointment.' },
      { q: 'Our supplier in Panchkula charged CGST and SGST. Can we take the credit?', a: 'No. A supply from Haryana to Himachal is inter-state and should carry IGST. Ask the supplier to issue a credit note and a fresh IGST invoice so the credit appears correctly in your GSTR-2B.' },
      { q: 'Is professional tax deducted for Parwanoo employees?', a: 'No. Himachal Pradesh does not levy professional tax.' },
    ],
    dateModified: '2026-12-17',
  },
  {
    slug: 'kala-amb', city: 'Kala Amb', region: 'Himachal Pradesh', group: 'industrial',
    h1: 'CA and Cost Accountant for Kala Amb units',
    nearby: ['paonta-sahib', 'baddi', 'barwala', 'parwanoo'],
    callbackValues: ['GST and e-way bills', 'Cost audit', 'Statutory or tax audit', 'Bank loan / CMA report', 'Accounting and payroll', 'Notice reply'],
    metaTitle: 'CA and CMA in Kala Amb | GST, Cost Audit, Loans',
    metaDescription: 'GST, e-way bills, cost audit, tax audit and bank loan reports for pharma, paper, steel and packaging units in Kala Amb, Sirmaur, on the Haryana border.',
    intro: 'Kala Amb in Sirmaur district has pharma, paper, steel, chemical and packaging units, most of them selling into Haryana and beyond. We handle their GST and e-way bills, cost records, audits and bank limits.',
    meeting: 'We do not have an office in Kala Amb. Clients meet us in Sector 12, Panchkula or Sector 63, Chandigarh, and routine work is online. Audit and stock verification visits are planned with the engagement.',
    facts: [
      { label: 'GST state code', value: '02 (Himachal Pradesh)' },
      { label: 'Tax on local sales', value: 'CGST and Himachal SGST' },
      { label: 'Sales into Haryana', value: 'IGST with e-way bill' },
      { label: 'Professional tax', value: 'Not levied' },
    ],
    notes: [
      { heading: 'E-way bills on short trips across the border', text: 'Goods moving from Kala Amb into Haryana are inter-state, so an e-way bill is needed once the consignment value is above ₹50,000, even when the buyer is a few kilometres away. The validity is one day for every 200 km, and a mismatch between the e-way bill and the GSTR-1 is one of the first things a GST officer checks.' },
      { heading: 'Steel and paper are cost audit sectors too', text: 'Cost records rules cover more than pharma. Steel, paper and several chemicals are listed sectors, so a company making them may need cost records from ₹35 crore of turnover and a cost audit above the prescribed limits. The audit is signed by a Cost Accountant.' },
      { heading: 'Scrap and by-product sales', text: 'Units here generate metal, paper and packaging scrap. Scrap is a taxable supply with its own rate, and some scrap sales attract TCS under the income tax law. Recording it in the books as it is sold keeps the stock records and the GST returns in agreement.' },
    ],
    serviceSlugs: ['gst-monthly', 'gst-annual-9', 'cost-audit-148', 'tax-audit-44ab', 'statutory-audit', 'working-capital-loan', 'cma-project-report', 'bookkeeping-monthly', 'gst-notice-reply'],
    faqs: [
      { q: 'Do we need an e-way bill to send goods from Kala Amb to Naraingarh?', a: 'Yes, if the consignment is worth more than ₹50,000. It is an inter-state movement from Himachal to Haryana, whatever the distance.' },
      { q: 'Is cost audit applicable to paper and steel units?', a: 'It can be. Both are covered by the Companies (Cost Records and Audit) Rules, subject to turnover limits. Micro and small companies are exempt. We confirm applicability from your accounts.' },
      { q: 'Do you serve Kala Amb from Panchkula?', a: 'Yes. Meetings are at our Panchkula or Chandigarh office by appointment, and returns, books and reports are handled online.' },
    ],
    dateModified: '2026-12-17',
  },
  {
    slug: 'derabassi', city: 'Derabassi', region: 'Punjab', group: 'industrial',
    h1: 'CA and Cost Accountant for Derabassi and Lalru',
    nearby: ['zirakpur', 'rajpura', 'mohali', 'barwala'],
    callbackValues: ['GST returns', 'Cost audit', 'Statutory or tax audit', 'Bank loan / CMA report', 'Drug licence', 'Accounting and payroll'],
    metaTitle: 'CA and CMA in Derabassi, Lalru | GST, Audit, Loans',
    metaDescription: 'GST, cost audit, tax audit, payroll and CMA reports for bank loans for pharma, chemical and engineering units in Derabassi and Lalru, Mohali district.',
    intro: 'Derabassi and Lalru, in Mohali district, have pharma and API plants alongside chemical, engineering and textile units. We file their GST and TDS, maintain cost records, prepare bank loan reports and handle wholesale drug licences for distributors.',
    meeting: 'We do not have an office in Derabassi. Our Sector 63, Chandigarh office is the nearest, and routine work is online. Audit and stock verification visits are planned with the engagement.',
    facts: [
      { label: 'GST state code', value: '03 (Punjab)' },
      { label: 'Tax on local sales', value: 'CGST and Punjab SGST' },
      { label: 'Sales to Chandigarh or Haryana', value: 'IGST' },
      { label: 'Payroll levy', value: 'Punjab State Development Tax' },
    ],
    notes: [
      { heading: 'API and formulation plants', text: 'Drugs and pharmaceuticals are a regulated sector for cost records. A company keeps cost records from ₹35 crore of turnover and needs a cost audit once overall turnover reaches ₹50 crore and the product turnover ₹25 crore, signed by a Cost Accountant. Micro and small companies are exempt.' },
      { heading: 'Short trips that cross a state line', text: 'Derabassi and Lalru are in Punjab, while Panchkula and Ambala are in Haryana and Chandigarh is a union territory. Most short-distance sales from here are inter-state, carry IGST and need an e-way bill above ₹50,000.' },
      { heading: 'Punjab State Development Tax', text: 'Punjab levies a State Development Tax on employees and others under its own law. Chandigarh and Haryana do not. An employer here should confirm its registration and the current deduction on the Punjab portal before running payroll.' },
    ],
    serviceSlugs: ['gst-monthly', 'cost-audit-148', 'statutory-audit', 'tax-audit-44ab', 'working-capital-loan', 'cma-project-report', 'drug-licence', 'payroll-processing', 'roc-company-annual'],
    faqs: [
      { q: 'Is Derabassi in Punjab or Haryana for GST?', a: 'Punjab. Derabassi and Lalru are in Mohali (SAS Nagar) district, GST state code 03. Sales to Panchkula, Ambala or Chandigarh are inter-state and carry IGST.' },
      { q: 'Can you get a wholesale drug licence for a distributor in Derabassi?', a: 'Yes. We prepare and file the wholesale drug licence application with the Punjab drugs control department and track it to inspection. Manufacturing licences are applied for by the plant with its technical staff.' },
      { q: 'Do you prepare cost audit reports for pharma companies here?', a: 'Yes. The cost audit is signed by our founder, a Cost Accountant, and we maintain the cost records through the year if needed.' },
    ],
    dateModified: '2026-12-17',
  },
  {
    slug: 'zirakpur', city: 'Zirakpur', region: 'Punjab', group: 'tricity',
    h1: 'Tax consultant in Zirakpur',
    nearby: ['chandigarh', 'panchkula', 'derabassi'],
    callbackValues: ['ITR filing', 'GST for shop / business', 'Property TDS', 'Rental income', 'Registration', 'Notice reply'],
    metaTitle: 'Tax Consultant in Zirakpur | ITR, GST, Property TDS',
    metaDescription: 'ITR filing from ₹499, GST registration and returns for shops and restaurants, and property TDS for flat buyers in Zirakpur, from our nearby Chandigarh office.',
    intro: 'Zirakpur has grown into a town of new flats, showrooms and restaurants between Chandigarh, Panchkula and Derabassi. We file returns for its salaried families and landlords, register and run GST for its shops, and handle TDS when flats are bought.',
    meeting: 'We do not have an office in Zirakpur. Our Sector 63, Chandigarh and Sector 12, Panchkula offices are nearby and take appointments, and everything can be handled online.',
    facts: [
      { label: 'GST state code', value: '03 (Punjab)' },
      { label: 'Tax on local sales', value: 'CGST and Punjab SGST' },
      { label: 'Sales to Chandigarh or Panchkula', value: 'IGST' },
      { label: 'Property TDS', value: '1% at ₹50 lakh or more' },
    ],
    notes: [
      { heading: 'Buying a flat for ₹50 lakh or more', text: 'The buyer deducts 1% TDS from each payment to the builder or seller and deposits it with Form 141 (earlier 26QB) within 30 days from the end of the month, using the buyer\'s PAN and no TAN. The seller then needs Form 16B to claim it. Missing this brings a late fee of ₹200 a day and interest.' },
      { heading: 'Rent from a Zirakpur flat', text: 'Rent is taxed as house property income after a 30% standard deduction and municipal taxes paid. If you live in one flat and let out another, or bought in Zirakpur while working elsewhere, the return form and the regime choice change. Home loan interest on a let-out flat can reduce other income by up to ₹2 lakh a year, in the old regime only.' },
      { heading: 'Shops and restaurants on the highway', text: 'A shop selling goods in Punjab registers for GST at ₹40 lakh of turnover, and a service business at ₹20 lakh. Restaurants charge 5% without input tax credit. A customer from Chandigarh eating in Zirakpur still pays CGST and Punjab SGST, because the place of supply is the restaurant.' },
    ],
    serviceSlugs: ['itr-salaried', 'itr-salaried-plus', 'itr-capital-gains', 'tds-26qb-property', 'gst-registration', 'gst-qrmp', 'itr-business', 'drug-licence', 'notice-143-1'],
    faqs: [
      { q: 'Is Zirakpur under Punjab or Chandigarh for tax?', a: 'Punjab. Zirakpur is in Mohali (SAS Nagar) district. A Zirakpur business charges Punjab SGST on local sales and IGST on sales to Chandigarh or Panchkula.' },
      { q: 'I bought a flat in Zirakpur for ₹62 lakh. What TDS do I deduct?', a: 'Deduct 1% of each payment, deposit it with Form 141 using your PAN within 30 days from the end of the month, and give the seller Form 16B. We file it for you for ₹1,499.' },
      { q: 'How much does ITR filing cost for Zirakpur residents?', a: 'A salaried return starts at ₹499 plus GST. Returns with rental income or capital gains cost more and are listed on the pricing page.' },
    ],
    dateModified: '2026-12-17',
  },
  {
    slug: 'barwala', city: 'Barwala', region: 'Haryana', group: 'industrial',
    h1: 'CA and Cost Accountant for Barwala Industrial Area',
    nearby: ['panchkula', 'ambala', 'derabassi', 'kala-amb'],
    callbackValues: ['GST returns', 'Bank loan / CMA report', 'Accounting and payroll', 'Statutory or tax audit', 'Company compliance', 'Udyam / registrations'],
    metaTitle: 'CA and CMA for Barwala Industrial Area | GST, Loans',
    metaDescription: 'GST, bookkeeping, payroll, audit and CMA reports for bank loans for units in the HSIIDC Barwala industrial estate, from our Sector 12 Panchkula office.',
    intro: 'The HSIIDC industrial estate at Barwala, in Panchkula district on the Panchkula to Yamunanagar highway, is the closest industrial area to our Panchkula office. We keep its units\' books, file GST and TDS, run payroll and prepare bank loan reports.',
    meeting: 'Our Sector 12, Panchkula office is the nearest. Meetings are by appointment, and documents and approvals can all be handled online.',
    facts: [
      { label: 'GST state code', value: '06 (Haryana)' },
      { label: 'Tax on local sales', value: 'CGST and Haryana SGST' },
      { label: 'Sales to Punjab, Himachal, Chandigarh', value: 'IGST' },
      { label: 'Professional tax', value: 'Not levied' },
    ],
    notes: [
      { heading: 'Selling to three states from one estate', text: 'Barwala units supply Haryana, Punjab, Himachal and Chandigarh buyers within an hour\'s drive. Only the Haryana sales carry CGST and SGST; the rest are IGST with an e-way bill above ₹50,000. Your GSTR-1 must split them by state, and the buyer\'s credit depends on it.' },
      { heading: 'Plot, building and term loan', text: 'Units on HSIIDC plots usually fund construction and machinery with a term loan and stock with a cash credit limit. We prepare the project report and CMA data, and the Udyam registration that makes a unit eligible for CGTMSE cover on collateral-free loans.' },
      { heading: 'Selling to large buyers', text: 'If you are a manufacturer or service provider registered as a micro or small enterprise, a buyer must pay you within 45 days when there is a written agreement, or 15 days without one. A buyer who pays late cannot deduct the unpaid amount as an expense under section 43B(h) until it pays. Mention your Udyam number on every invoice.' },
    ],
    serviceSlugs: ['gst-monthly', 'bookkeeping-monthly', 'payroll-processing', 'cma-project-report', 'working-capital-loan', 'term-loan', 'msme-udyam', 'tax-audit-44ab', 'drug-licence'],
    faqs: [
      { q: 'Do you serve Barwala from Panchkula?', a: 'Yes. Our Sector 12, Panchkula office is the nearest. Meetings are by appointment and routine work is online.' },
      { q: 'Is professional tax deducted in Haryana?', a: 'No. Haryana does not levy professional tax. PF and ESI apply once the unit is covered.' },
      { q: 'Can you help with a cash credit limit for our Barwala unit?', a: 'Yes. We prepare the CMA data from your books and GST returns, compare offers from banks and support the application to sanction.' },
    ],
    dateModified: '2026-12-17',
  },
  {
    slug: 'kharar', city: 'Kharar', region: 'Punjab', group: 'tricity',
    nearby: ['mohali', 'chandigarh', 'zirakpur'],
    callbackValues: ['ITR filing', 'Rent / PG income', 'Property TDS', 'GST registration', 'Business accounts', 'Notice reply'],
    metaTitle: 'Tax Consultant in Kharar | ITR, GST, Rent and PG Income',
    metaDescription: 'ITR filing from ₹499, GST for shops and PG owners, property TDS and rent income returns in Kharar, Mohali district, from our nearby Sector 63 Chandigarh office.',
    intro: 'Kharar, on the Chandigarh to Ropar road in Mohali district, has filled with new flats, paying guest houses and shops serving students and IT staff. We file returns for its salaried families and landlords, and register and run GST for its businesses.',
    meeting: 'We do not have an office in Kharar. Our Sector 63, Chandigarh office is nearby and takes appointments, and everything can be handled online.',
    facts: [
      { label: 'GST state code', value: '03 (Punjab)' },
      { label: 'Tax on local sales', value: 'CGST and Punjab SGST' },
      { label: 'PG and hostel rent', value: 'GST exempt up to ₹20,000 per person a month' },
      { label: 'Property TDS', value: '1% at ₹50 lakh or more' },
    ],
    notes: [
      { heading: 'Paying guest and hostel owners', text: 'Since 15 July 2024, accommodation services are exempt from GST when the charge is up to ₹20,000 per person per month and the stay is at least 90 continuous days. Most student and staff PGs in Kharar fall inside this. Short stays, or rooms charged above the limit, are taxable, and a PG with taxable turnover above ₹20 lakh must register.' },
      { heading: 'Is PG income rent or business?', text: 'Letting a flat as it is gives house property income with a 30% standard deduction. Running a PG with meals, cleaning and other services is usually business income, taxed on profit after expenses, and a small operator can use presumptive taxation under section 44AD. The choice changes the ITR form, so we look at how the PG actually runs.' },
      { heading: 'Flats bought in Kharar', text: 'A buyer paying ₹50 lakh or more deducts 1% TDS from each payment and deposits it with Form 141 (earlier 26QB) within 30 days from the end of the month, on the buyer\'s PAN. When the flat is later sold, the purchase cost and stamp duty value decide the capital gain.' },
    ],
    serviceSlugs: ['itr-salaried', 'itr-salaried-plus', 'itr-business', 'tds-26qb-property', 'gst-registration', 'gst-qrmp', 'itr-capital-gains', 'bookkeeping-monthly', 'notice-143-1'],
    faqs: [
      { q: 'Do I need GST registration for a PG in Kharar?', a: 'Usually not, if each resident pays up to ₹20,000 a month and stays at least 90 days, because that accommodation is exempt. Registration is needed if your taxable supplies cross ₹20 lakh in a year.' },
      { q: 'Is Kharar under Punjab or Chandigarh for tax?', a: 'Punjab. Kharar is in Mohali (SAS Nagar) district, GST state code 03. Sales to Chandigarh are inter-state and carry IGST.' },
      { q: 'How much does ITR filing cost for Kharar residents?', a: 'A salaried return starts at ₹499 plus GST. Returns with rental, PG or capital gains income cost more and are listed on the pricing page.' },
    ],
    dateModified: '2026-12-17',
  },
  {
    slug: 'pinjore-kalka', city: 'Pinjore and Kalka', region: 'Haryana', group: 'tricity',
    h1: 'Tax consultant in Pinjore and Kalka',
    nearby: ['panchkula', 'parwanoo', 'barwala'],
    callbackValues: ['ITR filing', 'GST for hotel / restaurant', 'GST returns', 'Accounting and payroll', 'Registration', 'Notice reply'],
    metaTitle: 'Tax Consultant in Pinjore and Kalka | ITR, GST, Hotels',
    metaDescription: 'ITR filing, GST for hotels, resorts, banquet halls and traders, and accounting in Pinjore and Kalka, Panchkula district, from our Sector 12 Panchkula office.',
    intro: 'Pinjore and Kalka sit on the highway into Himachal, with hotels, resorts, banquet halls and traders serving travellers and the towns around them. We handle their GST, books and payroll, and file returns for local families.',
    meeting: 'Our Sector 12, Panchkula office is the nearest. Meetings are by appointment, and documents and approvals can all be handled online.',
    facts: [
      { label: 'GST state code', value: '06 (Haryana)' },
      { label: 'Tax on local sales', value: 'CGST and Haryana SGST' },
      { label: 'Supplies to Parwanoo', value: 'IGST' },
      { label: 'Hotel rooms up to ₹7,500', value: '5%, no input tax credit' },
    ],
    notes: [
      { heading: 'GST on rooms and restaurants', text: 'Since 22 September 2025, hotel rooms with a value of up to ₹7,500 a night carry 5% GST without input tax credit, and rooms above that carry 18% with credit. A restaurant inside a hotel that has charged more than ₹7,500 for any room in the previous year is a specified premises and charges 18% with credit; other restaurants charge 5% without credit.' },
      { heading: 'Banquet halls and wedding venues', text: 'Renting a banquet hall or lawn for an event is taxed at 18%, and catering supplied with it is usually part of one composite supply. The place of supply for an event venue is where the venue is, so a family from Chandigarh booking a Pinjore venue pays CGST and Haryana SGST.' },
      { heading: 'Customers just across the border', text: 'Parwanoo is in Himachal Pradesh. A Kalka trader supplying goods there charges IGST and needs an e-way bill above ₹50,000. Purchases the other way are inter-state too, and credit is lost if the supplier charges the wrong tax.' },
    ],
    serviceSlugs: ['gst-registration', 'gst-monthly', 'gst-qrmp', 'bookkeeping-monthly', 'payroll-processing', 'itr-business', 'itr-salaried', 'msme-udyam', 'gst-notice-reply'],
    faqs: [
      { q: 'What GST does a hotel in Pinjore charge on a ₹4,000 room?', a: '5%, without input tax credit, because the room value is up to ₹7,500 a night. Rooms above ₹7,500 carry 18% with credit.' },
      { q: 'Is professional tax deducted in Pinjore and Kalka?', a: 'No. Haryana does not levy professional tax. PF and ESI apply once the establishment is covered.' },
      { q: 'Do you serve Pinjore and Kalka from Panchkula?', a: 'Yes. Our Sector 12, Panchkula office is the nearest. Meetings are by appointment and routine work is online.' },
    ],
    dateModified: '2026-12-17',
  },
  {
    slug: 'rajpura', city: 'Rajpura', region: 'Punjab', group: 'industrial',
    h1: 'CA and Cost Accountant for Rajpura units',
    nearby: ['derabassi', 'ambala', 'zirakpur'],
    callbackValues: ['New unit setup', 'Term loan / project report', 'GST returns', 'Statutory or tax audit', 'Accounting and payroll', 'Drug licence'],
    metaTitle: 'CA and CMA in Rajpura | GST, Audit, Project Reports',
    metaDescription: 'GST, audit, payroll and project reports for bank loans for units in the Rajpura focal point and the planned industrial city, Patiala district, Punjab.',
    intro: 'Rajpura, on the GT Road in Patiala district, has an older industrial focal point and a large integrated manufacturing cluster planned on the Amritsar to Kolkata corridor. We work with existing units on GST, audit and bank limits, and with new ones on registrations and project reports.',
    meeting: 'We do not have an office in Rajpura. Clients meet us in Sector 63, Chandigarh or Sector 12, Panchkula, and routine work is online. Audit and stock verification visits are planned with the engagement.',
    facts: [
      { label: 'GST state code', value: '03 (Punjab)' },
      { label: 'Tax on local sales', value: 'CGST and Punjab SGST' },
      { label: 'Sales to Ambala', value: 'IGST' },
      { label: 'Payroll levy', value: 'Punjab State Development Tax' },
    ],
    notes: [
      { heading: 'A new unit in the industrial city', text: 'The Rajpura Patiala integrated manufacturing cluster is planned over about 1,100 acres. A unit setting up there needs its company or LLP, GST registration at the factory, Udyam and a bank-ready project report before construction starts. We prepare the project report in CMA format with five-year projections and the debt service coverage the bank tests.' },
      { heading: 'Ambala is a different state', text: 'Rajpura is in Punjab and Ambala, a few kilometres down the GT Road, is in Haryana. Goods sent either way are an inter-state supply with IGST and need an e-way bill above ₹50,000. Your GSTR-1 must show the right place of supply, or the buyer loses the credit.' },
      { heading: 'Selling to larger buyers', text: 'A manufacturer or service provider registered as a micro or small enterprise must be paid within 45 days under a written agreement, or 15 days without one. A buyer who pays late cannot deduct the amount under section 43B(h) until it pays, which gives suppliers real leverage. Put your Udyam number on every invoice.' },
    ],
    serviceSlugs: ['pvt-ltd-incorporation', 'gst-registration', 'msme-udyam', 'cma-project-report', 'term-loan', 'gst-monthly', 'tax-audit-44ab', 'statutory-audit', 'payroll-processing'],
    faqs: [
      { q: 'Can you prepare a project report for a unit in the Rajpura industrial city?', a: 'Yes. We prepare the project report and CMA data for the term loan and working capital limit in the format your bank uses.' },
      { q: 'We sell from Rajpura to Ambala. Which GST applies?', a: 'IGST. Rajpura is in Punjab and Ambala is in Haryana, so the supply is inter-state. An e-way bill is needed above ₹50,000.' },
      { q: 'Do you handle statutory audits in Rajpura?', a: 'Yes. The statutory audit and tax audit are signed by an empanelled Chartered Accountant, and cost audit, where it applies, by our Cost Accountant.' },
    ],
    dateModified: '2026-12-17',
  },
  {
    slug: 'paonta-sahib', city: 'Paonta Sahib', region: 'Himachal Pradesh', group: 'industrial',
    h1: 'CA and Cost Accountant for Paonta Sahib pharma units',
    nearby: ['kala-amb', 'baddi', 'nalagarh'],
    callbackValues: ['Cost audit', 'GST refund', 'GST and e-way bills', 'Statutory or tax audit', 'Bank loan / CMA report', 'Accounting and payroll'],
    metaTitle: 'CA and CMA in Paonta Sahib | Pharma GST, Cost Audit',
    metaDescription: 'Cost audit, GST refunds on inverted duty, e-way bills and audits for pharma and manufacturing units in Paonta Sahib, Sirmaur, near Dehradun and Yamunanagar.',
    intro: 'Paonta Sahib, in Sirmaur district on the Yamuna, is a pharma manufacturing belt on the borders of Uttarakhand and Haryana. We handle cost records and cost audit, GST refunds, e-way bills and bank limits for its units.',
    meeting: 'We do not have an office in Paonta Sahib. Clients meet us in Sector 12, Panchkula or Sector 63, Chandigarh, and routine work is online. Audit and stock verification visits are planned with the engagement.',
    facts: [
      { label: 'GST state code', value: '02 (Himachal Pradesh)' },
      { label: 'Sales to Dehradun or Yamunanagar', value: 'IGST' },
      { label: 'Most medicines', value: '5% GST since 22 Sep 2025' },
      { label: 'Professional tax', value: 'Not levied' },
    ],
    notes: [
      { heading: 'Refund of credit stuck by the 5% rate', text: 'Most medicines moved to 5% GST from 22 September 2025, while packing material and many inputs still carry 18%. Credit then piles up in the ledger. Section 54(3) allows a refund of that unused credit on inputs under the inverted duty formula, filed in RFD-01 within two years. Credit on input services and capital goods is not refunded, so we work out the claim before filing.' },
      { heading: 'Two borders within a few kilometres', text: 'Dehradun in Uttarakhand and Yamunanagar in Haryana are both short drives away, and both are inter-state for a Paonta unit. Every such dispatch carries IGST and needs an e-way bill above ₹50,000, and the GSTR-1 must split the sales by state.' },
      { heading: 'Cost audit for drug companies', text: 'Drugs and pharmaceuticals are a regulated sector under the cost records rules. A company keeps cost records from ₹35 crore of overall turnover and needs a cost audit once overall turnover reaches ₹50 crore and the product turnover ₹25 crore, signed by a Cost Accountant. Micro and small companies are exempt.' },
    ],
    serviceSlugs: ['cost-audit-148', 'gst-monthly', 'gst-itc-reconciliation', 'gst-9c', 'statutory-audit', 'tax-audit-44ab', 'working-capital-loan', 'cma-project-report', 'roc-company-annual'],
    faqs: [
      { q: 'Can a pharma unit claim a GST refund after the rate cut to 5%?', a: 'Often yes. When inputs carry a higher rate than the 5% output, the unused credit on inputs can be refunded under section 54(3) using the inverted duty formula. Credit on services and capital goods is excluded.' },
      { q: 'We send goods from Paonta Sahib to Dehradun. Is it inter-state?', a: 'Yes. Paonta Sahib is in Himachal Pradesh and Dehradun is in Uttarakhand, so the supply carries IGST and needs an e-way bill above ₹50,000.' },
      { q: 'Who signs the cost audit for our company?', a: 'A Cost Accountant in practice. Our founder is a Cost Accountant and signs it; a Chartered Accountant cannot.' },
    ],
    dateModified: '2026-12-17',
  },
  {
    slug: 'ambala', city: 'Ambala', region: 'Haryana', group: 'industrial',
    h1: 'CA and Cost Accountant for Ambala businesses',
    nearby: ['barwala', 'rajpura', 'panchkula'],
    callbackValues: ['Export GST / LUT', 'GST returns', 'IEC and registrations', 'Bank guarantee / loan', 'Accounting and payroll', 'Audit'],
    metaTitle: 'CA and CMA in Ambala | Exporters, GST, Bank Guarantees',
    metaDescription: 'Export GST under LUT, IEC, GST returns, bank guarantees and audits for scientific instrument makers and traders in Ambala Cantt and Ambala City, Haryana.',
    intro: 'Ambala Cantt is home to a century-old scientific and laboratory instruments cluster, and Ambala City to large wholesale markets. We help its exporters, manufacturers and traders with export GST, registrations, bank limits and audits.',
    meeting: 'We do not have an office in Ambala. Clients meet us in Sector 12, Panchkula or Sector 63, Chandigarh, and routine work is online. Audit visits are planned with the engagement.',
    facts: [
      { label: 'GST state code', value: '06 (Haryana)' },
      { label: 'Tax on local sales', value: 'CGST and Haryana SGST' },
      { label: 'Exports', value: 'Zero-rated, under LUT or with refund' },
      { label: 'Professional tax', value: 'Not levied' },
    ],
    notes: [
      { heading: 'Exporting instruments without paying IGST', text: 'Exports are zero-rated. Filing a Letter of Undertaking (RFD-11) at the start of each financial year lets you ship without paying IGST and claim a refund of the credit on inputs instead. The other route is to pay IGST on the export and have it refunded automatically against the shipping bill. Either way the shipping bill and GSTR-1 must agree, or the refund stops.' },
      { heading: 'Tenders, bank guarantees and GeM', text: 'Laboratory equipment is sold heavily to schools, colleges and government labs through tenders. These need a Class 3 digital signature, often an earnest money or performance bank guarantee, and clean GST and income tax filings that buyers check. We arrange the DSC and the guarantee limit with your bank.' },
      { heading: 'Ambala and Rajpura sit in different states', text: 'Ambala is in Haryana and Rajpura, just up the GT Road, is in Punjab. Supplies between them carry IGST and need an e-way bill above ₹50,000. Haryana does not levy professional tax, while a Punjab branch brings the State Development Tax into payroll.' },
    ],
    serviceSlugs: ['iec-registration', 'gst-monthly', 'gst-registration', 'dsc-class-3', 'bank-guarantee-lc', 'working-capital-loan', 'tax-audit-44ab', 'bookkeeping-monthly', 'msme-udyam'],
    faqs: [
      { q: 'Do Ambala exporters need to pay IGST on exports?', a: 'Not if they file a Letter of Undertaking (RFD-11) for the year. They can then export without IGST and claim a refund of input credit. Without an LUT, IGST is paid and refunded against the shipping bill.' },
      { q: 'Can you arrange a bank guarantee for a tender?', a: 'Yes. We prepare the financials and application for a bank guarantee limit, and arrange the Class 3 DSC for bidding.' },
      { q: 'Do you serve Ambala from Panchkula?', a: 'Yes. Meetings are at our Panchkula or Chandigarh office by appointment, and returns, books and reports are handled online.' },
    ],
    dateModified: '2026-12-17',
  },
]

export function getLocation(slug: string) {
  return LOCATIONS.find((l) => l.slug === slug)
}
export function locationsIn(group: LocationGroup) {
  return LOCATIONS.filter((l) => l.group === group)
}
export function locationH1(l: Location) {
  return l.h1 ?? `Tax consultant in ${l.city}`
}
export const LOCATIONS_DATE = LOCATIONS.map((l) => l.dateModified).sort().at(-1) as string

export function locationPath(l: Pick<Location, 'slug'>) {
  return `/locations/${l.slug}`
}
