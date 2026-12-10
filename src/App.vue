<script setup lang="ts">
import NavBar from '~/components/Headers/NavBar.vue'
</script>

<template>
  <NavBar />
  <main class="of-x-hidden px-7 py-10">
    <RouterView />
  </main>
</template>
