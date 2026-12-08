import { markdownFor } from "@/lib/markdown"
import { SERVICES } from "@/lib/site"

// Markdown versions of every page. Reached via /index.md, /about.md, /services/<slug>.md
// or any page URL requested with "Accept: text/markdown" (see rewrites in next.config.mjs).
export const dynamic = "force-static"
export const dynamicParams = false

export function generateStaticParams() {
  return [
    { path: [] },
    { path: ["about"] },
    { path: ["services"] },
    { path: ["results"] },
    ...SERVICES.map((s) => ({ path: ["services", s.slug] })),
  ]
}

export async function GET(_req: Request, { params }: { params: Promise<{ path?: string[] }> }) {
  const { path = [] } = await params
  const md = markdownFor(path.join("/"))
  if (!md) return new Response("Not found", { status: 404 })
  return new Response(md, { headers: { "Content-Type": "text/markdown; charset=utf-8", Vary: "Accept" } })
}
