import type { RouteRecordRaw } from 'vue-router'
import { stacks } from '~/data/navs'
import StackPage from '~/pages/StackPage.vue'

export const routes: RouteRecordRaw[] = [
  { path: '/', redirect: `/${stacks[0].id}` },
  ...stacks.map(stack => ({
    path: `/${stack.id}`,
    name: stack.id,
    component: StackPage,
    meta: { id: stack.id },
  })),
  { path: '/:pathMatch(.*)*', redirect: '/' },
]
