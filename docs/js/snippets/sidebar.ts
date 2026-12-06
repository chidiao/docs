import type { DefaultTheme } from 'vitepress'

export const items: DefaultTheme.SidebarItem[] = [
  {
    text: 'Snippets',
    link: '/js/snippets/',
    items: [
      { text: 'tree', link: '/js/snippets/tree' }
    ]
  }
]

export default { '/js/snippets/': items } satisfies DefaultTheme.Sidebar
