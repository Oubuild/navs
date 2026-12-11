import type { NavStack, NavStackFile } from '~/types'
import index from '../../data/_index.yaml'

const modules = import.meta.glob<{ default: NavStackFile }>('../../data/*.yaml', {
  eager: true,
})

/**
 * 技术栈清单。
 *
 * 数据全部放在仓库根目录的 data/ 下，一个技术栈一个 YAML 文件：
 *   data/_index.yaml   列出技术栈 id（同时决定页面顺序）
 *   data/<id>.yaml     该技术栈的 title / desc / groups
 *
 * 新增一个技术栈（比如 cpp、embedded、python）：
 *   1. 复制一份 data/<id>.yaml，改好 title / desc / groups
 *   2. 在 data/_index.yaml 的 stacks 里加一行 id
 * 路由和 SSG 预渲染会自动跟上，不需要改任何代码。
 */
export const stacks: NavStack[] = (index.stacks as string[]).map((id) => {
  const mod = modules[`../../data/${id}.yaml`]
  if (!mod)
    throw new Error(`[navs] 找不到技术栈数据文件：data/${id}.yaml`)

  const file = mod.default
  return {
    id,
    title: file.title,
    desc: file.desc ?? '',
    groups: file.groups ?? [],
    sections: file.sections ?? [],
  }
})

export function getStack(id: string) {
  return stacks.find(stack => stack.id === id)
}
