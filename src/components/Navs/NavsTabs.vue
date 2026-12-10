<script setup lang="ts">
import { useRoute } from 'vue-router'

import { stacks } from '~/data/navs'

const route = useRoute()
const inactiveStyle = 'opacity-20 hover:opacity-50'
const activeStyle = 'opacity-100 underline'
</script>

<template>
  <div class="tabs m-auto mb-5 max-w-300 select-none at-lg:max-w-212 animate-none! op100!">
    <div mb-0 flex="~ gap-1 sm:row gap-2 sm:gap-3 wrap" text-2xl>
      <RouterLink
        v-for="stack in stacks"
        :key="stack.id"
        :to="`/${stack.id}`"
        class="!border-none"
        :class="route.path === `/${stack.id}` ? activeStyle : inactiveStyle"
      >
        {{ stack.title }}
      </RouterLink>
    </div>
    <div class="my-4 rounded-lg p1 text-gray-500!" style="font-size: 14px">
      {{ stacks.find(s => `/${s.id}` === route.path)?.desc }}
    </div>
  </div>
</template>

<style>
.tabs a {
  text-decoration: none;
}
</style>
