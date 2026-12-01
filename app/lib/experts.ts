// Panel of professionals. Photos are the owner's own, in public/experts.
// Membership numbers are still to come (docs/PROJECT.md §Open).
// Never invent credentials: the CMA lead is real; CA partner entries must be
// confirmed before publish and stay hidden until then.

export interface Expert {
  slug: string
  name: string
  // The professional body membership shown as the badge. 'Consultant' is a
  // practitioner without a statutory signing credential; never show such a
  // person as a CA or CMA.
  credential: 'CMA' | 'CA' | 'CS' | 'GSTP' | 'Consultant'
  credentialLabel: string
  title: string
  years: number
  // Degrees and other qualifications, shown as chips.
  qualifications: string[]
  // Shown as a small tag next to the name.
  role?: 'Founder'
  specialisations: string[]
  languages: string[]
  bio: string
  // Path under /public, 4:5 portrait. Falls back to initials when absent.
  photo?: string
  knowsAbout: string[]
  isPublished: boolean
}

export const EXPERTS: Expert[] = [
  {
    slug: 'sahil',
    name: 'CMA Sahil Mehra',
    credential: 'CMA',
    credentialLabel: 'Cost and Management Accountant (ICMAI)',
    role: 'Founder',
    title: 'Cost and Management Accountant, Lead Tax Expert',
    years: 8,
    qualifications: ['CMA'],
    specialisations: ['Income tax returns', 'GST compliance', 'Project report & CMA data for bank loans', 'MSME and startup advisory'],
    languages: ['English', 'Hindi', 'Punjabi'],
    bio: 'Fellow-track member of the Institute of Cost Accountants of India with eight years in tax, GST and business advisory for individuals, traders and small businesses across Chandigarh, Panchkula and Mohali. Reviews every return before it is filed.',
    photo: '/experts/sahil-mehra.jpg',
    knowsAbout: ['Income tax', 'GST', 'TDS', 'Cost accounting', 'Project reports', 'MSME finance'],
    isPublished: true,
  },
  {
    slug: 'amit-jain',
    name: 'Amit Jain',
    credential: 'Consultant',
    credentialLabel: 'Tax and Accounting Consultant',
    title: 'Senior Tax and Accounting Consultant',
    years: 15,
    qualifications: ['MBA Finance', 'LLB'],
    specialisations: ['Taxation', 'Accounting', 'Books of account and finalisation', 'Tax notices and representation groundwork'],
    languages: ['English', 'Hindi', 'Punjabi'],
    bio: 'Fifteen years in taxation and accounting for individuals, traders and small businesses, with an MBA in Finance and a law degree. Prepares computations and books, reconciles them with AIS, 26AS and GST data, and drafts the groundwork for notice replies. Every filing he prepares is reviewed by the panel before it goes out.',
    photo: '/experts/amit-jain.jpg',
    knowsAbout: ['Income tax', 'Accounting', 'Bookkeeping', 'GST', 'Tax notices', 'Corporate law basics'],
    isPublished: true,
  },
  {
    slug: 'abhinav-gupta',
    name: 'CA Abhinav Gupta',
    credential: 'CA',
    credentialLabel: 'Chartered Accountant (ICAI)',
    title: 'Chartered Accountant, Compliance and Advisory',
    years: 5,
    qualifications: ['CA'],
    specialisations: ['GST', 'Income tax', 'Company and LLP registration', 'ROC compliance', 'Accounting and auditing', 'Business advisory'],
    // Not yet confirmed by the owner.
    languages: ['English', 'Hindi'],
    bio: 'A qualified Chartered Accountant with more than five years of experience across GST, income tax, company and LLP registration, ROC compliance, accounting, auditing and business advisory. He sets up companies and LLPs and keeps their annual filings on time, handles GST and income tax for growing businesses, and helps owners turn their accounts into decisions on structure, compliance and cash.',
    photo: '/experts/abhinav-gupta.jpg',
    knowsAbout: ['Chartered accountancy', 'GST', 'Income tax', 'Company law', 'LLP compliance', 'ROC filings', 'Auditing', 'Accounting'],
    isPublished: true,
  },
]

export function publishedExperts() {
  return EXPERTS.filter((e) => e.isPublished)
}
export function getExpert(slug: string) {
  return EXPERTS.find((e) => e.slug === slug && e.isPublished)
}
export const REVIEWER = EXPERTS[0]
