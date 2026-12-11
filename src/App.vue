<script setup lang="ts">
import { useHead } from '@unhead/vue'
import NavBar from '~/components/Headers/NavBar.vue'

// 全站分享元数据（OG / Twitter Card）；图片为 1200x630 站点分享图
useHead({
  meta: [
    { property: 'og:type', content: 'website' },
    { property: 'og:title', content: 'RYANUO 导航' },
    { property: 'og:description', content: 'RYANUO 的技术导航，收录常用开发网站、工具、框架及技术资源，持续更新中。' },
    { property: 'og:url', content: 'https://navs.ryanuo.cc/' },
    { property: 'og:image', content: 'https://navs.ryanuo.cc/og-image.png' },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: 'RYANUO 导航 - 常用开发网站与工具资源' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: 'RYANUO 导航' },
    { name: 'twitter:description', content: 'RYANUO 的技术导航，收录常用开发网站、工具、框架及技术资源，持续更新中。' },
    { name: 'twitter:image', content: 'https://navs.ryanuo.cc/og-image.png' },
  ],
})
</script>

<template>
  <NavBar />
  <main class="of-x-hidden px-7 py-10">
    <div class="mx-auto max-w-300 at-lg:max-w-212">
      <RouterView />
    </div>
  </main>
  <footer class="px-7 pb-10">
    <div class="nav-footer mx-auto max-w-300 at-lg:max-w-212">
      想收录新站点？欢迎提交
      <a
        class="border-b border-slate-300"
        href="https://github.com/Oubuild/navs/issues/new"
        target="_blank"
        rel="noopener noreferrer"
      ><i align-mid text-xs />issue。</a>
    </div>
    <div class="site-footer mx-auto max-w-300 at-lg:max-w-212">
      <span>© {{ new Date().getFullYear() }} RYANUO</span>
      <a href="https://ryanuo.cc" target="_blank" rel="noopener noreferrer">ryanuo.cc</a>
    </div>
  </footer>
</template>

<style scoped>
.nav-footer {
  margin-top: 32px;
  font-size: 14px;
  color: #6b7280;
}

.site-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid rgba(125, 125, 125, 0.2);
  font-size: 13px;
  color: #6b7280;
}

.site-footer a {
  color: inherit;
}
</style>
