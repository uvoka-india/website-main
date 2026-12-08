import Header from "@/components/Header"
import Footer from "@/components/Footer"
import { SITE_UPDATED } from "@/lib/site"

export const prose = {
  h2: "text-2xl sm:text-3xl font-bold text-[#6c2c80] dark:text-purple-200 mt-12 mb-4",
  h3: "text-xl font-semibold text-gray-900 dark:text-white mt-6 mb-2",
  p: "text-gray-700 dark:text-gray-300 leading-relaxed mb-4",
  ul: "list-disc pl-6 space-y-2 text-gray-700 dark:text-gray-300 mb-4",
  a: "text-[#6c2c80] dark:text-purple-300 underline-offset-2 hover:underline",
}

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-500 dark:text-gray-400">
      <ol className="flex flex-wrap gap-2">
        {items.map((it, i) => (
          <li key={it.path} className="flex gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i < items.length - 1 ? (
              <a href={it.path} className={prose.a}>
                {it.name}
              </a>
            ) : (
              <span aria-current="page">{it.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function Updated() {
  return (
    <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
      Last updated <time dateTime={SITE_UPDATED}>{SITE_UPDATED}</time>
    </p>
  )
}

export function ContactCta() {
  return (
    <section aria-labelledby="cta-heading" className="mt-14 rounded-2xl bg-gradient-to-br from-[#542267] to-[#6c2c80] p-8 text-white">
      <h2 id="cta-heading" className="text-2xl font-bold mb-2">
        How do I get started with UVOKA?
      </h2>
      <p className="text-purple-100 mb-4">
        Email <a className="underline" href="mailto:srihita@uvoka.co.in">srihita@uvoka.co.in</a>, call{" "}
        <a className="underline" href="tel:+917702141838">+91 77021 41838</a> or message{" "}
        <a className="underline" href="https://www.linkedin.com/company/uvoka/" target="_blank" rel="noopener noreferrer">
          UVOKA on LinkedIn
        </a>
        . We will set up an onboarding call.
      </p>
      <a href="/#contact-section" className="inline-flex rounded-full bg-white px-6 py-3 font-medium text-[#6c2c80] hover:bg-purple-50">
        Book an onboarding call
      </a>
    </section>
  )
}

export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="main" className="max-w-3xl mx-auto px-4 sm:px-6 pt-32 pb-20">
        <article>{children}</article>
      </main>
      <Footer />
    </>
  )
}
