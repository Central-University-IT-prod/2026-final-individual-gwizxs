import { MantineProvider, useMantineTheme } from '@mantine/core'
import '@mantine/core/styles.css'
import { Notifications } from '@mantine/notifications'
import '@mantine/notifications/styles.css'
import { mantineTheme } from 'app/providers/MantineProvider/mantine-theme'
import { ReactNode, useEffect, useMemo, useState } from 'react'
import { LOCAL_STORAGE_THEME_KEY, Theme, ThemeContext } from '../lib/ThemeContext'

const defaultTheme = (localStorage.getItem(LOCAL_STORAGE_THEME_KEY) as Theme) || Theme.DARK

interface ThemeProviderProps {
  initialTheme?: Theme
  children?: ReactNode
}

interface ThemeContextWrapperProps {
  children: ReactNode
  theme: Theme
  setTheme: (theme: Theme) => void
}

const ThemeContextWrapper = (props: ThemeContextWrapperProps) => {
  const { children, theme, setTheme } = props
  const currentMantineTheme = useMantineTheme()

  const contextValue = useMemo(
    () => ({
      theme,
      setTheme,
      mantineTheme: currentMantineTheme,
    }),
    [theme, setTheme, currentMantineTheme],
  )

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  )
}

export const ThemeProvider = (props: ThemeProviderProps) => {
  const {children, initialTheme} = props
  const [theme, setTheme] = useState<Theme>(initialTheme || defaultTheme)
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_THEME_KEY, theme)
    document.body.className = theme
  }, [theme])

  const colorScheme = theme === Theme.LIGHT ? 'light' : 'dark'

  return (
    <MantineProvider theme={mantineTheme} defaultColorScheme="dark" forceColorScheme={colorScheme}>
      <Notifications position="top-right" zIndex={10000} />
      <ThemeContextWrapper theme={theme} setTheme={setTheme}>
        {children}
      </ThemeContextWrapper>
    </MantineProvider>
  )
}

export default ThemeProvider
