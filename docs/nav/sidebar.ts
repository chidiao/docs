import type { DefaultTheme } from 'vitepress'

import { items as skills } from '../skills/sidebar.ts'

const collection: DefaultTheme.SidebarItem[] = [
  {
    text: '收藏夹',
    link: '/nav/',
    items: [
      { text: '资源站', link: '/nav/resource' },
      { text: '实用软件', link: '/nav/software' },
      { text: '系统装机', link: '/nav/os' },
      { text: '开发工具', link: '/nav/develop' },
      { text: '前端资源', link: '/nav/frontend' },
      { text: 'IDE 插件', link: '/nav/ide-plugin' },
      { text: '开源项目', link: '/nav/project' }
    ]
  }
]

const items: DefaultTheme.SidebarItem[] = [...collection, ...skills]

export default {
  '/nav/': items,
  '/skills/': items
} satisfies DefaultTheme.Sidebar
