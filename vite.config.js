import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// '/' for local dev & root-domain hosts (Railway). Set VITE_BASE_PATH=/pizza-venue/ for a Pages sub-path.
const base = process.env.VITE_BASE_PATH ?? '/'

// Public address of the site, no trailing slash. It feeds the canonical URL, the share-preview
// tags, the schema, robots.txt and sitemap.xml. Set VITE_SITE_URL when the site moves to its domain.
const siteUrl = (process.env.VITE_SITE_URL ?? 'https://boogeycodes.github.io/grillx-v2').replace(/\/+$/, '')

// AI model-training crawlers. Search engines and AI search/citation bots stay allowed.
const TRAINING_BOTS = [
  'GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended', 'CCBot', 'Bytespider',
  'Meta-ExternalAgent', 'Amazonbot', 'cohere-ai', 'Diffbot', 'AI2Bot', 'Omgilibot', 'ImagesiftBot',
]

function seoFiles() {
  return {
    name: 'grillx-seo-files',
    transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', siteUrl),
    generateBundle() {
      const robots = [
        '# AI training crawlers: not allowed',
        ...TRAINING_BOTS.map((b) => `User-agent: ${b}`),
        'Disallow: /',
        '',
        '# Everyone else, search engines included',
        'User-agent: *',
        'Allow: /',
        '',
        `Sitemap: ${siteUrl}/sitemap.xml`,
        '',
      ].join('\n')
      // Pages are hash routes (/#/menu), which search engines fold into the home URL,
      // so the home page is the only address to list.
      const sitemap = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        `  <url><loc>${siteUrl}/</loc></url>`,
        '</urlset>',
        '',
      ].join('\n')
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap })
    },
  }
}

export default defineConfig({
  base,
  plugins: [react(), seoFiles()],
})
