import type { Metadata } from "next"
import PageShell, { Breadcrumbs, ContactCta, Updated, prose } from "@/components/PageShell"
import { JsonLd, breadcrumbJsonLd, webPageJsonLd } from "@/components/StructuredData"
import CaseStudyStrip from "@/components/CaseStudyStrip"
import { CASE_STUDIES, FAVIKON_RANKINGS, PRESS, STATS } from "@/lib/site"

export const metadata: Metadata = {
  title: "UVOKA Results and Case Studies: 100M+ Organic LinkedIn Views, Favikon Top 6% Creators | UVOKA",
  description:
    "Results from UVOKA's LinkedIn personal branding clients: 100M+ organic views, 500% average increase in impressions, 20+ media features, a LinkedIn Top Voice badge and Favikon Top 6% creators in India and the UAE.",
  alternates: { canonical: "/results", types: { "text/markdown": "/results.md" } },
}

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Results", path: "/results" },
]

export default function ResultsPage() {
  return (
    <PageShell>
      <JsonLd data={webPageJsonLd("/results", "UVOKA results and case studies")} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs items={crumbs} />
      <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white mb-6">
        UVOKA Results and Case Studies
      </h1>
      <Updated />

      <h2 className={prose.h2}>What results does UVOKA deliver for clients?</h2>
      <p className={prose.p}>
        UVOKA, a LinkedIn personal branding agency based in Hyderabad, India, has worked with 200+ founders, executives
        and professionals across India, the USA, the UAE and Africa. Together, their content has generated more than 100 million organic views
        without paid ads, an average 500% increase in impressions and 20+ media features. Clients have been ranked among
        the Favikon Top 6% of LinkedIn creators in India and the UAE, one client earned the LinkedIn Top Voice badge, and
        client posts have been picked up by Fox Story India. UVOKA guarantees a 100% increase in LinkedIn profile
        impressions within 30 days.
      </p>

      <div className="overflow-x-auto mb-4">
        <table className="w-full text-left text-sm text-gray-700 dark:text-gray-300 border-collapse">
          <caption className="sr-only">UVOKA results at a glance</caption>
          <thead>
            <tr className="border-b border-purple-200 dark:border-purple-800">
              <th scope="col" className="py-3 pr-4 font-semibold text-gray-900 dark:text-white">Metric</th>
              <th scope="col" className="py-3 pr-4 font-semibold text-gray-900 dark:text-white">Result</th>
            </tr>
          </thead>
          <tbody>
            {STATS.map((s) => (
              <tr key={s.label} className="border-b border-purple-100 dark:border-purple-900">
                <th scope="row" className="py-3 pr-4 font-medium capitalize">{s.label}</th>
                <td className="py-3 pr-4">{s.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className={prose.h2}>Client case studies</h2>
      <CaseStudyStrip />
      {CASE_STUDIES.map((c) => (
        <section key={c.name} aria-label={c.name} className="mb-8">
          <h3 className={prose.h3}>
            {c.name}, {c.role}
          </h3>
          <ul className={prose.ul}>
            <li>
              <strong>Challenge:</strong> {c.challenge}
            </li>
            <li>
              <strong>Result:</strong> {c.result}
            </li>
          </ul>
          <blockquote className="border-l-4 border-[#6c2c80] pl-4 italic text-gray-700 dark:text-gray-300">
            &ldquo;{c.quote}&rdquo; <span className="not-italic">— {c.name}</span>
          </blockquote>
        </section>
      ))}

      <h2 className={prose.h2}>Where have UVOKA clients ranked on Favikon?</h2>
      <p className={prose.p}>
        Favikon ranks LinkedIn creators by country. UVOKA clients have reached these rankings:
      </p>
      <ul className={prose.ul}>
        {FAVIKON_RANKINGS.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>

      <h2 className={prose.h2}>Where has UVOKA been featured?</h2>
      <ul className={prose.ul}>
        {PRESS.map((p) => (
          <li key={p.url}>
            <strong>{p.outlet}</strong>:{" "}
            <a className={prose.a} href={p.url} target="_blank" rel="noopener noreferrer">
              {p.title}
            </a>
          </li>
        ))}
      </ul>

      <ContactCta />
    </PageShell>
  )
}
