"use client"

import { Zap, Rocket } from "lucide-react"
import CaseStudyStrip from "@/components/CaseStudyStrip"

export default function ResultsSection() {
  return (
    <section id="results-section" className="py-8 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <CaseStudyStrip />

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <a
            href="#contact-section"
            className="inline-flex items-center gap-3 bg-[#6c2c80] text-white px-6 py-3 rounded-full text-base font-semibold hover:scale-105 transition-transform duration-300 cursor-pointer shadow-lg hover:shadow-xl"
          >
            <Zap className="h-4 w-4" />
            Ready to Transform Your LinkedIn?
            <Rocket className="h-4 w-4" />
          </a>
          <a
            href="/results"
            className="ml-4 inline-flex items-center px-6 py-3 rounded-full border border-[#6c2c80] text-[#6c2c80] dark:text-purple-200 dark:border-purple-300 font-semibold hover:bg-[#6c2c80]/10 transition-colors"
          >
            See client results and case studies
          </a>
        </div>
      </div>
    </section>
  )
}
