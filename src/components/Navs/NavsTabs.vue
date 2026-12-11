<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import { stacks } from '~/data/navs'

const route = useRoute()
// 用 params.id 而不是 route.path：带尾斜杠的地址（/common/）会让 route.path 对不上，
// GitHub Pages 这种托管方式正好会 301 到带斜杠的路径
const currentId = computed(() => (route.meta.id as string) || (route.params.id as string) || '')
// 胶囊按钮，样式对齐主页 posts 页面的分类切换
const inactiveStyle = 'bg-gray-100 text-gray-800 border-gray-200 hover:bg-gray-200 dark:bg-transparent dark:text-gray-300 dark:border-gray-700 dark:hover:bg-gray-800'
const activeStyle = 'bg-gray-900 text-white! hover:text-white! border-gray-900'
</script>

<template>
  <div class="tabs m-auto mb-8 max-w-300 select-none at-lg:max-w-212 animate-none! op100!">
    <div class="category-strip flex items-center">
      <RouterLink
        v-for="stack in stacks"
        :key="stack.id"
        :to="`/${stack.id}`"
        class="category-pill inline-flex h-8 items-center justify-center border rounded-full px-3 text-sm transition-colors duration-150"
        :class="currentId === stack.id ? activeStyle : inactiveStyle"
      >
        {{ stack.title }}
      </RouterLink>
    </div>
  </div>
</template>

<style>
.tabs a {
  text-decoration: none;
}

.category-strip {
  gap: 8px;
  min-width: 0;
  overflow-x: auto;
  scrollbar-width: none;
  overscroll-behavior-x: contain;
  scroll-snap-type: x proximity;
}

.category-pill {
  margin: 0;
  flex-shrink: 0;
  scroll-snap-align: start;
}

.category-strip::-webkit-scrollbar {
  display: none;
}

.category-pill:active {
  transform: translateY(0.5px);
}
</style>
