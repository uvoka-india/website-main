/** @type {import('next').NextConfig} */

// Agents that ask for markdown (Accept: text/markdown) get a lean markdown version of the page.
// Markdown is generated from lib/site.ts by app/md/[[...path]]/route.ts.
const wantsMarkdown = [{ type: 'header', key: 'accept', value: '(.*)text/markdown(.*)' }]

const mdPages = ['/about', '/services', '/results', '/services/:slug']

const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/', has: wantsMarkdown, destination: '/md' },
        ...mdPages.map((p) => ({ source: p, has: wantsMarkdown, destination: `/md${p}` })),
        { source: '/index.md', destination: '/md' },
        { source: '/:page.md', destination: '/md/:page' },
        { source: '/services/:slug.md', destination: '/md/services/:slug' },
      ],
    }
  },
  async headers() {
    const linkTo = (md) => ({ key: 'Link', value: `<${md}>; rel="alternate"; type="text/markdown", </llms.txt>; rel="describedby"; type="text/plain"` })
    return [
      { source: '/', headers: [linkTo('/index.md'), { key: 'Vary', value: 'Accept' }] },
      ...['/about', '/services', '/results'].map((p) => ({
        source: p,
        headers: [linkTo(`${p}.md`), { key: 'Vary', value: 'Accept' }],
      })),
      {
        source: '/services/:slug',
        headers: [linkTo('/services/:slug.md'), { key: 'Vary', value: 'Accept' }],
      },
    ]
  },
}

export default nextConfig
