import type { Metadata } from "next"
import { notFound } from "next/navigation"
import PageShell, { Breadcrumbs, ContactCta, Updated, prose } from "@/components/PageShell"
import PackagesTable from "@/components/PackagesTable"
import { JsonLd, breadcrumbJsonLd, faqJsonLd, serviceJsonLd, webPageJsonLd } from "@/components/StructuredData"
import { PROCESS, SERVICES, STATS, serviceFaqs } from "@/lib/site"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const s = SERVICES.find((x) => x.slug === slug)
  if (!s) return {}
  return {
    title: `${s.headline} | UVOKA`,
    description: s.metaDescription,
    alternates: { canonical: `/services/${s.slug}`, types: { "text/markdown": `/services/${s.slug}.md` } },
    openGraph: { title: s.headline, description: s.metaDescription, url: `/services/${s.slug}`, images: ["/homepage.png"] },
  }
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const s = SERVICES.find((x) => x.slug === slug)
  if (!s) notFound()
  const path = `/services/${s.slug}`
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: s.name, path },
  ]
  const others = SERVICES.filter((x) => x.slug !== s.slug)

  return (
    <PageShell>
      <JsonLd data={webPageJsonLd(path, s.headline)} />
      <JsonLd data={serviceJsonLd(s)} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={faqJsonLd(serviceFaqs(s))} />

      <Breadcrumbs items={crumbs} />
      <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white mb-6">{s.headline}</h1>
      <Updated />

      <h2 className={prose.h2}>What is UVOKA&apos;s {s.name} service?</h2>
      <p className={prose.p}>{s.intro}</p>

      <h2 className={prose.h2}>Who is {s.name} for?</h2>
      <ul className={prose.ul}>
        {s.forWho.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>

      <h2 className={prose.h2}>What is included?</h2>
      <ul className={prose.ul}>
        {s.includes.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>

      <h2 className={prose.h2}>What results has UVOKA delivered?</h2>
      <ul className={prose.ul}>
        {s.outcomes.map((x) => (
          <li key={x}>{x}</li>
        ))}
        {STATS.slice(0, 3).map((x) => (
          <li key={x.label}>
            {"text" in x ? x.text : `${x.value} ${x.label}`}
          </li>
        ))}
      </ul>
      <p className={prose.p}>
        Read the <a className={prose.a} href="/results">client results and case studies</a>.
      </p>

      <h2 className={prose.h2}>How does it work?</h2>
      <ol className="list-decimal pl-6 space-y-2 text-gray-700 dark:text-gray-300 mb-4">
        {PROCESS.map((step) => (
          <li key={step.title}>
            <strong className="text-gray-900 dark:text-white">{step.title}:</strong> {step.text}
          </li>
        ))}
      </ol>

      <h2 className={prose.h2}>How much does {s.name} cost?</h2>
      <PackagesTable />

      <h2 className={prose.h2}>Other UVOKA services</h2>
      <ul className={prose.ul}>
        {others.map((o) => (
          <li key={o.slug}>
            <a className={prose.a} href={`/services/${o.slug}`}>{o.name}</a>: {o.description}
          </li>
        ))}
      </ul>

      <ContactCta />
    </PageShell>
  )
}
