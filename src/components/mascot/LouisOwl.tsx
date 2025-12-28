'use client'

import { motion, AnimatePresence, Variants } from 'framer-motion'
import { cn } from '@/lib/utils'

export type OwlPose =
    | 'idle'
    | 'waving'
    | 'thinking'
    | 'celebrating'
    | 'confused'
    | 'sleeping'
    | 'guiding'
    | 'watching'
    | 'reading'

interface LouisOwlProps {
    pose?: OwlPose
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
    message?: string
    showMessage?: boolean
    className?: string
}

const sizeMap = {
    xs: 'w-8 h-8',
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
    xl: 'w-32 h-32',
}

const poseAnimations: Record<OwlPose, Variants> = {
    idle: {
        animate: {
            y: [0, -3, 0],
            transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' }
        }
    },
    waving: {
        animate: {
            rotate: [-5, 5, -5],
            transition: { duration: 0.5, repeat: 3 }
        }
    },
    thinking: {
        animate: {
            rotate: [0, 10, 0],
            y: [0, -5, 0],
            transition: { duration: 1.5, repeat: Infinity }
        }
    },
    celebrating: {
        animate: {
            scale: [1, 1.1, 1],
            rotate: [-10, 10, -10, 10, 0],
            transition: { duration: 0.6, repeat: 2 }
        }
    },
    confused: {
        animate: {
            rotate: [-10, 10, -5, 5, 0],
            transition: { duration: 0.4, repeat: 2 }
        }
    },
    sleeping: {
        animate: {
            y: [0, 2, 0],
            transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' }
        }
    },
    guiding: {
        animate: {
            x: [0, 5, 0],
            transition: { duration: 1, repeat: Infinity }
        }
    },
    watching: {
        animate: {
            scale: [1, 1.02, 1],
            transition: { duration: 1.5, repeat: Infinity }
        }
    },
    reading: {
        animate: {
            y: [0, -2, 0],
            transition: { duration: 2, repeat: Infinity }
        }
    }
}

export function LouisOwl({
    pose = 'idle',
    size = 'md',
    message,
    showMessage = true,
    className
}: LouisOwlProps) {
    const animation = poseAnimations[pose]

    return (
        <div className={cn('relative inline-flex items-center', className)}>
            <motion.div
                variants={animation}
                animate="animate"
                className={cn('relative', sizeMap[size])}
            >
                {/* SVG Owl - Louis with Beret */}
                <svg
                    viewBox="0 0 100 100"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-full h-full"
                >
                    {/* Body */}
                    <ellipse cx="50" cy="60" rx="30" ry="35" fill="#1E3A5F" />

                    {/* Belly/Chest */}
                    <ellipse cx="50" cy="65" rx="20" ry="25" fill="#E6D2B1" />

                    {/* Left Wing */}
                    <motion.ellipse
                        cx="25"
                        cy="55"
                        rx="12"
                        ry="20"
                        fill="#2d4a6f"
                        animate={pose === 'waving' ? { rotate: [-20, 20, -20] } : {}}
                        style={{ originX: 0.5, originY: 0 }}
                    />

                    {/* Right Wing */}
                    <ellipse cx="75" cy="55" rx="12" ry="20" fill="#2d4a6f" />

                    {/* Wing Gold Accents */}
                    <ellipse cx="25" cy="60" rx="6" ry="10" fill="#D4AF37" opacity="0.6" />
                    <ellipse cx="75" cy="60" rx="6" ry="10" fill="#D4AF37" opacity="0.6" />

                    {/* Face/Head */}
                    <circle cx="50" cy="40" r="25" fill="#1E3A5F" />

                    {/* Face disk */}
                    <circle cx="50" cy="42" r="20" fill="#E6D2B1" />

                    {/* Left Eye White */}
                    <circle cx="40" cy="38" r="10" fill="white" />

                    {/* Right Eye White */}
                    <circle cx="60" cy="38" r="10" fill="white" />

                    {/* Left Pupil */}
                    <motion.circle
                        cx="42"
                        cy="38"
                        r="5"
                        fill="#1E3A5F"
                        animate={pose === 'sleeping' ? { scaleY: 0.1 } : {}}
                    />

                    {/* Right Pupil */}
                    <motion.circle
                        cx="62"
                        cy="38"
                        r="5"
                        fill="#1E3A5F"
                        animate={pose === 'sleeping' ? { scaleY: 0.1 } : {}}
                    />

                    {/* Eye Sparkle */}
                    <circle cx="44" cy="36" r="2" fill="white" />
                    <circle cx="64" cy="36" r="2" fill="white" />

                    {/* Beak */}
                    <path d="M45 48 L50 55 L55 48 Z" fill="#D4AF37" />

                    {/* Beret */}
                    <ellipse cx="50" cy="20" rx="20" ry="8" fill="#8B0000" />
                    <circle cx="50" cy="15" r="4" fill="#8B0000" />

                    {/* Ear Tufts */}
                    <path d="M28 22 L35 30 L32 20 Z" fill="#1E3A5F" />
                    <path d="M72 22 L65 30 L68 20 Z" fill="#1E3A5F" />

                    {/* Feet */}
                    <ellipse cx="40" cy="92" rx="8" ry="4" fill="#D4AF37" />
                    <ellipse cx="60" cy="92" rx="8" ry="4" fill="#D4AF37" />

                    {/* Sleeping Z's */}
                    {pose === 'sleeping' && (
                        <motion.g
                            animate={{ opacity: [0, 1, 0], y: [0, -10, -20] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            <text x="70" y="20" fill="#1E3A5F" fontSize="10" fontWeight="bold">Z</text>
                            <text x="80" y="12" fill="#1E3A5F" fontSize="8" fontWeight="bold">z</text>
                            <text x="85" y="6" fill="#1E3A5F" fontSize="6" fontWeight="bold">z</text>
                        </motion.g>
                    )}

                    {/* Celebrating Stars */}
                    {pose === 'celebrating' && (
                        <motion.g
                            animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }}
                            transition={{ duration: 0.8, repeat: Infinity, repeatDelay: 0.2 }}
                        >
                            <text x="10" y="20" fontSize="12">✨</text>
                            <text x="80" y="25" fontSize="10">⭐</text>
                            <text x="15" y="80" fontSize="8">✨</text>
                        </motion.g>
                    )}

                    {/* Question Marks for Confused */}
                    {pose === 'confused' && (
                        <motion.text
                            x="70"
                            y="15"
                            fontSize="16"
                            fill="#1E3A5F"
                            animate={{ opacity: [0, 1, 0], y: [0, -5, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        >
                            ?
                        </motion.text>
                    )}
                </svg>
            </motion.div>

            {/* Speech Bubble */}
            <AnimatePresence>
                {message && showMessage && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, x: -10 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        exit={{ opacity: 0, scale: 0.8, x: -10 }}
                        className="absolute left-full ml-3 top-0 z-10"
                    >
                        <div className="relative bg-white rounded-xl shadow-lg px-4 py-2 max-w-[200px] border border-brand-100">
                            {/* Speech bubble tail */}
                            <div className="absolute -left-2 top-4 w-0 h-0 border-t-[8px] border-t-transparent border-r-[10px] border-r-white border-b-[8px] border-b-transparent" />
                            <p className="text-sm text-brand-700">{message}</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}

// Smaller inline owl icon for UI elements
export function LouisIcon({
    size = 'sm',
    className
}: {
    size?: 'xs' | 'sm' | 'md'
    className?: string
}) {
    return (
        <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            className={cn(
                'inline-flex items-center justify-center rounded-full bg-brand-100',
                size === 'xs' && 'w-6 h-6',
                size === 'sm' && 'w-8 h-8',
                size === 'md' && 'w-10 h-10',
                className
            )}
        >
            <span className="text-brand-500" style={{ fontSize: size === 'xs' ? 12 : size === 'sm' ? 16 : 20 }}>
                🦉
            </span>
        </motion.div>
    )
}
