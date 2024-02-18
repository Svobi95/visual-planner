'use client'
import { useEffect, type ReactNode } from 'react'
import { useSystemDarkMode } from '../hooks/useSystemDarkMode'

export default function SystemThemeProvider({
  children,
}: {
  children: ReactNode
}) {
  const { isDarkMode } = useSystemDarkMode()

  // We add the dark class for TailwindCSS to recognize dark mode.
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDarkMode])

  return <>{children}</>
}
