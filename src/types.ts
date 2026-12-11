/** 单个站点条目 */
export interface NavLink {
  /** 站点名称 */
  name: string
  /** 站点链接 */
  link: string
  /** 一句话描述 */
  desc?: string
  /** UnoCSS 图标类名，如 i-material-symbols-code */
  icon?: string
  /** 站点图标图片地址（站内路径或外链） */
  image?: string
  /** 角标，如 推荐 / 免费 / 弃用 */
  tags?: string[]
}

/** 技术栈内的分类 */
export interface NavGroup {
  title: string
  links: NavLink[]
}

/**
 * 页面里的大组，一个大组下面可以再分若干分类。
 * 只有「常用」页用得到，其余技术栈仍是扁平的 groups。
 */
export interface NavSection {
  /** 大组标题，如「效率工具」 */
  title: string
  /** 大组序号，如 '01'，只用于展示 */
  no?: string
  /** 大组下面的分类 */
  groups: NavGroup[]
}

/** 一个技术栈，对应一个页面 */
export interface NavStack {
  /** 路由用的唯一标识，同时是 data/<id>.yaml 的文件名 */
  id: string
  /** 展示用标题 */
  title: string
  /** 一句话说明 */
  desc: string
  groups: NavGroup[]
  /** 两层结构的大组，存在时优先于 groups */
  sections?: NavSection[]
}

/** data/<id>.yaml 的文件结构（不含 id，id 由文件名推导） */
export interface NavStackFile {
  title: string
  desc: string
  groups?: NavGroup[]
  sections?: NavSection[]
}
