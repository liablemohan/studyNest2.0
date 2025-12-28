'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

const steps = [
    {
        number: '01',
        title: 'Sign Up',
        description: 'Create your account in 2 minutes. Tell us about your needs and destination city.',
    },
    {
        number: '02',
        title: 'Choose Services',
        description: 'Select from our range of services—housing, banking, admin, or get the complete package.',
    },
    {
        number: '03',
        title: 'Upload Documents',
        description: 'Securely upload your documents. Our team verifies and prepares everything.',
    },
    {
        number: '04',
        title: 'We Handle It',
        description: 'Sit back while we coordinate with banks, landlords, and offices on your behalf.',
    },
]

export function ProcessPremium() {
    const ref = useRef<HTMLDivElement>(null)
    const isInView = useInView(ref, { once: true, margin: '-100px' })

    return (
        <section
            ref={ref}
            className="relative py-32 bg-gradient-to-b from-[#0a0f1a] to-[#0f1520] overflow-hidden"
        >
            {/* Accent line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />

            <div className="container mx-auto px-4">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-3xl mx-auto mb-24"
                >
                    <span className="text-xs uppercase tracking-[0.3em] text-gold-400/80 mb-4 block">
                        How It Works
                    </span>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white leading-[1.1]">
                        Simple process,{' '}
                        <span className="text-white/40">powerful results</span>
                    </h2>
                </motion.div>

                {/* Steps */}
                <div className="max-w-4xl mx-auto">
                    {steps.map((step, index) => (
                        <motion.div
                            key={step.number}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.6, delay: index * 0.15 }}
                            className={`relative flex items-start gap-8 mb-16 last:mb-0 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                                }`}
                        >
                            {/* Number */}
                            <div className="flex-shrink-0">
                                <div className="relative">
                                    <span className="text-7xl md:text-8xl font-display font-bold text-white/5">
                                        {step.number}
                                    </span>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-4 h-4 rounded-full bg-gold-400 shadow-[0_0_20px_rgba(212,175,55,0.5)]" />
                                    </div>
                                </div>
                            </div>

                            {/* Content */}
                            <div className={`flex-1 pt-4 ${index % 2 === 0 ? 'text-left' : 'text-right'}`}>
                                <h3 className="text-2xl font-display font-semibold text-white mb-3">
                                    {step.title}
                                </h3>
                                <p className="text-white/50 max-w-sm">
                                    {step.description}
                                </p>
                            </div>

                            {/* Connector line */}
                            {index < steps.length - 1 && (
                                <div className="absolute left-[2.5rem] top-20 w-px h-20 bg-gradient-to-b from-white/10 to-transparent hidden md:block" />
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export function CTAPremium() {
    const ref = useRef<HTMLDivElement>(null)
    const isInView = useInView(ref, { once: true, margin: '-100px' })

    return (
        <section
            ref={ref}
            className="relative py-32 bg-[#0a0f1a] overflow-hidden"
        >
            {/* Background gradient */}
            <div
                className="absolute inset-0 opacity-30"
                style={{
                    background: 'radial-gradient(ellipse at bottom, rgba(212,175,55,0.15) 0%, transparent 60%)',
                }}
            />

            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="relative max-w-4xl mx-auto"
                >
                    {/* Main card */}
                    <div
                        className="relative p-12 md:p-16 rounded-[2rem] border border-white/10 
                       bg-gradient-to-br from-white/[0.05] to-transparent backdrop-blur-sm
                       overflow-hidden"
                    >
                        {/* Decorative elements */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-gold-400/10 rounded-full blur-[100px]" />
                        <div className="absolute bottom-0 left-0 w-48 h-48 bg-beige-400/10 rounded-full blur-[80px]" />

                        <div className="relative z-10 text-center">
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: 0.2 }}
                                className="text-3xl md:text-5xl font-display font-bold text-white mb-6 leading-tight"
                            >
                                Ready to start your{' '}
                                <span className="bg-gradient-to-r from-gold-400 to-beige-300 bg-clip-text text-transparent">
                                    French adventure
                                </span>
                                ?
                            </motion.h2>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: 0.3 }}
                                className="text-lg text-white/50 mb-10 max-w-xl mx-auto"
                            >
                                Join 2,000+ international students who've simplified their move to France with StudyNest.
                            </motion.p>

                            {/* Benefits */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: 0.4 }}
                                className="flex flex-wrap justify-center gap-6 mb-10"
                            >
                                {[
                                    'Free consultation',
                                    'No hidden fees',
                                    '24/7 support',
                                ].map((benefit) => (
                                    <div key={benefit} className="flex items-center gap-2 text-sm text-white/70">
                                        <CheckCircle className="h-4 w-4 text-gold-400" />
                                        {benefit}
                                    </div>
                                ))}
                            </motion.div>

                            {/* CTA Button */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: 0.5 }}
                            >
                                <Link href="/signup">
                                    <Button
                                        size="lg"
                                        className="bg-gradient-to-r from-gold-500 to-gold-400 hover:from-gold-400 hover:to-gold-300 
                               text-brand-900 font-semibold px-10 h-14 text-base rounded-full
                               shadow-[0_0_40px_rgba(212,175,55,0.3)] hover:shadow-[0_0_60px_rgba(212,175,55,0.5)]
                               transition-all duration-300"
                                    >
                                        Get Started Free
                                        <ArrowRight className="ml-2 h-5 w-5" />
                                    </Button>
                                </Link>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
