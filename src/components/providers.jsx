"use client"

import { ConfigProvider, theme as antdTheme } from "antd"
import { useMemo } from "react"
import useThemeMode from "@/hooks/useThemeMode"

export default function Providers({ children }) {
  const { resolvedTheme } = useThemeMode()

  const antdThemeConfig = useMemo(
    () => ({
      algorithm:
        resolvedTheme === "dark"
          ? antdTheme.darkAlgorithm
          : antdTheme.defaultAlgorithm,
      token: {
        colorPrimary: "#1677ff",
        borderRadius: 10,
      },
      components: {
        Modal: {
          borderRadiusLG: 16,
        },
      },
    }),
    [resolvedTheme],
  )

  return <ConfigProvider theme={antdThemeConfig}>{children}</ConfigProvider>
}
