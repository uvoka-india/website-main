"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"

type CaseCard = {
  industry: string
  chip?: string
  metric: string
  label: string
  text: string
  image?: string
}

const CASES: CaseCard[] = [
  {
    industry: "Fintech founder · San Francisco",
    chip: "149 days · Nov 2025 – Mar 2026",
    metric: "1.36M",
    label: "LinkedIn impressions in 149 days",
    text: "How we took a San Francisco fintech founder from company reposts to 1.36M impressions, 2x reach in the first 30 days, and a Series B VC reaching out on his own in month 4.",
    image: "/results/fintech-1-36m.png",
  },
  {
    industry: "Voice AI founder · India",
    chip: "Impressions +194% vs prior 180 days",
    metric: "1.74M",
    label: "LinkedIn impressions in 180 days",
    text: "How we rebuilt a Voice AI founder's brand around enterprise buyers: nearly 3x the reach, 1.74M impressions, and inbound enterprise leads and demo requests.",
    image: "/results/voice-ai-1-74m.png",
  },
  {
    industry: "Education · coaching",
    metric: "Top 15%",
    label: "Favikon creator in India, in 3 months",
    text: "Chandrashekar D P, PhD, Edupreneur, Author and TEDx Speaker, was recognised as a Favikon Top 15% LinkedIn creator in India within three months.",
  },
  {
    industry: "Risk consulting",
    metric: "Fox Story India",
    label: "picked up her post",
    text: "Sagarika Chakraborty, CEO Gulf & India at IIRIS Consulting, got a defined positioning and content in her voice; one of her posts was picked up by Fox Story India.",
  },
  {
    industry: "Commercial real estate",
    metric: "Top Voice",
    label: "LinkedIn badge earned",
    text: "Rakeshkumar S Bhatia found a clear niche for his personal brand and earned the LinkedIn Top Voice badge.",
  },
]

const pad = (n: number) => String(n).padStart(2, "0")

export default function CaseStudyStrip() {
  const [active, setActive] = useState(0)
  const rowRef = useRef<HTMLDivElement>(null)
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    const row = rowRef.current
    const card = row?.children[active] as HTMLElement | undefined
    if (row && card && row.scrollWidth > row.clientWidth) {
      row.scrollTo({ left: card.offsetLeft - row.offsetLeft, behavior: "smooth" })
    }
  }, [active])
  const go = (d: number) => setActive((a) => (a + d + CASES.length) % CASES.length)

  return (
    <div className="relative left-1/2 -translate-x-1/2 w-[min(1200px,calc(100vw-32px))] my-10">
      <div className="flex flex-wrap items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#6C2C80]">Case studies</p>
          <p className="mt-2 text-4xl sm:text-5xl font-bold leading-tight text-gray-900 dark:text-white">
            Results That Speak
            <br />
            <em className="font-serif font-medium text-[#6C2C80] dark:text-purple-300">for Themselves</em>
          </p>
        </div>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous case study"
            className="w-12 h-12 rounded-full border border-purple-200 bg-white dark:bg-gray-900 dark:border-purple-800 grid place-items-center text-gray-900 dark:text-white hover:border-[#542267]"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <span className="text-2xl font-semibold text-[#6C2C80] dark:text-purple-300 tabular-nums">
            {pad(active + 1)} <span className="text-sm text-gray-400">/ {pad(CASES.length)}</span>
          </span>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next case study"
            className="w-12 h-12 rounded-full bg-[#542267] text-white grid place-items-center hover:bg-[#6C2C80]"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div ref={rowRef} className="flex flex-row gap-2 md:gap-3 h-[600px] md:h-[480px] overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-2 md:pb-0">
        {CASES.map((c, i) => {
          const open = i === active
          return open ? (
            <div
              key={c.metric}
              className="flex-none w-[68vw] max-w-[300px] md:max-w-none md:w-auto md:flex-1 min-w-0 snap-start rounded-3xl p-[1.5px] bg-gradient-to-br from-[#C9A3DD] via-[#F3E8FF] to-[#8E5BA8] shadow-[0_30px_60px_-30px_rgba(84,34,103,.35)]"
            >
              <div className="h-full rounded-[22px] bg-white dark:bg-gray-900 flex flex-col md:grid md:grid-cols-[1fr_minmax(0,46%)] gap-4 md:gap-6 p-4 sm:p-7">
                <div className="flex flex-col min-w-0">
                  <div className="flex flex-wrap gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-[#6C2C80] dark:text-purple-300 bg-purple-50 dark:bg-purple-950 border border-purple-200 dark:border-purple-800 px-3 py-1.5 rounded-full">
                      {c.industry}
                    </span>
                    {c.chip && (
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 px-3 py-1.5 rounded-full">
                        {c.chip}
                      </span>
                    )}
                  </div>
                  <div className="mt-5 md:mt-auto">
                    <p className="text-5xl sm:text-7xl font-extrabold tracking-tight leading-none bg-gradient-to-r from-[#2A0F36] to-[#8E3FA8] bg-clip-text text-transparent dark:from-purple-200 dark:to-purple-400">
                      {c.metric}
                    </p>
                    <p className="mt-2 md:mt-3 font-serif italic text-xl md:text-2xl text-[#6C2C80] dark:text-purple-300">{c.label}</p>
                  </div>
                  <p className="mt-3 md:mt-5 text-sm md:text-base leading-relaxed text-gray-800 dark:text-gray-300 max-w-md">{c.text}</p>
                </div>
                <div className="flex-1 min-h-0 md:min-h-[240px] rounded-2xl overflow-hidden border border-purple-100 dark:border-purple-900 bg-white">
                  {c.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={c.image}
                      alt={`LinkedIn analytics: ${c.metric} ${c.label}`}
                      className="w-full h-full object-contain p-2"
                    />
                  ) : (
                    <div className="w-full h-full md:min-h-[240px] bg-gradient-to-br from-[#6C2C80] to-[#2A0F36] grid place-items-center text-center p-6 text-white">
                      <div>
                        <p className="text-4xl font-bold">{c.metric}</p>
                        <p className="mt-2 font-serif italic text-purple-200">{c.label}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <button
              key={c.metric}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Open case study: ${c.metric} ${c.label}`}
              className={`relative overflow-hidden rounded-3xl border border-purple-300/60 dark:border-purple-800 bg-[#2A0F36] text-white text-left flex-none w-11 snap-start md:w-auto ${CASES.length > 5 ? "md:basis-[72px]" : "md:basis-[100px]"} md:shrink-0 hover:border-[#C9A3DD]`}
            >
              {c.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={c.image} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover opacity-40" />
              )}
              <span className="absolute inset-0 bg-gradient-to-b from-[#6C2C80]/70 via-[#3B1450]/80 to-[#2A0F36]" aria-hidden="true" />
              <span className="relative h-full flex flex-col items-center justify-between gap-4 py-4 md:py-5">
                <span className="text-[10px] md:text-xs font-bold bg-white/90 text-gray-900 rounded-full px-2 md:px-2.5 py-1">{pad(i + 1)}</span>
                <span className="flex items-center [writing-mode:vertical-rl] rotate-180 gap-3 md:gap-4 whitespace-nowrap min-h-0 overflow-hidden">
                  <span className="text-xl md:text-3xl font-extrabold">{c.metric}</span>
                  <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-widest opacity-85">{c.industry}</span>
                </span>
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
