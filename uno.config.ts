import {
  defineConfig,
  presetAttributify,
  presetIcons,
  presetUno,
  presetWebFonts,
  transformerDirectives,
} from 'unocss'

export default defineConfig({
  presets: [
    presetUno(),
    presetWebFonts({
      fonts: {
        sans: ['Work Sans', 'Inter:400,600,800'],
      },
    }),
    presetAttributify(),
    presetIcons({
      extraProperties: {
        'display': 'inline-block',
        'height': '1.2em',
        'width': '1.2em',
        'vertical-align': 'middle',
      },
    }),
  ],
  content: {
    pipeline: {
      // data/ 下的 YAML 里带着 icon: i-xxx 这类图标类名，必须一起扫，
      // 否则 UnoCSS 扫不到，卡片上的图标就不会被生成
      include: ['src/**/*.{vue,ts}', 'data/**/*.yaml'],
    },
  },
  safelist: ['i-ri-menu-2-fill'],
  transformers: [transformerDirectives()],
})
