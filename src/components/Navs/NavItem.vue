<script setup lang="ts">
import type { NavLink } from '~/types'
import { ref, watch } from 'vue'

const props = defineProps<{
  project: NavLink
}>()

const imageFailed = ref(false)

watch(() => props.project.image, () => {
  imageFailed.value = false
})

function handleImageError() {
  imageFailed.value = true
}
</script>

<template>
  <!-- 点击跳转外链 -->
  <a
    :href="project.link"
    target="_blank"
    rel="noopener noreferrer"
    class="nav-card h-full flex items-center gap-2 border border-gray-200/60 rounded-lg bg-gray-50 px-2.5 py-2.5 text-gray-900 hover:text-gray-900! dark:border-gray-800 dark:bg-zinc-900 dark:text-gray-100 dark:hover:text-gray-100!"
  >
    <div class="h-9 w-9 shrink-0 flex items-center justify-center rounded-md bg-gray-200/45 text-gray-500 dark:bg-zinc-800 dark:text-gray-300">
      <span v-if="project.icon" :class="project.icon" class="h-5 w-5" aria-hidden="true" />
      <img
        v-else-if="project.image && !imageFailed"
        class="image-icon h-5 w-5 rounded object-contain grayscale"
        :src="project.image"
        alt=""
        loading="lazy"
        decoding="async"
        @error="handleImageError"
      >
      <span v-else class="i-ri-link-m h-5 w-5" aria-hidden="true" />
    </div>
    <div class="min-w-0 flex-1">
      <div class="flex items-center gap-2">
        <h4 class="min-w-0 truncate text-sm font-medium leading-5" data-name>
          {{ project.name }}
        </h4>
        <span v-for="tag in project.tags" :key="tag" class="shrink-0 text-[11px] text-gray-500 dark:text-gray-400">
          {{ tag }}
        </span>
      </div>
      <p v-if="project.desc" class="truncate text-[11px] leading-4 text-gray-500 dark:text-gray-400" :title="project.desc">
        {{ project.desc }}
      </p>
    </div>
  </a>
</template>

<style scoped>
.nav-card {
  min-height: 64px;
  transition: background-color 150ms, border-color 150ms;
}

.nav-card:hover {
  border-color: #d1d5db;
  background-color: #f3f4f6;
}

.dark .nav-card:hover {
  border-color: #3f3f46;
  background-color: #27272a;
}

.nav-card:hover .image-icon {
  --uno: grayscale-0;
}

.nav-card h4,
.nav-card p {
  margin: 0;
}

.nav-card:focus-visible {
  outline: 2px solid var(--c-focus-ring);
  outline-offset: 3px;
}
</style>
