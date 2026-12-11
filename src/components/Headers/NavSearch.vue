<script setup lang="ts">
import type { NavLink, NavStack } from '~/types'
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'

import { stacks } from '~/data/navs'

interface SearchItem {
  link: NavLink
  stackId: string
  stackTitle: string
  groupTitle: string
  sectionTitle?: string
}

const dialog = ref<HTMLDialogElement | null>(null)
const input = ref<HTMLInputElement | null>(null)
const query = ref('')
const activeCategory = ref('全部')
const selectedIndex = ref(0)

const searchItems = stacks.flatMap((stack: NavStack) => {
  const sections = stack.sections?.length
    ? stack.sections.map(section => ({
        sectionTitle: section.title,
        groups: section.groups,
      }))
    : [{ sectionTitle: undefined, groups: stack.groups }]

  return sections.flatMap(section =>
    section.groups.flatMap(group =>
      group.links.map(link => ({
        link,
        stackId: stack.id,
        stackTitle: stack.title,
        groupTitle: group.title,
        sectionTitle: section.sectionTitle,
      })),
    ),
  )
})

const categories = computed(() => [
  '全部',
  ...Array.from(new Set(searchItems.map(item => item.stackTitle))),
])

const results = computed(() => {
  const keyword = query.value.trim().toLowerCase()
  return searchItems.filter((item) => {
    const matchCategory = activeCategory.value === '全部' || item.stackTitle === activeCategory.value
    const values = [
      item.link.name,
      item.link.desc,
      item.stackTitle,
      item.groupTitle,
      item.sectionTitle,
    ]
    return matchCategory && (!keyword || values.some(value => value?.toLowerCase().includes(keyword)))
  })
})

const selectedResults = computed(() => results.value.slice(0, 12))

watch([query, activeCategory], () => {
  selectedIndex.value = 0
})

function openSearch() {
  dialog.value?.showModal()
  nextTick(() => input.value?.focus())
}

function handleGlobalKeydown(event: KeyboardEvent) {
  if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'k')
    return

  event.preventDefault()
  if (dialog.value?.open)
    dialog.value.close()
  else
    openSearch()
}

onMounted(() => {
  document.addEventListener('keydown', handleGlobalKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleGlobalKeydown)
})

function clearQuery() {
  query.value = ''
  nextTick(() => input.value?.focus())
}

function openResult(result: SearchItem) {
  window.open(result.link.link, '_blank', 'noopener,noreferrer')
  dialog.value?.close()
}

function updateSelection(offset: number) {
  if (!selectedResults.value.length)
    return
  selectedIndex.value = (selectedIndex.value + offset + selectedResults.value.length) % selectedResults.value.length
  nextTick(() => {
    dialog.value?.querySelector('[data-index="true"]')?.scrollIntoView({ block: 'nearest' })
  })
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'ArrowDown') {
    event.preventDefault()
    updateSelection(1)
  }
  else if (event.key === 'ArrowUp') {
    event.preventDefault()
    updateSelection(-1)
  }
  else if (event.key === 'Enter' && event.isComposing === false) {
    const result = selectedResults.value[selectedIndex.value]
    if (result) {
      event.preventDefault()
      openResult(result)
    }
  }
}

function handleLightDismiss(event: Event) {
  const currentDialog = dialog.value
  if (!currentDialog || !(event instanceof PointerEvent))
    return

  const rect = currentDialog.getBoundingClientRect()
  const isOutside = event.clientX < rect.left
    || event.clientX > rect.right
    || event.clientY < rect.top
    || event.clientY > rect.bottom

  if (isOutside)
    currentDialog.close()
}
</script>

<template>
  <button
    type="button"
    class="search-button"
    aria-label="搜索资源"
    @click="openSearch"
  >
    <div class="i-ri-search-line" aria-hidden="true" />
  </button>
  <dialog
    ref="dialog"
    class="search-dialog"
    aria-labelledby="nav-search-title"
    @click="handleLightDismiss"
    @keydown="handleKeydown"
  >
    <h2 id="nav-search-title" class="search-title">搜索资源</h2>
    <form class="search-header" role="search" @submit.prevent="openResult(selectedResults[selectedIndex] ?? selectedResults[0])">
      <label for="nav-search-input" class="sr-only">搜索资源</label>
      <div class="i-ri-search-line search-icon" aria-hidden="true" />
      <input
        id="nav-search-input"
        ref="input"
        v-model="query"
        type="search"
        autofocus
        placeholder="输入名称、描述或分类..."
        autocomplete="off"
        autocorrect="off"
        autocapitalize="none"
        spellcheck="false"
      >
      <button
        v-if="query.trim()"
        type="button"
        class="clear-button"
        aria-label="清空搜索"
        @click="clearQuery"
      >
        <div class="i-ri-close-line" aria-hidden="true" />
      </button>
      <button
        type="button"
        class="shortcut-badge"
        aria-label="关闭搜索"
        @click="dialog?.close()"
      >
        Esc
      </button>
    </form>

    <div class="filter-bar">
      <button
        v-for="category in categories"
        :key="category"
        type="button"
        :class="activeCategory === category ? 'active' : ''"
        @click="activeCategory = category"
      >
        {{ category }}
      </button>
    </div>

    <div class="result-list">
      <div v-if="!selectedResults.length" class="empty-state">
        {{ query.trim() ? `未找到与“${query}”匹配的资源` : '选择分类或输入关键词，浏览全部资源' }}
      </div>
      <a
        v-for="(result, index) in selectedResults"
        :key="result.link.link"
        href="#"
        :data-index="index === selectedIndex"
        class="result-item"
        :class="index === selectedIndex ? 'selected' : ''"
        @click.prevent="openResult(result)"
        @mouseenter="selectedIndex = index"
      >
        <div class="item-main">
          <div class="item-title">{{ result.link.name }}</div>
          <div class="item-desc">{{ result.link.desc || [result.stackTitle, result.sectionTitle, result.groupTitle].filter(Boolean).join(' / ') }}</div>
        </div>
        <span class="item-badge">{{ result.stackTitle }}</span>
      </a>
    </div>

    <div class="search-footer">
      <div class="shortcut-group">
        <span class="shortcut-item"><kbd>↑</kbd><kbd>↓</kbd> 切换</span>
        <span class="shortcut-item"><kbd>Enter</kbd> 打开</span>
      </div>
      <span>共 {{ results.length }} 项资源</span>
    </div>
  </dialog>
</template>

<style scoped>
.search-button {
  height: 24px;
  width: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;
  padding: 0;
  opacity: 0.6;
}

.search-button:hover {
  opacity: 1;
}

.search-dialog {
  width: min(92vw, 640px);
  height: fit-content;
  max-height: min(78vh, 680px);
  margin: 10vh auto auto;
  flex-direction: column;
  display: none;
  padding: 0;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  background: #fff;
  color: #0f172a;
  box-shadow: 0 20px 25px -5px rgba(15, 23, 42, 0.1), 0 8px 10px -6px rgba(15, 23, 42, 0.06);
  overflow: hidden;
}

.search-dialog::backdrop {
  background: rgba(15, 23, 42, 0.35);
  backdrop-filter: blur(2px);
}

.search-dialog:modal,
.search-dialog::backdrop {
  overscroll-behavior: contain;
}

.search-dialog[open] {
  display: flex;
}

.search-title {
  position: absolute;
  width: 1px;
  height: 1px;
  clip-path: inset(50%);
  margin: -1px;
  overflow: hidden;
  white-space: nowrap;
}

.search-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0;
  padding: 14px 18px;
  border-bottom: 1px solid #e2e8f0;
}

.search-icon {
  flex-shrink: 0;
  color: #64748b;
}

.search-header input {
  flex: 1;
  min-width: 0;
  min-height: 24px;
  border: 0;
  outline: none;
  background: transparent;
  color: inherit;
  font-size: 16px;
}

.search-header input::-webkit-search-cancel-button {
  appearance: none;
}

.search-header input::placeholder {
  color: #94a3b8;
}

.clear-button {
  flex-shrink: 0;
  width: 22px;
  height: 22px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 0;
  border-radius: 999px;
  background: #f1f5f9;
  color: #64748b;
  cursor: pointer;
}

.clear-button:hover {
  background: #e2e8f0;
  color: #0f172a;
}

.shortcut-badge {
  flex-shrink: 0;
  height: 22px;
  display: inline-flex;
  align-items: center;
  border: 1px solid #e2e8f0;
  border-radius: 5px;
  background: #f8fafc;
  padding: 2px 6px;
  color: #64748b;
  font-size: 11px;
  cursor: pointer;
}

.shortcut-badge:hover {
  background: #e2e8f0;
  color: #0f172a;
}

.filter-bar {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border-bottom: 1px solid #e2e8f0;
  background: #f8fafc;
  overflow-x: auto;
  scrollbar-width: none;
}

.filter-bar::-webkit-scrollbar {
  display: none;
}

.filter-bar button {
  flex-shrink: 0;
  border: 1px solid transparent;
  border-radius: 6px;
  background: transparent;
  padding: 4px 10px;
  color: #64748b;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
}

.filter-bar button.active {
  border-color: #bfdbfe;
  background: #eff6ff;
  color: #2563eb;
}

.result-list {
  overflow-y: auto;
  flex: 1;
  min-height: 0;
  padding: 8px;
}

.empty-state {
  padding: 36px 20px;
  color: #64748b;
  font-size: 14px;
  text-align: center;
}

.result-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  border-radius: 9px;
  padding: 10px 12px;
  color: inherit;
  text-decoration: none;
}

.result-item:hover,
.result-item.selected {
  background: #f1f5f9;
}

.item-main {
  min-width: 0;
}

.item-title {
  color: #0f172a;
  font-size: 14px;
  font-weight: 500;
}

.item-desc {
  margin-top: 2px;
  color: #64748b;
  font-size: 12.5px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.item-badge {
  flex-shrink: 0;
  border: 1px solid #e2e8f0;
  border-radius: 999px;
  background: #f8fafc;
  padding: 2px 8px;
  color: #64748b;
  font-size: 11px;
}

.search-footer {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 18px;
  border-top: 1px solid #e2e8f0;
  background: #f8fafc;
  color: #64748b;
  font-size: 12px;
}

.shortcut-group {
  display: flex;
  align-items: center;
  gap: 12px;
}

.shortcut-item {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.search-footer kbd,
.shortcut-badge {
  font-family: inherit;
}

.search-footer kbd {
  border: 1px solid #e2e8f0;
  border-radius: 5px;
  background: #fff;
  padding: 1px 5px;
  font-size: 10px;
}

.dark .search-dialog {
  border-color: #27272a;
  background: #09090b;
  color: #e4e4e7;
}

.dark .search-header,
.dark .filter-bar,
.dark .search-footer {
  border-color: #27272a;
  background: #18181b;
}

.dark .search-icon,
.dark .item-desc,
.dark .filter-bar button,
.dark .search-footer,
.dark .item-badge {
  color: #a1a1aa;
}

.dark .clear-button,
.dark .shortcut-badge,
.dark .item-badge,
.dark .search-footer kbd {
  border-color: #3f3f46;
  background: #18181b;
}

.dark .shortcut-badge {
  color: #a1a1aa;
}

.dark .filter-bar button.active {
  border-color: #1e3a8a;
  background: #172554;
  color: #93c5fd;
}

.dark .result-item:hover,
.dark .result-item.selected {
  background: #27272a;
}

.dark .item-title {
  color: #f4f4f5;
}
</style>
