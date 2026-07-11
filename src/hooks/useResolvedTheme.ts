import { useTheme } from "@/components/theme-provider"
import { useMemo } from "react"

export function useResolvedTheme() {
  const { theme } = useTheme()

  return useMemo(() => {
    if (theme === "dark") {
      return "dark" as const
    }

    if (theme === "light") {
      return "light" as const
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? ("dark" as const)
      : ("light" as const)
  }, [theme])
}
