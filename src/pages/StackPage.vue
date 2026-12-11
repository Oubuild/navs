<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import { getStack } from '~/data/navs'
import { slug } from '~/utils'
import NavsList from '~/components/Navs/NavsList.vue'
import NavsTabs from '~/components/Navs/NavsTabs.vue'

const route = useRoute()
const stack = computed(() => getStack(route.meta.id as string))

// 站点绝对地址，用于 canonical 与 og:url
const siteUrl = __SITE_URL__
const canonicalUrl = computed(() => stack.value ? `${siteUrl}/${stack.value.id}` : siteUrl)

// 每个技术栈页面独立的标题与描述，利于搜索收录
useHead(() => ({
  title: stack.value ? `${stack.value.title} - RYANUO 导航` : 'RYANUO 导航',
  // 根路径 / 渲染的就是第一个技术栈，canonical 统一指向它，避免 / 与 /common 内容重复
  link: [{ rel: 'canonical', href: canonicalUrl.value }],
  meta: [
    {
      name: 'description',
      content: stack.value?.desc || 'RYANUO 的技术导航，收录常用开发网站、工具、框架及技术资源，持续更新中。',
    },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: 'RYANUO 导航' },
    { property: 'og:title', content: stack.value ? `${stack.value.title} - RYANUO 导航` : 'RYANUO 导航' },
    { property: 'og:description', content: stack.value?.desc || 'RYANUO 的技术导航，收录常用开发网站、工具、框架及技术资源，持续更新中。' },
    { property: 'og:url', content: canonicalUrl.value },
    { name: 'twitter:card', content: 'summary' },
  ],
}))
</script>

<template>
  <div v-if="stack">
    <h1 class="sr-only">{{ stack.title }} - RYANUO 导航</h1>
    <NavsTabs />
    <div v-if="stack.sections?.length" class="mx-auto max-w-300 at-lg:max-w-212">
      <h1 class="mb-8 text-2xl font-semibold text-gray-900 dark:text-gray-100">
        {{ stack.title }}
      </h1>
      <NavsList :groups="[]" class="mb-2" />
      <section v-for="section in stack.sections" :key="section.title" class="mb-10 last:mb-0">
        <h2 class="mb-5 text-xl font-semibold text-gray-900 dark:text-gray-100">
          <span class="mr-2 text-sm font-normal text-gray-400">{{ section.no }}.</span>
          {{ section.title }}
        </h2>
        <NavsList :groups="section.groups" :show-recent="false" />
      </section>
    </div>
    <template v-else>
      <!-- 其他技术栈保留原来的分类跳转 -->
      <nav class="group-nav mx-auto mb-6 max-w-300 at-lg:max-w-212 text-gray-500 dark:text-gray-400">
        <a
          v-for="group in stack.groups"
          :key="group.title"
          :href="`#${slug(group.title)}`"
        >{{ group.title }}</a>
      </nav>
      <NavsList :groups="stack.groups" />
    </template>
  </div>
</template>

<style scoped>
.group-nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  font-size: 0.875rem;
}

.group-nav a:not(:last-child)::after {
  content: '·';
  margin-left: 0.75rem;
  opacity: 0.5;
}

.group-nav a:hover {
  color: var(--c-hover-color);
}

.group-nav a {
  color: inherit;
}
</style>
