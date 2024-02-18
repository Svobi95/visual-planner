import { useMediaQuery } from 'usehooks-ts'

const COLOR_SCHEME_QUERY = '(prefers-color-scheme: dark)'

export function useSystemDarkMode() {
  return {
    isDarkMode: useMediaQuery(COLOR_SCHEME_QUERY),
  }
}
