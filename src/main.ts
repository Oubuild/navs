import { ViteSSG } from 'vite-ssg'

import App from './App.vue'
import { routes } from './router'

import 'virtual:uno.css'
import '@unocss/reset/tailwind.css'
import './styles/style.css'

export const createApp = ViteSSG(
  App,
  // base 交给 vue-router，GitHub Pages 部署在 /navs/ 子路径时才能正确跳转
  { routes, base: import.meta.env.BASE_URL },
)
