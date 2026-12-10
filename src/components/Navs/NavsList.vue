<script setup lang="ts">
import type { NavGroup, NavLink } from '~/types'
import { omit } from 'lodash-es'
import { useDraggable, useStorage } from '@vueuse/core'
import { computed, ref, watch } from 'vue'

import { slug } from '~/utils'
import NavItem from '~/components/Navs/NavItem.vue'

const props = defineProps<{ groups: NavGroup[] }>()

// 最近访问过的站点存在 localStorage，刷新后依然排在最前面
const usedNavs = useStorage<NavLink[]>('used-navs', [])
const el = ref<HTMLElement | null>(null)
// 使用 useStorage 保存坐标位置
const tocPosition = useStorage('draggablePosition', { x: 18, y: 130 })
const { style, x, y } = useDraggable(el, {
  initialValue: { x: tocPosition.value.x, y: tocPosition.value.y },
})

watch([x, y], ([newX, newY]) => {
  tocPosition.value.x = newX
  tocPosition.value.y = newY
})

const pros = computed<NavGroup[]>(() => {
  if (usedNavs.value.length === 0)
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
  <div class="mx-auto max-w-300 at-lg:max-w-212">
    <div
      v-for="(group, cidx) in pros"
      :key="slug(group.title)"
      slide-enter
      :style="{ '--enter-stage': cidx + 1 }"
      class="mb-6"
    >
      <h4 :id="slug(group.title)" class="mb-2 text-[1rem] font-bold op75">
        {{ group.title }}
      </h4>
      <ul class="flex flex-wrap list-disc list-inside items-start gap-x-4">
        <li
          v-for="link in group.links"
          :key="link.name"
          class="mb-2 w-17/36 list-none md:w-68"
          @click="() => handleNav(link)"
        >
          <NavItem :project="link" />
        </li>
      </ul>
    </div>
    <div>
      <div
        ref="el"
        class="table-of-contents"
        :style="style"
        style="position: fixed"
      >
        <div class="table-of-contents-anchor">
          <div class="i-ri-menu-2-fill cursor-move" />
        </div>
        <ul>
          <li v-for="group of pros" :key="group.title">
            <a :href="`#${slug(group.title)}`">{{ group.title }}</a>
          </li>
        </ul>
      </div>
      <hr>
      <div class="slide-enter font-size-3.6 animate-delay-800!">
        如果你有想收录的站点，欢迎提
        <a
          class="border-b border-slate-300"
          href="https://github.com/Oubuild/navs/issues/new"
          target="_blank"
        >
          <i i-codicon-issues align-mid text-xs />issue。</a>
      </div>
    </div>
  </div>
</template>

<style scoped>
hr {
  border-color: rgba(125, 125, 125, 0.3);
  margin-top: 3em;
  margin-bottom: 3em;
  width: 50px;
  margin: 2em auto;
}
</style>
