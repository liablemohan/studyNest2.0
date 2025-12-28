'use client'

import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'
import React, { useRef, ReactNode } from 'react'
import { cn } from '@/lib/utils'

// ===========================================
// CARD 3D TILT EFFECT
// ===========================================
interface Tilt3DCardProps {
    children: ReactNode
    className?: string
    intensity?: number
}

export function Tilt3DCard({ children, className, intensity = 10 }: Tilt3DCardProps) {
    const ref = useRef<HTMLDivElement>(null)
    const x = useMotionValue(0)
    const y = useMotionValue(0)

    const rotateX = useTransform(y, [-100, 100], [intensity, -intensity])
    const rotateY = useTransform(x, [-100, 100], [-intensity, intensity])

    const springConfig = { stiffness: 300, damping: 30 }
    const springRotateX = useSpring(rotateX, springConfig)
    const springRotateY = useSpring(rotateY, springConfig)

    function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
        if (!ref.current) return
        const rect = ref.current.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2
        x.set(e.clientX - centerX)
        y.set(e.clientY - centerY)
    }

    function handleMouseLeave() {
        x.set(0)
        y.set(0)
    }

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX: springRotateX,
                rotateY: springRotateY,
                transformStyle: 'preserve-3d',
            }}
            whileHover={{ scale: 1.02 }}
            className={cn('transition-shadow hover:shadow-xl', className)}
        >
            {children}
        </motion.div>
    )
}

// ===========================================
// MAGNETIC BUTTON
// ===========================================
interface MagneticButtonProps {
    children: ReactNode
    className?: string
    strength?: number
}

export function MagneticButton({ children, className, strength = 0.3 }: MagneticButtonProps) {
    const ref = useRef<HTMLButtonElement>(null)
    const x = useMotionValue(0)
    const y = useMotionValue(0)

    const springConfig = { stiffness: 150, damping: 15 }
    const springX = useSpring(x, springConfig)
    const springY = useSpring(y, springConfig)

    function handleMouseMove(e: React.MouseEvent<HTMLButtonElement>) {
        if (!ref.current) return
        const rect = ref.current.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2
        x.set((e.clientX - centerX) * strength)
        y.set((e.clientY - centerY) * strength)
    }

    function handleMouseLeave() {
        x.set(0)
        y.set(0)
    }

    return (
        <motion.button
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ x: springX, y: springY }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={className}
        >
            {children}
        </motion.button>
    )
}

// ===========================================
// SHIMMER BUTTON
// ===========================================
interface ShimmerButtonProps {
    children: ReactNode
    className?: string
    shimmerColor?: string
}

export function ShimmerButton({
    children,
    className,
    shimmerColor = 'rgba(255,255,255,0.3)'
}: ShimmerButtonProps) {
    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={cn('relative overflow-hidden', className)}
        >
            <motion.div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: `linear-gradient(90deg, transparent, ${shimmerColor}, transparent)`,
                }}
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
            />
            {children}
        </motion.button>
    )
}

// ===========================================
// FLOATING ELEMENT
// ===========================================
interface FloatingElementProps {
    children: ReactNode
    className?: string
    duration?: number
    distance?: number
}

export function FloatingElement({
    children,
    className,
    duration = 3,
    distance = 10
}: FloatingElementProps) {
    return (
        <motion.div
            animate={{
                y: [0, -distance, 0],
            }}
            transition={{
                duration,
                repeat: Infinity,
                ease: 'easeInOut',
            }}
            className={className}
        >
            {children}
        </motion.div>
    )
}

// ===========================================
// STAGGER CONTAINER
// ===========================================
interface StaggerContainerProps {
    children: ReactNode
    className?: string
    staggerDelay?: number
}

export function StaggerContainer({
    children,
    className,
    staggerDelay = 0.1
}: StaggerContainerProps) {
    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={{
                hidden: { opacity: 0 },
                visible: {
                    opacity: 1,
                    transition: {
                        staggerChildren: staggerDelay,
                    },
                },
            }}
            className={className}
        >
            {children}
        </motion.div>
    )
}

// ===========================================
// STAGGER ITEM
// ===========================================
interface StaggerItemProps {
    children: ReactNode
    className?: string
}

export function StaggerItem({ children, className }: StaggerItemProps) {
    return (
        <motion.div
            variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                        type: 'spring',
                        stiffness: 100,
                    }
                },
            }}
            className={className}
        >
            {children}
        </motion.div>
    )
}

// ===========================================
// PARALLAX ELEMENT
// ===========================================
interface ParallaxElementProps {
    children: ReactNode
    className?: string
    speed?: number // 1 = normal, < 1 = slower, > 1 = faster
}

export function ParallaxElement({
    children,
    className,
    speed = 0.5
}: ParallaxElementProps) {
    const y = useMotionValue(0)

    React.useEffect(() => {
        function handleScroll() {
            y.set(window.scrollY * speed)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [speed, y])

    return (
        <motion.div style={{ y }} className={className}>
            {children}
        </motion.div>
    )
}

// ===========================================
// REVEAL ON SCROLL
// ===========================================
interface RevealOnScrollProps {
    children: ReactNode
    className?: string
    direction?: 'up' | 'down' | 'left' | 'right'
    delay?: number
}

export function RevealOnScroll({
    children,
    className,
    direction = 'up',
    delay = 0
}: RevealOnScrollProps) {
    const directionMap = {
        up: { y: 50 },
        down: { y: -50 },
        left: { x: 50 },
        right: { x: -50 },
    }

    return (
        <motion.div
            initial={{
                opacity: 0,
                ...directionMap[direction]
            }}
            whileInView={{
                opacity: 1,
                x: 0,
                y: 0
            }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{
                duration: 0.6,
                delay,
                type: 'spring',
                stiffness: 100
            }}
            className={className}
        >
            {children}
        </motion.div>
    )
}

// ===========================================
// PULSE ANIMATION
// ===========================================
interface PulseProps {
    children: ReactNode
    className?: string
}

export function Pulse({ children, className }: PulseProps) {
    return (
        <motion.div
            animate={{
                scale: [1, 1.05, 1],
            }}
            transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
            }}
            className={className}
        >
            {children}
        </motion.div>
    )
}

// ===========================================
// SHAKE ON ERROR
// ===========================================
interface ShakeOnErrorProps {
    children: ReactNode
    error?: boolean
    className?: string
}

export function ShakeOnError({ children, error, className }: ShakeOnErrorProps) {
    return (
        <motion.div
            animate={error ? {
                x: [0, -10, 10, -10, 10, 0],
            } : {}}
            transition={{ duration: 0.4 }}
            className={className}
        >
            {children}
        </motion.div>
    )
}

// ===========================================
// GRADIENT BLOB BACKGROUND
// ===========================================
export function GradientBlobs({ className }: { className?: string }) {
    return (
        <div className={cn('absolute inset-0 overflow-hidden pointer-events-none', className)}>
            <motion.div
                className="absolute w-96 h-96 bg-brand-200 rounded-full blur-3xl opacity-20"
                animate={{
                    x: [0, 100, 0],
                    y: [0, -100, 0],
                    scale: [1, 1.2, 1],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
                style={{ top: '10%', left: '20%' }}
            />
            <motion.div
                className="absolute w-96 h-96 bg-gold-200 rounded-full blur-3xl opacity-20"
                animate={{
                    x: [0, -100, 0],
                    y: [0, 100, 0],
                    scale: [1, 1.3, 1],
                }}
                transition={{
                    duration: 25,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
                style={{ bottom: '10%', right: '20%' }}
            />
        </div>
    )
}

// ===========================================
// FLOATING PARTICLES
// ===========================================
interface FloatingParticlesProps {
    icons?: string[]
    count?: number
    className?: string
}

export function FloatingParticles({
    icons = ['🥐', '🗼', '🍷', '🧀', '🎨', '📚'],
    count = 6,
    className
}: FloatingParticlesProps) {
    return (
        <div className={cn('absolute inset-0 overflow-hidden pointer-events-none', className)}>
            {icons.slice(0, count).map((icon, i) => (
                <motion.div
                    key={i}
                    className="absolute text-4xl opacity-10"
                    initial={{
                        x: `${(i * 20) % 100}%`,
                        y: '110%',
                    }}
                    animate={{
                        y: '-10%',
                    }}
                    transition={{
                        duration: 15 + Math.random() * 10,
                        repeat: Infinity,
                        delay: i * 2,
                        ease: 'linear',
                    }}
                >
                    {icon}
                </motion.div>
            ))}
        </div>
    )
}
