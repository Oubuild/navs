<script setup lang="ts">
import { useWindowScroll } from '@vueuse/core'
import { computed } from 'vue'

import Logo from '~/components/Logo.vue'
import ToggleTheme from '~/components/Headers/ToggleTheme.vue'
import NavSearch from '~/components/Headers/NavSearch.vue'

const { y: scroll } = useWindowScroll()
// 计算属性 - buttonClass
const buttonClass = computed(() => {
  return scroll.value > 300 ? 'op30' : 'op0! pointer-events-none'
})

function toTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  })
}
</script>

<template>
  <header class="header z-40">
    <RouterLink
      class="absolute m-7 mb-0 h-8 w-8 flex select-none flex-items-center outline-none xl:fixed"
      to="/"
      focusable="false"
    >
      <Logo />
    </RouterLink>

    <div class="i-ri-arrow-up-line absolute bottom-6 right-7 h-1.5em w-1.5em cursor-pointer" :class="buttonClass" @click="toTop" />

    <nav class="nav">
      <div class="spacer" />
      <div class="right" print:op0>
        <a href="https://ryanuo.cc" target="_blank" rel="noopener noreferrer" title="RYANUO">
          <span class="sr-only">RYANUO</span>
          <div i-material-symbols-home-outline aria-hidden="true" />
        </a>
        <NavSearch />
        <a href="https://github.com/Oubuild/navs" target="_blank" rel="noopener noreferrer" title="GitHub">
          <div i-uil-github-alt cursor-pointer />
        </a>
        <ToggleTheme />
      </div>
    </nav>
  </header>
</template>

<style scoped>
.header h1 {
  margin-bottom: 0;
}

.logo {
  position: absolute;
  top: 1.5rem;
  left: 1.5rem;
}

.nav {
  padding: 2rem;
  width: 100%;
  display: grid;
  grid-template-columns: auto max-content;
  box-sizing: border-box;
}

.nav > * {
  margin: auto;
}

.nav img {
  margin-bottom: 0;
}

.nav :deep(a) {
  cursor: pointer;
  text-decoration: none;
  color: inherit;
  transition: opacity 0.2s ease;
  opacity: 0.6;
  outline: none;
}

.nav :deep(a):hover {
  opacity: 1;
  text-decoration-color: inherit;
}

.nav .right {
  display: grid;
  grid-gap: 1.2rem;
  grid-auto-flow: column;
}

.nav .right > * {
  margin: auto;
}
</style>
