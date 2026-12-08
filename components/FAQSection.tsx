import { HelpCircle, ChevronDown } from "lucide-react"
import { FAQS, SITE_UPDATED } from "@/lib/site"

// Server-rendered with native <details>, so every answer is in the raw HTML for agents and crawlers.
export default function FAQSection() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100/80 dark:bg-purple-900/30 mb-6">
            <HelpCircle className="w-4 h-4 text-[#6c2c80] dark:text-purple-300" aria-hidden="true" />
            <span className="text-sm font-medium text-[#6c2c80] dark:text-purple-200">FAQ</span>
          </div>
          <h2 id="faq-heading" className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            What founders and executives usually ask us before they start.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, i) => (
            <details
              key={faq.q}
              open={i === 0}
              className="group rounded-2xl bg-white/90 dark:bg-gray-900/90 shadow-lg backdrop-blur-sm open:ring-1 open:ring-[#6c2c80]/30"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 [&::-webkit-details-marker]:hidden">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{faq.q}</h3>
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-[#6c2c80] transition-transform duration-300 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="px-6 pb-6 -mt-2 leading-relaxed text-gray-600 dark:text-gray-300">{faq.a}</p>
            </details>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
          Answers current as of <time dateTime={SITE_UPDATED}>{SITE_UPDATED}</time>.
        </p>
      </div>
    </section>
  )
}
