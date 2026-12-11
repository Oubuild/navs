<script setup lang="ts">
import NavBar from '~/components/Headers/NavBar.vue'
</script>

<template>
  <NavBar />
  <main class="of-x-hidden px-7 py-10">
    <div class="mx-auto max-w-300 at-lg:max-w-212">
      <RouterView />
    </div>
  </main>
  <footer class="px-7 pb-10">
    <div class="nav-footer mx-auto max-w-300 at-lg:max-w-212">
      想收录新站点？欢迎提交
      <a
        class="border-b border-slate-300"
        href="https://github.com/Oubuild/navs/issues/new"
        target="_blank"
        rel="noopener noreferrer"
      ><i align-mid text-xs />issue。</a>
    </div>
    <div class="site-footer mx-auto max-w-300 at-lg:max-w-212">
      <span>© {{ new Date().getFullYear() }} RYANUO</span>
      <a href="https://ryanuo.cc" target="_blank" rel="noopener noreferrer">ryanuo.cc</a>
    </div>
  </footer>
</template>

<style scoped>
.nav-footer {
  margin-top: 32px;
  font-size: 14px;
  color: #6b7280;
}

.site-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid rgba(125, 125, 125, 0.2);
  font-size: 13px;
  color: #6b7280;
}

.site-footer a {
  color: inherit;
}
</style>
