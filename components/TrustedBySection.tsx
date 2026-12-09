/* eslint-disable @next/next/no-img-element -- small local logo files; plain <img> avoids SVG restrictions in next/image */

// Official logo files live in /public/logos.
// dark: the official file is made for dark backgrounds (white text), so it sits on a dark tile.
type Brand = { name: string; logo: string; showName?: boolean; dark?: boolean; badge?: boolean }
// badge: a round logo, shown a little taller so it stays legible.

const GROUPS: { label: string; brands: Brand[] }[] = [
  {
    label: "Brands we've worked with",
    brands: [
      { name: "Essar Oil and Gas", logo: "/logos/essar.svg" },
      { name: "Voicing AI", logo: "/logos/voicing-ai.svg" },
      { name: "Enventure Holdings", logo: "/logos/enventure.png", dark: true },
      { name: "IIRIS Consulting", logo: "/logos/iiris.png" },
      // Paygent's official mark is an icon; their site sets the name beside it.
      { name: "Klay Preschools and Daycare", logo: "/logos/klay.png", badge: true },
      { name: "Paygent", logo: "/logos/paygent.webp", showName: true },
    ],
  },
  {
    label: "Our founders are backed by",
    brands: [
      { name: "Y Combinator", logo: "/logos/y-combinator.svg" },
      { name: "a16z", logo: "/logos/a16z.svg" },
      { name: "Sequoia", logo: "/logos/sequoia.svg" },
      { name: "Antler", logo: "/logos/antler.svg" },
      { name: "M12", logo: "/logos/m12.svg" },
    ],
  },
  {
    label: "Our CXOs lead at",
    brands: [
      { name: "Google", logo: "/logos/google.svg" },
      { name: "Microsoft", logo: "/logos/microsoft.svg" },
      { name: "Amazon", logo: "/logos/amazon.svg" },
      { name: "McKinsey & Company", logo: "/logos/mckinsey.svg" },
      { name: "Novartis", logo: "/logos/novartis.svg" },
      { name: "UnitedHealth Group", logo: "/logos/unitedhealth.svg" },
      { name: "Certara", logo: "/logos/certara.svg" },
      { name: "Cognizant", logo: "/logos/cognizant.svg" },
      { name: "Scholastic", logo: "/logos/scholastic.svg" },
      { name: "D. E. Shaw", logo: "/logos/de-shaw.svg" },
      { name: "ElevenLabs", logo: "/logos/elevenlabs.svg" },
    ],
  },
]

function Strip({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden || undefined}>
      {GROUPS.map((g) => (
        <li key={g.label} className="flex shrink-0 items-center gap-10">
          <span className="whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.14em] text-[#6c2c80] dark:text-purple-300">
            {g.label}:
          </span>
          {g.brands.map((b) => (
            <span key={b.name} className={`flex shrink-0 items-center gap-2 ${b.dark ? "rounded-md bg-[#141414] px-3 py-1" : ""}`}>
              <img
                src={b.logo}
                alt={hidden ? "" : b.name}
                decoding="async"
                className={`${b.dark ? "h-6" : b.badge ? "h-11 dark:brightness-0 dark:invert" : "h-7 dark:brightness-0 dark:invert"} w-auto max-w-[130px] object-contain`}
              />
              {b.showName && (
                <span className="text-lg font-semibold text-gray-500 dark:text-gray-300">{b.name}</span>
              )}
            </span>
          ))}
        </li>
      ))}
    </ul>
  )
}

// One line that moves continuously (transform only, pauses on hover, still for reduced motion).
export default function TrustedBySection() {
  return (
    <section aria-labelledby="trusted-heading" className="py-6 md:py-8">
      <h2 id="trusted-heading" className="px-4 text-center text-sm font-semibold text-gray-500 dark:text-gray-400 mb-5">
        Trusted by founders, CXOs and the companies they build
      </h2>
      <div className="logo-marquee-wrap overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="logo-marquee flex w-max">
          <Strip />
          <Strip hidden />
        </div>
      </div>
    </section>
  )
}
