# Oubuild/navs

[ryanuo.cc](https://ryanuo.cc) 的技术导航站，收录常用开发网站、工具、框架及技术资源。

导航页面原本内嵌在主页仓库里，现已拆分为独立仓库，主页只保留博客/演示等内容。

## 技术栈

- [Vue 3](https://vuejs.org/) + [Vite](https://vite.dev/) + [vite-ssg](https://github.com/antfu/vite-ssg)
- [UnoCSS](https://unocss.dev/)
- [Vue Router](https://router.vuejs.org/)

## 数据怎么组织

链接数据全部放在仓库根目录的 `data/` 下，**一个技术栈一个 YAML 文件**：

```
data/
├── _index.yaml     # 技术栈清单，列表顺序即页面顺序
├── common.yaml     # 常用
├── frontend.yaml   # 前端
├── cpp.yaml        # C++
├── embedded.yaml   # 嵌入式
├── python.yaml     # Python
├── rust.yaml       # Rust
├── library.yaml    # 库
└── tools.yaml      # 工具
```

### YAML 结构

```yaml
title: 前端              # 技术栈标题，显示在顶部导航
desc: React / Vue / CSS 生态与周边   # 一句话说明，显示在导航下方
groups:                  # 分类
  - title: React 生态
    links:
      - name: React
        link: https://zh-hans.react.dev/
        desc: React 中文翻译文档。
        icon: i-teenyicons-react-solid   # UnoCSS 图标类名
        tags: [翻译]                      # 可选角标
```

链接条目支持的字段：

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `name` | 是 | 站点名称 |
| `link` | 是 | 站点链接 |
| `desc` | 否 | 一句话描述，鼠标悬停时展开 |
| `icon` | 否 | UnoCSS 图标类名，如 `i-material-symbols-code`，图标集见 [Iconify](https://icon-sets.iconify.design/) |
| `image` | 否 | 站点图标图片地址，可用外链 favicon 或站内路径（如 `/icons/chatgpt.png`） |
| `tags` | 否 | 角标，如 `推荐` `免费` `弃用` |

`icon` 和 `image` 都可以给，同时给会并排显示。

### 新增一个链接

直接编辑对应技术栈的 YAML 文件即可，例如往 `data/tools.yaml` 里加：

```yaml
  - title: 我的其它分类
    links:
      - name: Example
        link: https://example.com
        desc: 例子
```

### 新增一个技术栈

再加一个（比如 Go）：

1. 复制一份 `data/tools.yaml` 为 `data/go.yaml`，改好 `title` / `desc` / `groups`
2. 在 `data/_index.yaml` 的 `stacks` 里加一行 `- go`

路由、页面和 SSG 预渲染会自动跟上，**不需要改任何代码**。

### 页面结构

每个技术栈页从上到下是三块：顶部的技术栈切换（胶囊按钮）、一句话描述、
以及当前技术栈的分类跳转。点分类跳转直接锚点到对应分组。

## 本地开发

```bash
pnpm install
pnpm dev        # http://localhost:5173
```

构建（会为每个技术栈预渲染出独立静态 HTML）：

```bash
pnpm build      # 产物在 dist/
pnpm preview
```

## 部署

线上地址：**<https://navs.ryanuo.cc/>**（Vercel 托管，绑定自定义域名）。

仓库内已经带了 `vercel.json`（`cleanUrls` + SPA fallback）、`netlify.toml` 和 GitHub Pages
的 workflow，三种方式都能用，推送 main 分支后由对应平台自动构建。

### Vercel（当前线上）

Framework Preset 选 Vite，Build command 设 `pnpm run build`，Output Directory 设 `dist`。
仓库已带 `vercel.json`，`cleanUrls` 打开后 `/common` 这类地址不会多一次 301。

### Netlify

Build command 设 `pnpm run build`，Publish directory 设 `dist`。仓库已带 `netlify.toml`。

### GitHub Pages

仓库已带 `.github/workflows/deploy.yml`，推 main 分支自动构建并发布到 `gh-pages`。
访问地址为 `https://oubuild.github.io/navs/`，构建时会自动带上 `/navs/` 子路径前缀。
这个镜像**不是**SEO 主域名，所有页面的 canonical 都指向 `navs.ryanuo.cc`，不会被重复收录。

### 站点地址（SITE_URL）

canonical、og:url、sitemap.xml、robots.txt 里的绝对地址都来自 `SITE_URL`，
默认已是 `https://navs.ryanuo.cc`。换域名时在构建时覆盖即可：

```bash
SITE_URL=https://example.com pnpm run build
```

## 相关仓库

- [ryanuo/ryanuo.cc](https://github.com/ryanuo/ryanuo.cc) — 个人主页（博客 / 演示）
- [Oubuild/navs](https://github.com/Oubuild/navs) — 本仓库

## 致谢

导航卡片（`src/components/Navs/`）的样式与交互源自 [ryanuo.cc](https://github.com/ryanuo/ryanuo.cc)，
其站点模板则来自 [antfu/antfu.me](https://github.com/antfu/antfu.me)。
