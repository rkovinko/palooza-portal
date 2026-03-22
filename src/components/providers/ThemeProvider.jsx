'use client'

import { useEffect } from 'react'
import { useThemeStore } from '@/stores/theme-store'

export default function ThemeProvider({ children }) {
  const applyTheme = useThemeStore((s) => s.applyTheme)

  useEffect(() => {
    applyTheme()
  }, [applyTheme])

  return <>{children}</>
}
