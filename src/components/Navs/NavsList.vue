<script setup lang="ts">
import type { NavGroup, NavLink } from '~/types'
import { omit } from 'lodash-es'
import { useStorage } from '@vueuse/core'
import { computed } from 'vue'

import { slug } from '~/utils'
import NavItem from '~/components/Navs/NavItem.vue'

const props = withDefaults(defineProps<{
  groups: NavGroup[]
  showRecent?: boolean
}>(), {
  showRecent: true,
})

// 最近访问过的站点存在 localStorage，刷新后依然排在最前面
const usedNavs = useStorage<NavLink[]>('used-navs', [])

const pros = computed<NavGroup[]>(() => {
  if (usedNavs.value.length === 0 || !props.showRecent)
    return props.groups

  return [
    { title: '最近使用', links: usedNavs.value },
    ...props.groups,
  ]
})

function handleNav(link: NavLink) {
  const newObj = omit(link, ['desc'])
  // 查找 obj 在 usedNavs 中的索引
  const index = usedNavs.value.findIndex(
    v => slug(v.name) === slug(newObj.name),
  )

  if (index !== -1) {
    // 如果 obj 已存在，先移除它
    usedNavs.value.splice(index, 1)
    // 然后将它添加到数组的开头
    usedNavs.value.unshift(newObj)
  }
  else {
    // 如果 obj 不存在于数组中
    if (usedNavs.value.length === 4) {
      // 如果数组已满（有4个元素），则移除最后一个元素
      usedNavs.value.pop()
    }
    // 将新的 obj 添加到数组的开头
    usedNavs.value.unshift(newObj)
  }
}
</script>

<template>
  <div class="nav-list">
    <section
      v-for="(group, cidx) in pros"
      :key="slug(group.title)"
      slide-enter
      :style="{ '--enter-stage': cidx + 1 }"
      :class="showRecent && group.title === '最近使用' ? 'mb-12' : 'mb-5 last:mb-0'"
    >
      <h3 :id="slug(group.title)" class="mb-3 scroll-mt-4 text-sm font-semibold text-gray-600 dark:text-gray-400">
        {{ group.title }}
      </h3>
      <ul class="card-grid">
        <li
          v-for="link in group.links"
          :key="link.name"
          class="min-w-0 list-none"
          @click="() => handleNav(link)"
        >
          <NavItem :project="link" />
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.nav-list {
  padding: 0;
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 208px), 1fr));
  gap: 16px;
  width: 100%;
  min-width: 0;
  margin: 0;
  padding: 0;
}

</style>
