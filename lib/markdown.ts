import {
  ADD_ONS, CASE_STUDIES, FAQS, FAVIKON_RANKINGS, ORG, PACKAGES, PRESS, PROCESS, SERVICES, SITE_UPDATED, SITE_URL,
  STATS, TEAM, serviceFaqs, type Service,
} from "@/lib/site"

const front = (title: string, path: string) =>
  `---\ntitle: ${title}\nurl: ${SITE_URL}${path}\nupdated: ${SITE_UPDATED}\n---\n\n`

const contact = `## Contact\n\n- Email: ${ORG.email}\n- Phone: +91 77021 41838\n- LinkedIn: ${ORG.linkedin}\n- Location: Hyderabad, India\n`

const packagesTable = () =>
  `| Package | Includes |\n|---|---|\n` +
  PACKAGES.map((p) => `| ${p.name} (${p.tier}) | ${p.includes.join(", ")} |`).join("\n") +
  `\n\nAdd-ons: ${ADD_ONS.join(", ").toLowerCase()}. All packages include personalized strategy and dedicated support. Pricing is quoted on request.\n`

const processList = () => PROCESS.map((s, i) => `${i + 1}. **${s.title}**: ${s.text}`).join("\n") + "\n"

const faqMd = (faqs: { q: string; a: string }[]) => faqs.map((f) => `### ${f.q}\n\n${f.a}\n`).join("\n")

const statsList = () => STATS.map((s) => `- ${"text" in s ? s.text : `${s.value} ${s.label}`}`).join("\n") + "\n"

export function homeMd() {
  return (
    front("UVOKA - LinkedIn Personal Branding Agency", "/") +
    `# UVOKA: LinkedIn Personal Branding Agency\n\n${ORG.description}\n\n${statsList()}\n` +
    `## Services\n\n` +
    SERVICES.map((s) => `- **[${s.name}](${SITE_URL}/services/${s.slug})**: ${s.description}`).join("\n") +
    `\n\n## Packages\n\n${packagesTable()}\n## Process\n\n${processList()}\n` +
    `## Results\n\nClients ranked on Favikon: ${FAVIKON_RANKINGS.join("; ")}. Featured in: ${PRESS.map((p) => p.outlet).join(", ")}. Case studies: ${SITE_URL}/results\n\n` +
    `## About\n\nFounded by ${ORG.founder.name}, a graduate of the ${ORG.founder.alumniOf} (ISB). More: ${SITE_URL}/about\n\n` +
    `## FAQ\n\n${faqMd(FAQS)}\n${contact}`
  )
}

export function aboutMd() {
  return (
    front("About UVOKA", "/about") +
    `# About UVOKA\n\n${ORG.description}\n\n` +
    `## Who we work with\n\nC-level executives at Big4 firms, MBB consultants, chartered accountants, lawyers, VCs and founders, across fintech, risk management, real estate and B2B SaaS.\n\n` +
    `## Where we operate\n\nHeadquartered in Hyderabad, India; we work remotely with clients in India, the USA, the UAE and Africa.\n\n` +
    `## Results\n\n${statsList()}\n` +
    `## Team\n\n` + TEAM.map((m) => `- ${m.name}, ${m.role}: ${m.linkedin}`).join("\n") + `\n\n${contact}`
  )
}

export function servicesMd() {
  return (
    front("UVOKA Services", "/services") +
    `# UVOKA Services\n\n` +
    SERVICES.map((s) => `## ${s.name}\n\n${s.description}\n\nDetails: ${SITE_URL}/services/${s.slug}\n`).join("\n") +
    `\n## Packages\n\n${packagesTable()}\n${contact}`
  )
}

export function serviceMd(s: Service) {
  return (
    front(s.headline, `/services/${s.slug}`) +
    `# ${s.headline}\n\n## What is it?\n\n${s.intro}\n\n` +
    `## Who is it for?\n\n${s.forWho.map((x) => `- ${x}`).join("\n")}\n\n` +
    `## What is included?\n\n${s.includes.map((x) => `- ${x}`).join("\n")}\n\n` +
    `## Results\n\n${s.outcomes.map((x) => `- ${x}`).join("\n")}\n${statsList()}\n` +
    `## Process\n\n${processList()}\n## Packages\n\n${packagesTable()}\n## FAQ\n\n${faqMd(serviceFaqs(s))}\n${contact}`
  )
}

export function resultsMd() {
  return (
    front("UVOKA Results and Case Studies", "/results") +
    `# UVOKA Results and Case Studies\n\n${statsList()}\n## Case studies\n\n` +
    CASE_STUDIES.map(
      (c) => `### ${c.name}, ${c.role}\n\n- Challenge: ${c.challenge}\n- Result: ${c.result}\n\n> ${c.quote}\n`,
    ).join("\n") +
    `\n## Favikon rankings of UVOKA clients\n\n${FAVIKON_RANKINGS.map((r) => `- ${r}`).join("\n")}\n\n` +
    `## Press\n\n${PRESS.map((p) => `- ${p.outlet}: [${p.title}](${p.url})`).join("\n")}\n\n${contact}`
  )
}

export function markdownFor(path: string): string | null {
  if (path === "" || path === "index") return homeMd()
  if (path === "about") return aboutMd()
  if (path === "services") return servicesMd()
  if (path === "results") return resultsMd()
  const m = path.match(/^services\/([a-z0-9-]+)$/)
  if (m) {
    const s = SERVICES.find((x) => x.slug === m[1])
    return s ? serviceMd(s) : null
  }
  return null
}

export function llmsTxt() {
  return (
    `# UVOKA\n\n> ${ORG.description} UVOKA has served 200+ clients in India, the USA, the UAE and Africa, generated 100M+ organic views and guarantees a 100% increase in LinkedIn profile impressions within 30 days.\n\n` +
    `Contact: ${ORG.email} · +91 77021 41838 · ${ORG.linkedin}\nLast updated: ${SITE_UPDATED}\n\n` +
    `## Key pages\n` +
    `- [Home](${SITE_URL}/): Overview, packages, process, results, team and FAQ ([markdown](${SITE_URL}/index.md))\n` +
    `- [About UVOKA](${SITE_URL}/about): Who we are, who we work with, where we operate ([markdown](${SITE_URL}/about.md))\n` +
    `- [Services](${SITE_URL}/services): All services and a package comparison ([markdown](${SITE_URL}/services.md))\n` +
    `- [Results and case studies](${SITE_URL}/results): Client outcomes, Favikon rankings and press ([markdown](${SITE_URL}/results.md))\n` +
    `- [Full content for LLMs](${SITE_URL}/llms-full.txt): Every page in one markdown file\n\n` +
    `## Services\n` +
    SERVICES.map((s) => `- [${s.name}](${SITE_URL}/services/${s.slug}): ${s.description} ([markdown](${SITE_URL}/services/${s.slug}.md))`).join("\n") +
    `\n\n## Optional\n- [Privacy Policy](${SITE_URL}/privacy-policy)\n- [Terms of Service](${SITE_URL}/terms-of-service)\n`
  )
}

export function llmsFullTxt() {
  return [homeMd(), aboutMd(), servicesMd(), ...SERVICES.map(serviceMd), resultsMd()].join("\n\n---\n\n")
}
