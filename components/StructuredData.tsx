import { FAQS, ORG, SERVICES, SITE_PUBLISHED, SITE_UPDATED, SITE_URL } from "@/lib/site"

const orgId = `${SITE_URL}/#organization`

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
            itemOffered: { "@type": "Service", name: s.name, description: s.description, provider: { "@id": orgId } },
          })),
        },
      },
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

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    dateModified: SITE_UPDATED,
    mainEntity: FAQS.map((f) => ({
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
