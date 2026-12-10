/// <reference types="vite/client" />

// 构建时由 vite.config.ts 的 define 注入
declare const __SITE_URL__: string

declare module '*.vue' {
  import type { DefineComponent } from 'vue'

  const component: DefineComponent<{}, {}, any>
  export default component
}

declare module '*.yaml' {
  const value: any
  export default value
}
