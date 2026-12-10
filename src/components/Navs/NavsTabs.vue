<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import { stacks } from '~/data/navs'

const route = useRoute()
// 用 params.id 而不是 route.path：带尾斜杠的地址（/common/）会让 route.path 对不上，
// GitHub Pages 这种托管方式正好会 301 到带斜杠的路径
const currentId = computed(() => (route.meta.id as string) || (route.params.id as string) || '')
const currentDesc = computed(() => stacks.find(s => s.id === currentId.value)?.desc)
// 胶囊按钮，样式对齐主页 posts 页面的分类切换
const inactiveStyle = 'bg-gray-100 text-gray-800 border-gray-200 hover:bg-gray-200 dark:bg-transparent dark:text-gray-300 dark:border-gray-700 dark:hover:bg-gray-800'
const activeStyle = 'bg-gray-900 text-white border-gray-900'
</script>

<template>
  <div class="tabs m-auto mb-5 max-w-300 select-none at-lg:max-w-212 animate-none! op100!">
    <div class="mb-4 flex flex-wrap items-center pl-[1.44em]">
      <RouterLink
        v-for="stack in stacks"
        :key="stack.id"
        :to="`/${stack.id}`"
        class="category-pill mb-2 mr-2 border rounded-full px-3 py-1 text-sm transition-colors duration-150"
        :class="currentId === stack.id ? activeStyle : inactiveStyle"
      >
        {{ stack.title }}
      </RouterLink>
    </div>
    <div class="my-4 rounded-lg p1 text-gray-500! dark:text-gray-400!" style="font-size: 14px">
      {{ currentDesc }}
    </div>
  </div>
</template>

<style>
.tabs a {
  text-decoration: none;
}

.category-pill:active {
  transform: translateY(0.5px);
}
</style>
