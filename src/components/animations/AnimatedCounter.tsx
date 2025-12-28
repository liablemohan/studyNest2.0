'use client'

import { useEffect, useState } from 'react'
import { motion, useSpring, useTransform, MotionValue } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

interface AnimatedCounterProps {
    value: number
    suffix?: string
    prefix?: string
    duration?: number
    className?: string
}

export function AnimatedCounter({
    value,
    suffix = '',
    prefix = '',
    duration = 2,
    className
}: AnimatedCounterProps) {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 })
    const [hasAnimated, setHasAnimated] = useState(false)

    const spring = useSpring(0, {
        stiffness: 50,
        damping: 30,
        duration: duration * 1000
    })

    const display = useTransform(spring, (current) =>
        Math.round(current).toLocaleString()
    )

    useEffect(() => {
        if (inView && !hasAnimated) {
            spring.set(value)
            setHasAnimated(true)
        }
    }, [inView, value, spring, hasAnimated])

    return (
        <span ref={ref} className={className}>
            {prefix}
            <motion.span>{display}</motion.span>
            {suffix}
        </span>
    )
}

// Arrow animation for before/after comparisons (e.g., 45 → 15 days)
interface AnimatedComparisonProps {
    from: number
    to: number
    suffix?: string
    className?: string
}

export function AnimatedComparison({
    from,
    to,
    suffix = '',
    className
}: AnimatedComparisonProps) {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 })

    return (
        <span ref={ref} className={className}>
            <motion.span
                initial={{ opacity: 0.5 }}
                animate={inView ? { opacity: 1 } : {}}
                className="line-through text-muted-foreground"
            >
                {from}{suffix}
            </motion.span>
            <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 }}
                className="mx-2"
            >
                →
            </motion.span>
            <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.5, type: 'spring' }}
                className="text-green-600 font-bold"
            >
                {to}{suffix}
            </motion.span>
        </span>
    )
}
