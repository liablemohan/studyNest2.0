'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { STATS } from '@/data/mockTestimonials'
import { AnimatedCounter } from '@/components/animations/AnimatedCounter'

export function Stats() {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })

    // Extract numeric value from stat string (e.g., "2,000+" -> 2000)
    const parseStatValue = (value: string): { num: number; suffix: string } => {
        const match = value.match(/(\d[\d,]*)(.*)/);
        if (match) {
            return {
                num: parseInt(match[1].replace(/,/g, '')),
                suffix: match[2]
            }
        }
        return { num: 0, suffix: value }
    }

    return (
        <section className="py-16 bg-beige-50" ref={ref}>
            <div className="container mx-auto px-4">
                <motion.div
                    initial="hidden"
                    animate={inView ? "visible" : "hidden"}
                    variants={{
                        visible: {
                            transition: { staggerChildren: 0.15 }
                        }
                    }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-8"
                >
                    {STATS.map((stat, index) => {
                        const { num, suffix } = parseStatValue(stat.value)

                        return (
                            <motion.div
                                key={index}
                                variants={{
                                    hidden: { opacity: 0, y: 30, scale: 0.9 },
                                    visible: {
                                        opacity: 1,
                                        y: 0,
                                        scale: 1,
                                        transition: {
                                            type: 'spring',
                                            stiffness: 100,
                                            damping: 15
                                        }
                                    }
                                }}
                                whileHover={{ scale: 1.05 }}
                                className="text-center p-6 rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow cursor-default"
                            >
                                <div className="text-3xl md:text-4xl font-display font-bold text-brand-500 mb-2">
                                    {num > 0 ? (
                                        <AnimatedCounter
                                            value={num}
                                            suffix={suffix}
                                            duration={2}
                                        />
                                    ) : (
                                        stat.value
                                    )}
                                </div>
                                <div className="text-sm font-medium text-foreground mb-1">
                                    {stat.label}
                                </div>
                                <div className="text-xs text-muted-foreground">
                                    {stat.description}
                                </div>
                            </motion.div>
                        )
                    })}
                </motion.div>
            </div>
        </section>
    )
}
