'use client'

import { createContext, useContext, useEffect, useState, ReactNode } from 'react'

type Theme = 'light' | 'dark' | 'system'

interface ThemeContextType {
    theme: Theme
    resolvedTheme: 'light' | 'dark'
    setTheme: (theme: Theme) => void
    toggleTheme: () => void
    mounted: boolean
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setThemeState] = useState<Theme>('system')
    const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>('light')
    const [mounted, setMounted] = useState(false)

    // Get system preference
    const getSystemTheme = (): 'light' | 'dark' => {
        if (typeof window !== 'undefined') {
            return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
        }
        return 'light'
    }

    // Apply theme to document
    const applyTheme = (newTheme: Theme) => {
        const root = document.documentElement
        let resolved: 'light' | 'dark'

        if (newTheme === 'system') {
            resolved = getSystemTheme()
        } else {
            resolved = newTheme
        }

        // Remove existing theme class and add new one
        root.classList.remove('light', 'dark')
        root.classList.add(resolved)
        setResolvedTheme(resolved)

        // Store preference
        localStorage.setItem('studynest-theme', newTheme)
    }

    // Set theme
    const setTheme = (newTheme: Theme) => {
        setThemeState(newTheme)
        applyTheme(newTheme)
    }

    // Toggle between light and dark
    const toggleTheme = () => {
        const newTheme = resolvedTheme === 'dark' ? 'light' : 'dark'
        setTheme(newTheme)
    }

    // Initialize on mount
    useEffect(() => {
        const stored = localStorage.getItem('studynest-theme') as Theme | null
        const initialTheme = stored || 'system'
        setThemeState(initialTheme)
        applyTheme(initialTheme)
        setMounted(true)

        // Listen for system theme changes
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
        const handleChange = () => {
            if (theme === 'system') {
                applyTheme('system')
            }
        }
        mediaQuery.addEventListener('change', handleChange)
        return () => mediaQuery.removeEventListener('change', handleChange)
    }, [])

    // Update when theme changes
    useEffect(() => {
        if (mounted) {
            applyTheme(theme)
        }
    }, [theme, mounted])

    return (
        <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme, toggleTheme, mounted }}>
            {children}
        </ThemeContext.Provider>
    )
}

export function useTheme() {
    const context = useContext(ThemeContext)
    // Return safe defaults if not within provider (SSR)
    if (context === undefined) {
        return {
            theme: 'system' as Theme,
            resolvedTheme: 'light' as const,
            setTheme: () => { },
            toggleTheme: () => { },
            mounted: false
        }
    }
    return context
}
