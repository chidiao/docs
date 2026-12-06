import type { DefaultTheme } from 'vitepress'

export const items: DefaultTheme.SidebarItem[] = [
  {
    text: 'React Native',
    link: '/rn/',
    items: [
      { text: 'Expo', link: '/rn/expo' }
    ]
  }
]

export default { '/rn/': items } satisfies DefaultTheme.Sidebar
