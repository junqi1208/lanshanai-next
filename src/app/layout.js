export const metadata = {
  title: "览山AI",
  description: "览山AI 智能问答",
}

import "antd/dist/reset.css"
import "./globals.css"
import Providers from "@/components/providers"

const themeInitScript = `
  (function () {
    try {
      var key = 'lanshanai_theme_mode';
      var mode = localStorage.getItem(key) || 'system';
      var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      var resolved = mode === 'system' ? (prefersDark ? 'dark' : 'light') : mode;
      document.documentElement.setAttribute('data-theme', resolved);
    } catch (e) {}
  })();
`

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
