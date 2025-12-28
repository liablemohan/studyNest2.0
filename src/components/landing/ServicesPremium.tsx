'use client'

import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { Home, CreditCard, FileText, Briefcase, Shield, Clock, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'

const services = [
    {
        icon: Home,
        title: 'Housing',
        description: 'Verified apartments and student residences across France. No scams, no stress.',
        color: 'from-blue-500/20 to-purple-500/20',
        href: '/housing',
        stats: '500+ Listings',
    },
    {
        icon: CreditCard,
        title: 'Banking',
        description: 'Open a French bank account in 15 days instead of 45. Priority access to top banks.',
        color: 'from-emerald-500/20 to-teal-500/20',
        href: '/banking',
        stats: '15 Days',
    },
    {
        icon: FileText,
        title: 'Administration',
        description: 'CAF, visa renewals, social security—we handle the French bureaucracy for you.',
        color: 'from-orange-500/20 to-red-500/20',
        href: '/services',
        stats: '98% Success',
    },
    {
        icon: Briefcase,
        title: 'Job Assistance',
        description: 'CV translation, interview prep, and connections to student-friendly employers.',
        color: 'from-pink-500/20 to-rose-500/20',
        href: '/services',
        stats: '200+ Jobs',
    },
]

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
    const ref = useRef<HTMLDivElement>(null)
    const isInView = useInView(ref, { once: true, margin: '-100px' })

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 60 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.1 }}
        >
            <Link href={service.href}>
                <div className="group relative h-full">
                    {/* Card */}
                    <div
                        className="relative h-full p-8 rounded-3xl border border-white/10 
                       bg-white/[0.02] backdrop-blur-sm
                       hover:bg-white/[0.05] hover:border-white/20
                       transition-all duration-500 overflow-hidden cursor-pointer"
                    >
                        {/* Gradient background on hover */}
                        <div
                            className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 
                          group-hover:opacity-100 transition-opacity duration-500`}
                        />

                        {/* Content */}
                        <div className="relative z-10">
                            {/* Icon */}
                            <div className="mb-6 inline-flex">
                                <div className="p-3 rounded-2xl bg-white/5 border border-white/10
                              group-hover:bg-white/10 group-hover:border-white/20
                              transition-all duration-300">
                                    <service.icon className="h-6 w-6 text-white/70 group-hover:text-white transition-colors" />
                                </div>
                            </div>

                            {/* Title */}
                            <h3 className="text-xl font-display font-semibold text-white mb-3 
                           flex items-center gap-2">
                                {service.title}
                                <ArrowUpRight className="h-4 w-4 opacity-0 -translate-y-1 translate-x-1 
                                        group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0
                                        transition-all duration-300" />
                            </h3>

                            {/* Description */}
                            <p className="text-white/50 text-sm leading-relaxed mb-6">
                                {service.description}
                            </p>

                            {/* Stats badge */}
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full
                            bg-white/5 border border-white/10 text-xs text-white/60">
                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                                {service.stats}
                            </div>
                        </div>
                    </div>
                </div>
            </Link>
        </motion.div>
    )
}

export function ServicesPremium() {
    const containerRef = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'end start']
    })

    const y = useTransform(scrollYProgress, [0, 1], [100, -100])

    return (
        <section
            ref={containerRef}
            id="services"
            className="relative py-32 bg-[#0a0f1a] overflow-hidden"
        >
            {/* Background elements */}
            <motion.div
                style={{
                    y,
                    background: 'radial-gradient(circle, rgba(212,175,55,0.2) 0%, transparent 70%)',
                    filter: 'blur(80px)',
                }}
                className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full opacity-20"
            />

            <div className="container mx-auto px-4">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="max-w-3xl mb-20"
                >
                    <span className="text-xs uppercase tracking-[0.3em] text-gold-400/80 mb-4 block">
                        What We Do
                    </span>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white leading-[1.1] mb-6">
                        Everything you need,{' '}
                        <span className="text-white/40">nothing you don't.</span>
                    </h2>
                    <p className="text-lg text-white/50 max-w-xl">
                        We've simplified the complex journey of settling in France into four core services.
                    </p>
                </motion.div>

                {/* Services grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, index) => (
                        <ServiceCard key={service.title} service={service} index={index} />
                    ))}
                </div>

                {/* Bottom stats */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mt-20 pt-20 border-t border-white/10"
                >
                    <div className="grid md:grid-cols-4 gap-8">
                        {[
                            { icon: Shield, label: 'Verified Partners', value: '50+' },
                            { icon: Clock, label: 'Hours Saved', value: '100+' },
                            { icon: Home, label: 'Housing Options', value: '500+' },
                            { icon: CreditCard, label: 'Banks Connected', value: '8' },
                        ].map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.5 + index * 0.1 }}
                                className="flex items-center gap-4"
                            >
                                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                                    <stat.icon className="h-5 w-5 text-white/50" />
                                </div>
                                <div>
                                    <div className="text-2xl font-display font-bold text-white">
                                        {stat.value}
                                    </div>
                                    <div className="text-xs text-white/40 uppercase tracking-wider">
                                        {stat.label}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
