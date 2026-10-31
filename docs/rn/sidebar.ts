import type { DefaultTheme } from 'vitepress'

export const items: DefaultTheme.SidebarItem[] = [
  {
    text: 'React Native',
    items: [
      { text: '开始', link: '/rn/' },
      { text: 'Expo', link: '/rn/expo' }
    ]
  }
]

export default { '/rn/': items } satisfies DefaultTheme.Sidebar
