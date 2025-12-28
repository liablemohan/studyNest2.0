'use client'

import { motion } from 'framer-motion'
import { LouisOwl } from '@/components/mascot'

interface LoadingScreenProps {
    message?: string
}

export function LoadingScreen({ message = 'Preparing your journey...' }: LoadingScreenProps) {
    return (
        <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center">
            {/* Flying owl animation */}
            <motion.div
                animate={{
                    x: ['-100%', '100%'],
                }}
                transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'linear',
                }}
                className="absolute top-1/3"
            >
                <LouisOwl pose="guiding" size="lg" />
            </motion.div>

            {/* Loading bar */}
            <div className="w-64 h-2 bg-brand-100 rounded-full overflow-hidden mt-16">
                <motion.div
                    className="h-full bg-brand-500"
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 2, repeat: Infinity }}
                />
            </div>

            {/* Message */}
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-brand-500 mt-4 font-medium"
            >
                {message}
            </motion.p>
        </div>
    )
}

// Skeleton with shimmer effect
interface SkeletonShimmerProps {
    className?: string
    lines?: number
}

export function SkeletonShimmer({ className, lines = 3 }: SkeletonShimmerProps) {
    return (
        <div className={className}>
            {[...Array(lines)].map((_, i) => (
                <div
                    key={i}
                    className="relative overflow-hidden bg-gray-200 rounded-lg h-4 mb-3"
                    style={{ width: `${100 - i * 15}%` }}
                >
                    <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200"
                        animate={{ x: ['-100%', '100%'] }}
                        transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            ease: 'linear',
                        }}
                    />
                </div>
            ))}
        </div>
    )
}

// Card skeleton
export function CardSkeleton({ className }: { className?: string }) {
    return (
        <div className={`bg-white rounded-xl p-6 ${className}`}>
            <div className="relative overflow-hidden bg-gray-200 rounded-lg h-40 mb-4">
                <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200"
                    animate={{ x: ['-100%', '100%'] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                />
            </div>
            <SkeletonShimmer lines={3} />
        </div>
    )
}
