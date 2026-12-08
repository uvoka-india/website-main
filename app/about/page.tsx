import type { Metadata } from "next"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import { JsonLd, webPageJsonLd } from "@/components/StructuredData"
import { FAQS, ORG, SERVICES, SITE_UPDATED, TEAM } from "@/lib/site"

export const metadata: Metadata = {
  title: "About UVOKA | LinkedIn Personal Branding Agency in Hyderabad, India",
  description:
    "UVOKA is a LinkedIn personal branding agency in Hyderabad, India, founded by an ISB alumnus. We build LinkedIn brands for founders, executives, professionals and companies in India, the USA, the UAE and Africa.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About UVOKA",
    description:
      "LinkedIn personal branding agency in Hyderabad, India. 200+ clients across India, the USA, the UAE and Africa, 100M+ organic views.",
    url: "/about",
    type: "website",
    images: ["/homepage.png"],
  },
}

const team = TEAM

const h2 = "text-2xl sm:text-3xl font-bold text-[#6c2c80] dark:text-purple-200 mt-12 mb-4"
const p = "text-gray-700 dark:text-gray-300 leading-relaxed mb-4"

export default function AboutPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd("/about", "About UVOKA", "AboutPage")} />
      <Header />
      <main id="main" className="max-w-3xl mx-auto px-4 sm:px-6 pt-32 pb-20">
        <article>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white mb-6">About UVOKA</h1>
          <p className="text-xl text-gray-700 dark:text-gray-200 leading-relaxed mb-6">
            UVOKA is a LinkedIn personal branding agency based in Hyderabad, India. We help founders, executives,
            professionals and companies build LinkedIn presences that lead, influence and last.
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
            Last updated <time dateTime={SITE_UPDATED}>{SITE_UPDATED}</time>
          </p>

          <h2 className={h2}>What we do</h2>
          <p className={p}>
            We run your LinkedIn presence end to end: profile optimization, content strategy, ghostwritten posts,
            design, community building, outreach and weekly reporting. Clients spend about 15-20 minutes a week
            approving content.
          </p>
          <ul className="space-y-3 mb-4">
            {SERVICES.map((s) => (
              <li key={s.name} className="text-gray-700 dark:text-gray-300">
                <strong className="text-gray-900 dark:text-white">{s.name}:</strong> {s.description}
              </li>
            ))}
          </ul>

          <h2 className={h2}>Who we work with</h2>
          <p className={p}>
            Our clients range from C-level executives at Big4 firms and MBB consultants to chartered accountants,
            lawyers, VCs and founders, across fintech, risk management, real estate and B2B SaaS.
          </p>

          <h2 className={h2}>Where we operate</h2>
          <p className={p}>
            UVOKA is headquartered in {ORG.city}, India, and works remotely with clients in India, the USA, the UAE and Africa.
          </p>

          <h2 className={h2}>Results</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-700 dark:text-gray-300 mb-4">
            <li>200+ clients served</li>
            <li>100 million+ organic LinkedIn views generated for clients</li>
            <li>Clients in India, the USA, the UAE and Africa</li>
            <li>Guarantee: a 100% increase in LinkedIn profile impressions within 30 days</li>
          </ul>

          <h2 className={h2}>Our story</h2>
          <p className={p}>
            UVOKA was born from the belief that credibility deserves visibility, and that the right brand can open
            doors no résumé ever will. It was founded by {ORG.founder.name}, a graduate of the {ORG.founder.alumniOf}.
          </p>

          <h2 className={h2}>Team</h2>
          <ul className="space-y-2 mb-4">
            {team.map((m) => (
              <li key={m.name} className="text-gray-700 dark:text-gray-300">
                <a href={m.linkedin} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#6c2c80] dark:text-purple-300 hover:underline">
                  {m.name}
                </a>
                , {m.role}
              </li>
            ))}
          </ul>

          <h2 className={h2}>Contact</h2>
          <address className="not-italic text-gray-700 dark:text-gray-300 space-y-1">
            <p>
              Email: <a className="text-[#6c2c80] dark:text-purple-300 hover:underline" href={`mailto:${ORG.email}`}>{ORG.email}</a>
            </p>
            <p>
              Phone: <a className="text-[#6c2c80] dark:text-purple-300 hover:underline" href="tel:+917702141838">+91 77021 41838</a>
            </p>
            <p>
              LinkedIn: <a className="text-[#6c2c80] dark:text-purple-300 hover:underline" href={ORG.linkedin} target="_blank" rel="noopener noreferrer">linkedin.com/company/uvoka</a>
            </p>
            <p>Location: Hyderabad, Telangana, India</p>
          </address>

          <h2 className={h2}>Common questions</h2>
          <p className={p}>
            See the <a href="/#faq" className="text-[#6c2c80] dark:text-purple-300 hover:underline">FAQ</a> for answers
            to {FAQS.length} questions clients ask most, including our process, packages and guarantee.
          </p>
        </article>
      </main>
      <Footer />
    </>
  )
}
