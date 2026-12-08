"use client"

import { useEffect, useRef } from "react"
import { Phone, X } from "lucide-react"

const TEL = "tel:+917702141838"

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

// Floating "Let's talk" button on every page. Native <details> does the toggling;
// the effect only closes it on an outside click or Escape.
export default function CallToggle() {
  const ref = useRef<HTMLDetailsElement>(null)

  useEffect(() => {
    const close = (e: MouseEvent | KeyboardEvent) => {
      const el = ref.current
      if (!el?.open) return
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !el.contains(e.target as Node)) el.open = false
    }
    document.addEventListener("click", close)
    document.addEventListener("keydown", close)
    return () => {
      document.removeEventListener("click", close)
      document.removeEventListener("keydown", close)
    }
  }, [])

  const track = () => window.gtag?.("event", "click_call", { location: "lets_talk_toggle" })

  return (
    <details ref={ref} className="group fixed bottom-5 right-5 z-50 sm:bottom-6 sm:right-6">
      <summary
        aria-label="Let's talk: call UVOKA"
        className="flex cursor-pointer list-none items-center gap-2.5 rounded-full bg-[#542267] py-2.5 pl-2.5 pr-5 font-semibold text-white shadow-[0_14px_40px_rgba(84,34,103,0.30)] transition-transform hover:-translate-y-0.5 hover:bg-[#432052] [&::-webkit-details-marker]:hidden"
      >
        <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15">
          <Phone className="h-[18px] w-[18px] group-open:hidden" aria-hidden="true" />
          <X className="hidden h-[18px] w-[18px] group-open:block" aria-hidden="true" />
        </span>
        <span className="group-open:hidden">Let&apos;s talk</span>
        <span className="hidden group-open:inline">Close</span>
      </summary>

      <div className="absolute bottom-[calc(100%+12px)] right-0 w-[min(320px,calc(100vw-40px))] rounded-2xl border border-purple-200 bg-white p-5 text-left shadow-[0_14px_40px_rgba(84,34,103,0.28)] dark:border-purple-900 dark:bg-gray-900">
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#6c2c80] dark:text-purple-300">Let&apos;s talk</p>
        <p className="mt-2 text-base font-semibold leading-snug text-gray-900 dark:text-white">
          Speak to an expert directly about your personal brand
        </p>
        <a
          href={TEL}
          onClick={track}
          className="mt-3 block text-2xl font-bold tracking-tight text-gray-900 hover:text-[#542267] dark:text-white dark:hover:text-purple-200"
        >
          +91 77021 41838
        </a>
        <a
          href={TEL}
          onClick={track}
          className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-[#542267] py-3 font-semibold text-white transition-colors hover:bg-[#432052]"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call now
        </a>
        <a
          href="mailto:srihita@uvoka.co.in"
          className="mt-3 block text-center text-sm text-[#542267] hover:underline dark:text-purple-300"
        >
          or email srihita@uvoka.co.in
        </a>
      </div>
    </details>
  )
}
