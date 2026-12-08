/** @type {import('next').NextConfig} */

// Agents that ask for markdown (Accept: text/markdown) get a lean markdown version of the page.
const wantsMarkdown = [{ type: 'header', key: 'accept', value: '(.*)text/markdown(.*)' }]

const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/', has: wantsMarkdown, destination: '/index.md' },
        { source: '/about', has: wantsMarkdown, destination: '/about.md' },
      ],
    }
  },
  async headers() {
    const markdownHeaders = [
      { key: 'Content-Type', value: 'text/markdown; charset=utf-8' },
      { key: 'Vary', value: 'Accept' },
    ]
    return [
      {
        source: '/',
        headers: [
          {
            key: 'Link',
            value: '</index.md>; rel="alternate"; type="text/markdown", </llms.txt>; rel="describedby"; type="text/plain", </sitemap.xml>; rel="sitemap"',
          },
          { key: 'Vary', value: 'Accept' },
        ],
      },
      {
        source: '/about',
        headers: [
          { key: 'Link', value: '</about.md>; rel="alternate"; type="text/markdown"' },
          { key: 'Vary', value: 'Accept' },
        ],
      },
      { source: '/:path*.md', headers: markdownHeaders },
      { source: '/llms.txt', headers: [{ key: 'Content-Type', value: 'text/plain; charset=utf-8' }] },
    ]
  },
}

export default nextConfig
