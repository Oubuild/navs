<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import { getStack } from '~/data/navs'
import NavsList from '~/components/Navs/NavsList.vue'
import NavsTabs from '~/components/Navs/NavsTabs.vue'

const route = useRoute()
const stack = computed(() => getStack(route.meta.id as string))

// 每个技术栈页面独立的标题与描述，利于搜索收录
useHead(() => ({
  title: stack.value ? `${stack.value.title} - RYANUO 导航` : 'RYANUO 导航',
  meta: [
    {
      name: 'description',
      content: stack.value?.desc || 'RYANUO 的技术导航，收录常用开发网站、工具、框架及技术资源，持续更新中。',
    },
  ],
}))
</script>

<template>
  <div v-if="stack">
    <h1 class="sr-only">{{ stack.title }} - RYANUO 导航</h1>
    <NavsTabs />
    <NavsList :groups="stack.groups" />
  </div>
</template>
