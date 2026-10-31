import type { DefaultTheme } from 'vitepress'

import { items as rn } from '../rn/sidebar.ts'

const react: DefaultTheme.SidebarItem[] = [
  {
    text: 'React',
    items: [
      { text: '开始', link: '/react/' },
      { text: '组件', link: '/react/component' },
      { text: 'Class', link: '/react/class' },
      { text: 'Hook', link: '/react/hook' },
      { text: 'Router', link: '/react/router' },
      { text: 'Redux', link: '/react/redux' },
      { text: 'Antd', link: '/react/antd' }
    ]
  }
]

const items: DefaultTheme.SidebarItem[] = [...react, ...rn]

export default {
  '/react/': items,
  '/rn/': items
} satisfies DefaultTheme.Sidebar
