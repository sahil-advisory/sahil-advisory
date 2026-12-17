import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, MapPin } from 'lucide-react'
import { buildMetadata, breadcrumbJsonLd, graph, webPageJsonLd } from '@/app/lib/seo'
import { BASE_URL } from '@/app/lib/site'
import { locationsIn, locationPath, locationH1, type Location } from '@/app/lib/locations'
import JsonLd from '@/app/components/JsonLd'
import FaqJsonLd from '@/app/components/FaqJsonLd'
import CallbackForm from '@/app/components/CallbackForm'
import { Container, Breadcrumbs, SectionHeading, FaqAccordion } from '@/app/components/ui'

const PATH = '/locations'
const DESCRIPTION = 'Tax, GST, audit and loan services across the Tricity, Zirakpur, Kharar and Pinjore, and for units in Baddi, Nalagarh, Paonta Sahib, Derabassi, Rajpura and Ambala.'

export const metadata: Metadata = buildMetadata({
  title: 'Areas We Serve: Tricity and Nearby Industrial Belts',
  description: DESCRIPTION,
  path: PATH,
  keywords: ['ca near me chandigarh', 'ca in baddi', 'ca in ambala', 'gst consultant tricity', 'cost accountant himachal', 'tax consultant zirakpur', 'tax consultant kharar'],
})

const FAQS = [
  { q: 'Where are your offices?', a: 'Sector 63, Chandigarh and Sector 12, Panchkula. Meetings at both are by appointment. Every other area on this page is served from these two offices and online.' },
  { q: 'Do you work with units in Himachal Pradesh?', a: 'Yes. We handle GST, cost audit, accounting and bank loan reports for units in Baddi, Nalagarh, Parwanoo, Kala Amb and Paonta Sahib. Himachal is a separate GST state, code 02, so most of their sales to the Tricity carry IGST.' },
  { q: 'Can you work with a client outside these areas?', a: 'Yes. Returns, books and reports are handled online through WhatsApp and the client dashboard, so clients anywhere in India and NRIs abroad work with us the same way.' },
]

const GROUPS: { id: 'tricity' | 'industrial'; title: string; desc: string }[] = [
  { id: 'tricity', title: 'Chandigarh Tricity and nearby towns', desc: 'ITR, GST, TDS, accounting and registrations for families, professionals and businesses.' },
  { id: 'industrial', title: 'Industrial belts nearby', desc: 'GST and job work, cost audit, statutory and tax audit coordination, payroll and bank limits for manufacturing units.' },
]

function AreaCard({ l }: { l: Location }) {
  const stateFact = l.facts.find((f) => f.label === 'GST state code')
  return (
    <Link href={locationPath(l)} className="group flex flex-col rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)] transition hover:border-green-700/40">
      <span className="flex items-center gap-1.5 text-xs font-semibold text-muted"><MapPin className="h-3.5 w-3.5 text-green-700" aria-hidden /> {l.region}{stateFact ? `, GST code ${stateFact.value.split(' ')[0]}` : ''}</span>
      <h3 className="mt-2 text-lg font-bold text-navy-900">{locationH1(l)}</h3>
      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-text-2">{l.intro}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-green-700">{l.city} page <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden /></span>
    </Link>
  )
}

export default function LocationsHub() {
  const all = [...locationsIn('tricity'), ...locationsIn('industrial')]
  const jsonLd = graph(
    webPageJsonLd({ path: PATH, name: 'Areas we serve', description: DESCRIPTION }),
    breadcrumbJsonLd([{ name: 'Areas we serve', path: PATH }], PATH),
    {
      '@type': 'ItemList',
      '@id': `${BASE_URL}${PATH}#areas`,
      itemListElement: all.map((l, i) => ({ '@type': 'ListItem', position: i + 1, name: locationH1(l), url: `${BASE_URL}${locationPath(l)}` })),
    }
  )
  return (
    <>
      <JsonLd data={jsonLd} />
      <FaqJsonLd faqs={FAQS} />
      <Container className="py-10 lg:py-16">
        <Breadcrumbs crumbs={[{ name: 'Areas we serve', path: PATH }]} />
        <div className="mt-6 grid items-start gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div className="min-w-0">
            <SectionHeading as="h1" align="left" eyebrow="Areas we serve" title="Tricity and the" emphasis="industrial belts around it." desc="Offices in Chandigarh and Panchkula, serving the Tricity and the manufacturing towns of Himachal, Punjab and Haryana within an hour's drive. Each page below covers the GST state, local rules and the work units there ask us for." />
            {GROUPS.map((g) => (
              <section key={g.id} className="mt-12">
                <h2 className="text-2xl font-bold text-navy-900">{g.title}</h2>
                <p className="mt-2 text-text-2">{g.desc}</p>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  {locationsIn(g.id).map((l) => <AreaCard key={l.slug} l={l} />)}
                </div>
              </section>
            ))}
          </div>
          <aside className="lg:sticky lg:top-24">
            <CallbackForm compact service="Areas we serve" title="Get a callback" options={{ label: 'You need', values: ['ITR filing', 'GST', 'Cost audit', 'Accounting and payroll', 'Bank loan report', 'Registration'] }} />
          </aside>
        </div>
        <div className="mt-16"><FaqAccordion faqs={FAQS} title="Areas we serve: questions" /></div>
      </Container>
    </>
  )
}
