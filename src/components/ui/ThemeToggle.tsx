'use client'

import { useTheme } from '@/context/ThemeContext'
import { Sun, Moon, Monitor } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'

interface ThemeToggleProps {
    variant?: 'icon' | 'dropdown' | 'switch'
    className?: string
}

export function ThemeToggle({ variant = 'icon', className = '' }: ThemeToggleProps) {
    const { theme, resolvedTheme, setTheme, toggleTheme, mounted } = useTheme()
    const [isOpen, setIsOpen] = useState(false)
    const dropdownRef = useRef<HTMLDivElement>(null)

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    // Show placeholder during SSR/hydration
    if (!mounted) {
        return (
            <div className={`p-2.5 rounded-full bg-muted ${className}`}>
                <div className="w-5 h-5" />
            </div>
        )
    }

    // Simple icon toggle
    if (variant === 'icon') {
        return (
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleTheme}
                className={`relative p-2.5 rounded-full transition-colors ${resolvedTheme === 'dark'
                    ? 'bg-white/10 hover:bg-white/20 text-gold-400'
                    : 'bg-brand-100 hover:bg-brand-200 text-brand-600'
                    } ${className}`}
                aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} mode`}
            >
                <AnimatePresence mode="wait" initial={false}>
                    {resolvedTheme === 'dark' ? (
                        <motion.div
                            key="sun"
                            initial={{ rotate: -90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: 90, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                        >
                            <Sun className="w-5 h-5" />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="moon"
                            initial={{ rotate: 90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: -90, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                        >
                            <Moon className="w-5 h-5" />
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.button>
        )
    }

    // Dropdown with all options
    if (variant === 'dropdown') {
        const options = [
            { value: 'light', icon: Sun, label: 'Light' },
            { value: 'dark', icon: Moon, label: 'Dark' },
            { value: 'system', icon: Monitor, label: 'System' }
        ] as const

        return (
            <div ref={dropdownRef} className={`relative ${className}`}>
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setIsOpen(!isOpen)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${resolvedTheme === 'dark'
                        ? 'bg-white/10 hover:bg-white/15 text-white'
                        : 'bg-brand-100 hover:bg-brand-200 text-brand-600'
                        }`}
                >
                    {resolvedTheme === 'dark' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                    <span className="text-sm capitalize">{theme}</span>
                </motion.button>

                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -10, scale: 0.95 }}
                            transition={{ duration: 0.15 }}
                            className={`absolute right-0 mt-2 w-36 rounded-xl shadow-lg border overflow-hidden z-50 ${resolvedTheme === 'dark'
                                ? 'bg-[#122339] border-white/10'
                                : 'bg-white border-brand-200'
                                }`}
                        >
                            {options.map((option) => (
                                <button
                                    key={option.value}
                                    onClick={() => {
                                        setTheme(option.value)
                                        setIsOpen(false)
                                    }}
                                    className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${theme === option.value
                                        ? resolvedTheme === 'dark'
                                            ? 'bg-gold-500/20 text-gold-400'
                                            : 'bg-brand-100 text-brand-600'
                                        : resolvedTheme === 'dark'
                                            ? 'text-white/70 hover:bg-white/5 hover:text-white'
                                            : 'text-brand-600/70 hover:bg-brand-50 hover:text-brand-600'
                                        }`}
                                >
                                    <option.icon className="w-4 h-4" />
                                    {option.label}
                                </button>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        )
    }

    // Switch style (for settings pages)
    return (
        <div className={`flex items-center gap-3 ${className}`}>
            <Sun className={`w-4 h-4 transition-colors ${resolvedTheme === 'light' ? 'text-gold-500' : 'text-white/40'}`} />
            <button
                onClick={toggleTheme}
                className={`relative w-12 h-6 rounded-full transition-colors ${resolvedTheme === 'dark' ? 'bg-gold-500' : 'bg-brand-300'
                    }`}
            >
                <motion.div
                    layout
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow-md ${resolvedTheme === 'dark' ? 'left-7' : 'left-1'
                        }`}
                />
            </button>
            <Moon className={`w-4 h-4 transition-colors ${resolvedTheme === 'dark' ? 'text-gold-400' : 'text-brand-300'}`} />
        </div>
    )
}
