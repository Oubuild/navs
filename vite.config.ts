import { readFileSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import Vue from '@vitejs/plugin-vue'
import UnoCSS from 'unocss/vite'
import YAML from 'unplugin-yaml/vite'
import { parse } from 'yaml'

// 技术栈清单是唯一入口：SSG 需要按它把每个技术栈预渲染成静态 HTML
const stackIds: string[] = parse(
  readFileSync(new URL('./data/_index.yaml', import.meta.url), 'utf-8'),
).stacks

export default defineConfig({
  // GitHub Pages 部署在 /navs/ 子路径下时，由 APP_BASE_PATH 指定
  base: process.env.APP_BASE_PATH || '/',

  // 站点绝对地址，canonical / og:url / sitemap 都用它，部署时可用 SITE_URL 覆盖
  define: {
    __SITE_URL__: JSON.stringify((process.env.SITE_URL || 'https://navs.ryanuo.cc').replace(/\/$/, '')),
  },

  resolve: {
    alias: [{ find: '~/', replacement: `${fileURLToPath(new URL('./src', import.meta.url))}/` }],
  },

  plugins: [
    Vue(),
    UnoCSS(),
    YAML(),
  ],

  ssgOptions: {
    formatting: 'minify',
    // nested: /common -> /common/index.html，纯静态托管无需 SPA fallback
    dirStyle: 'nested',
    includedRoutes: paths => Array.from(new Set([
      // 过滤掉通配路由，避免生成 :pathMatch(.*)* 这种字面目录
      ...paths.filter(path => !path.includes(':pathMatch')),
      ...stackIds.map(id => `/${id}`),
    ])),
  },
})
