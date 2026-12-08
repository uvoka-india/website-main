import type { Metadata } from "next"
import PageShell, { Breadcrumbs, ContactCta, Updated, prose } from "@/components/PageShell"
import PackagesTable from "@/components/PackagesTable"
import { JsonLd, breadcrumbJsonLd, webPageJsonLd } from "@/components/StructuredData"
import { SERVICES } from "@/lib/site"

export const metadata: Metadata = {
  title: "LinkedIn Branding Services: Personal Branding, Company Branding, EGC and Lead Generation | UVOKA",
  description:
    "UVOKA's services: LinkedIn personal branding and ghostwriting, company branding, employee generated content (EGC), Instagram personal branding, lead generation and distribution.",
  alternates: { canonical: "/services", types: { "text/markdown": "/services.md" } },
}

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
]

export default function ServicesIndex() {
  return (
    <PageShell>
      <JsonLd data={webPageJsonLd("/services", "UVOKA services", "CollectionPage")} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs items={crumbs} />
      <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white mb-6">UVOKA Services</h1>
      <Updated />
      <p className={prose.p}>
        UVOKA is a LinkedIn personal branding agency in Hyderabad, India. We offer six services, which can be combined:
        LinkedIn personal branding for founders and executives, company branding, employee generated content (EGC),
        Instagram personal branding, organic lead generation and end-to-end distribution.
      </p>
      {SERVICES.map((s) => (
        <section key={s.slug} aria-labelledby={`h-${s.slug}`}>
          <h2 id={`h-${s.slug}`} className={prose.h2}>
            <a href={`/services/${s.slug}`} className="hover:underline">{s.name}</a>
          </h2>
          <p className={prose.p}>{s.description}</p>
          <p className={prose.p}>
            <a className={prose.a} href={`/services/${s.slug}`}>Learn more about {s.name}</a>
          </p>
        </section>
      ))}
      <h2 className={prose.h2}>How do UVOKA&apos;s packages compare?</h2>
      <PackagesTable />
      <ContactCta />
    </PageShell>
  )
}
