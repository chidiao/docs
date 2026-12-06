import type { DefaultTheme } from 'vitepress'

export const items: DefaultTheme.SidebarItem[] = [
  {
    text: 'GetX',
    link: '/getx/',
    items: [
      { text: 'Route', link: '/getx/route' },
      { text: 'I18n', link: '/getx/i18n' },
      { text: 'Theme', link: '/getx/theme' }
    ]
  }
]

export default { '/getx/': items } satisfies DefaultTheme.Sidebar
