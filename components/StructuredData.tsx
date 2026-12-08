import { FAQS, ORG, PRESS, SERVICES, SITE_PUBLISHED, SITE_UPDATED, SITE_URL, type Service } from "@/lib/site"

const orgId = `${SITE_URL}/#organization`

function serviceNode(s: Service) {
  return {
    "@type": "Service",
    "@id": `${SITE_URL}/services/${s.slug}#service`,
    name: s.name,
    serviceType: s.name,
    description: s.description,
    url: `${SITE_URL}/services/${s.slug}`,
    provider: { "@id": orgId },
    areaServed: "Worldwide",
    audience: { "@type": "Audience", audienceType: s.forWho.join("; ") },
  }
}

export function serviceJsonLd(s: Service) {
  return { "@context": "https://schema.org", ...serviceNode(s) }
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path}`,
    })),
  }
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": orgId,
        name: ORG.name,
        legalName: ORG.legalName,
        url: `${SITE_URL}/`,
        logo: ORG.logo,
        image: ORG.image,
        description: ORG.description,
        email: ORG.email,
        telephone: ORG.telephone,
        priceRange: "Contact for quote",
        address: {
          "@type": "PostalAddress",
          addressLocality: ORG.city,
          addressRegion: ORG.region,
          addressCountry: ORG.country,
        },
        areaServed: "Worldwide",
        founder: {
          "@type": "Person",
          name: ORG.founder.name,
          jobTitle: ORG.founder.jobTitle,
          alumniOf: ORG.founder.alumniOf,
          sameAs: [ORG.founder.linkedin],
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          email: ORG.email,
          telephone: ORG.telephone,
          areaServed: "Worldwide",
          availableLanguage: ["English"],
        },
        sameAs: [ORG.linkedin],
        knowsAbout: [
          "LinkedIn personal branding",
          "LinkedIn ghostwriting",
          "Company branding",
          "Employee generated content",
          "Thought leadership",
          "B2B lead generation",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "UVOKA services",
          itemListElement: SERVICES.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@id": `${SITE_URL}/services/${s.slug}#service` },
          })),
        },
        subjectOf: PRESS.map((p) => ({
          "@type": "NewsArticle",
          headline: p.title,
          url: p.url,
          publisher: { "@type": "Organization", name: p.outlet },
          ...(p.date ? { datePublished: p.date } : {}),
        })),
      },
      ...SERVICES.map((s) => serviceNode(s)),
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: ORG.name,
        publisher: { "@id": orgId },
        inLanguage: "en",
        datePublished: SITE_PUBLISHED,
        dateModified: SITE_UPDATED,
      },
    ],
  }
}

export function faqJsonLd(faqs: { q: string; a: string }[] = FAQS) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    dateModified: SITE_UPDATED,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  }
}

export function webPageJsonLd(path: string, name: string, type: string = "WebPage") {
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${SITE_URL}${path}#webpage`,
    url: `${SITE_URL}${path}`,
    name,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": orgId },
    datePublished: SITE_PUBLISHED,
    dateModified: SITE_UPDATED,
  }
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  )
}
