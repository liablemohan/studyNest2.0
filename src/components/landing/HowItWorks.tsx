'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
    ClipboardCheck,
    Upload,
    Sparkles,
    Plane
} from 'lucide-react'
import { HOW_IT_WORKS } from '@/data/mockTestimonials'
import { LouisOwl } from '@/components/mascot'

const iconMap: Record<string, React.FC<{ className?: string }>> = {
    ClipboardCheck,
    Upload,
    Sparkles,
    Plane,
}

export function HowItWorks() {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

    return (
        <section id="how-it-works" className="py-20 bg-beige-50" ref={ref}>
            <div className="container mx-auto px-4">
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-2xl mx-auto mb-16"
                >
                    <div className="flex justify-center mb-4">
                        <LouisOwl pose="guiding" size="md" />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-500 mb-4">
                        How StudyNest Works
                    </h2>
                    <p className="text-muted-foreground text-lg">
                        Getting started is simple. We handle the complexity so you can focus on your studies.
                    </p>
                </motion.div>

                {/* Steps */}
                <div className="max-w-5xl mx-auto">
                    <div className="grid md:grid-cols-4 gap-8 relative">
                        {/* Animated connector line */}
                        <motion.div
                            className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-0.5 bg-brand-200"
                            initial={{ scaleX: 0 }}
                            animate={inView ? { scaleX: 1 } : {}}
                            transition={{ duration: 1, delay: 0.5 }}
                            style={{ originX: 0 }}
                        />

                        {HOW_IT_WORKS.map((step, index) => {
                            const Icon = iconMap[step.icon] || ClipboardCheck
                            return (
                                <motion.div
                                    key={step.step}
                                    initial={{ opacity: 0, y: 50 }}
                                    animate={inView ? { opacity: 1, y: 0 } : {}}
                                    transition={{
                                        delay: index * 0.2,
                                        duration: 0.5,
                                        type: 'spring',
                                        stiffness: 100
                                    }}
                                    className="relative text-center"
                                >
                                    {/* Step circle with animation */}
                                    <motion.div
                                        whileHover={{ scale: 1.1, rotate: 5 }}
                                        className="relative z-10 mx-auto w-16 h-16 rounded-full bg-brand-500 flex items-center justify-center mb-4 cursor-pointer shadow-lg"
                                    >
                                        <Icon className="h-7 w-7 text-white" />

                                        {/* Pulse ring */}
                                        <motion.div
                                            className="absolute inset-0 rounded-full border-2 border-brand-500"
                                            animate={{
                                                scale: [1, 1.3, 1],
                                                opacity: [0.5, 0, 0.5],
                                            }}
                                            transition={{
                                                duration: 2,
                                                repeat: Infinity,
                                                delay: index * 0.5,
                                            }}
                                        />
                                    </motion.div>

                                    {/* Step number badge */}
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={inView ? { scale: 1 } : {}}
                                        transition={{ delay: index * 0.2 + 0.3, type: 'spring' }}
                                        className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 w-6 h-6 rounded-full bg-gold-500 text-brand-900 text-xs font-bold flex items-center justify-center z-20"
                                    >
                                        {step.step}
                                    </motion.div>

                                    {/* Content */}
                                    <h3 className="text-lg font-semibold text-foreground mb-2">
                                        {step.title}
                                    </h3>
                                    <p className="text-sm text-muted-foreground">
                                        {step.description}
                                    </p>
                                </motion.div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </section>
    )
}
