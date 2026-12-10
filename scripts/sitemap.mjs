// 生成 sitemap.xml 和 robots.txt
// 域名通过 SITE_URL 环境变量指定，默认与 GitHub Pages 实际地址一致
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { parse } from 'yaml'

const SITE_URL = (process.env.SITE_URL || 'https://oubuild.github.io/navs').replace(/\/$/, '')
const DIST = resolve(process.cwd(), 'dist')

const { stacks } = parse(readFileSync(resolve(process.cwd(), 'data/_index.yaml'), 'utf-8'))

const urls = [
  { loc: `${SITE_URL}/`, priority: '1.0' },
  ...stacks.map(id => ({ loc: `${SITE_URL}/${id}`, priority: '0.8' })),
]

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>
    <loc>${u.loc}</loc>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>
`

writeFileSync(resolve(DIST, 'sitemap.xml'), sitemap)
writeFileSync(resolve(DIST, 'robots.txt'), `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`)

console.log(`[sitemap] ${urls.length} 个 URL -> ${SITE_URL}`)
