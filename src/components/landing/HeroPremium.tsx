'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, ArrowDown, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

// Noise SVG filter
const NoiseFilter = () => (
    <svg className="hidden">
        <filter id="noise">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
        </filter>
    </svg>
)

// Animated gradient orbs
function GradientOrbs() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {/* Primary orb */}
            <motion.div
                className="absolute w-[800px] h-[800px] rounded-full opacity-30"
                style={{
                    background: 'radial-gradient(circle, rgba(212,175,55,0.4) 0%, rgba(30,58,95,0.2) 50%, transparent 70%)',
                    filter: 'blur(60px)',
                }}
                animate={{
                    x: ['-20%', '10%', '-20%'],
                    y: ['-20%', '20%', '-20%'],
                    scale: [1, 1.2, 1],
                }}
                transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
            />
            {/* Secondary orb */}
            <motion.div
                className="absolute right-0 bottom-0 w-[600px] h-[600px] rounded-full opacity-20"
                style={{
                    background: 'radial-gradient(circle, rgba(230,210,177,0.4) 0%, rgba(30,58,95,0.1) 60%, transparent 70%)',
                    filter: 'blur(80px)',
                }}
                animate={{
                    x: ['20%', '-10%', '20%'],
                    y: ['20%', '-10%', '20%'],
                    scale: [1.2, 1, 1.2],
                }}
                transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
            />
            {/* Accent orb */}
            <motion.div
                className="absolute top-1/2 left-1/2 w-[400px] h-[400px] rounded-full opacity-15"
                style={{
                    background: 'radial-gradient(circle, rgba(212,175,55,0.6) 0%, transparent 60%)',
                    filter: 'blur(40px)',
                    transform: 'translate(-50%, -50%)',
                }}
                animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.15, 0.25, 0.15],
                }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            />
        </div>
    )
}

// Grid lines background
function GridBackground() {
    return (
        <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
                backgroundImage: `
          linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
        `,
                backgroundSize: '100px 100px',
            }}
        />
    )
}

// Animated text reveal
function TextReveal({ children, delay = 0 }: { children: string; delay?: number }) {
    return (
        <span className="inline-block overflow-hidden">
            <motion.span
                className="inline-block"
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                    duration: 0.8,
                    delay,
                    ease: [0.22, 1, 0.36, 1],
                }}
            >
                {children}
            </motion.span>
        </span>
    )
}

// Magnetic button effect
function MagneticButton({ children, href }: { children: React.ReactNode; href: string }) {
    const ref = useRef<HTMLAnchorElement>(null)
    const x = useMotionValue(0)
    const y = useMotionValue(0)

    const springConfig = { stiffness: 150, damping: 15 }
    const springX = useSpring(x, springConfig)
    const springY = useSpring(y, springConfig)

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!ref.current) return
        const rect = ref.current.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2
        x.set((e.clientX - centerX) * 0.3)
        y.set((e.clientY - centerY) * 0.3)
    }

    const handleMouseLeave = () => {
        x.set(0)
        y.set(0)
    }

    return (
        <motion.a
            ref={ref}
            href={href}
            style={{ x: springX, y: springY }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="inline-block"
        >
            {children}
        </motion.a>
    )
}

// Scroll indicator
function ScrollIndicator() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
            <span className="text-xs uppercase tracking-[0.3em] text-white/40">Scroll</span>
            <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            >
                <ArrowDown className="h-4 w-4 text-white/40" />
            </motion.div>
        </motion.div>
    )
}

// Floating badge component
function FloatingBadge() {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full 
                 bg-white/5 backdrop-blur-md border border-white/10
                 text-sm text-white/80"
        >
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            >
                <Sparkles className="h-4 w-4 text-gold-400" />
            </motion.div>
            <span>Trusted by 2,000+ international students</span>
        </motion.div>
    )
}

export function HeroPremium() {
    const containerRef = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end start']
    })

    const y = useTransform(scrollYProgress, [0, 1], [0, 200])
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
    const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95])

    return (
        <section
            ref={containerRef}
            className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0f1a]"
        >
            <NoiseFilter />

            {/* Noise overlay */}
            <div
                className="absolute inset-0 opacity-[0.015] pointer-events-none z-10"
                style={{ filter: 'url(#noise)' }}
            />

            {/* Grid background */}
            <GridBackground />

            {/* Gradient orbs */}
            <GradientOrbs />

            {/* Vignette effect */}
            <div
                className="absolute inset-0 pointer-events-none z-20"
                style={{
                    background: 'radial-gradient(ellipse at center, transparent 0%, rgba(10,15,26,0.4) 70%, rgba(10,15,26,0.8) 100%)'
                }}
            />

            {/* Content */}
            <motion.div
                style={{ y, opacity, scale }}
                className="relative z-30 container mx-auto px-4 text-center"
            >
                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="mb-8"
                >
                    <FloatingBadge />
                </motion.div>

                {/* Main headline */}
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white mb-6 leading-[0.9] tracking-tight">
                    <div className="overflow-hidden">
                        <TextReveal delay={0.2}>Your</TextReveal>{' '}
                        <TextReveal delay={0.3}>Gateway</TextReveal>{' '}
                        <TextReveal delay={0.4}>to</TextReveal>
                    </div>
                    <div className="overflow-hidden mt-2">
                        <motion.span
                            initial={{ y: '100%', opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                            className="inline-block bg-gradient-to-r from-gold-400 via-gold-300 to-beige-300 bg-clip-text text-transparent"
                        >
                            Student Life in France
                        </motion.span>
                    </div>
                </h1>

                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                    className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-12 leading-relaxed"
                >
                    Housing. Banking. Administration. We handle the complexity
                    so you can focus on what matters—your education.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 0.6 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <MagneticButton href="/pricing">
                        <Button
                            size="lg"
                            className="relative group bg-gradient-to-r from-gold-500 to-gold-400 hover:from-gold-400 hover:to-gold-300 
                         text-brand-900 font-semibold px-8 h-14 text-base rounded-full
                         shadow-[0_0_40px_rgba(212,175,55,0.3)] hover:shadow-[0_0_60px_rgba(212,175,55,0.5)]
                         transition-all duration-300"
                        >
                            <span className="relative z-10">Get Started</span>
                            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </MagneticButton>

                    <MagneticButton href="#services">
                        <Button
                            size="lg"
                            variant="ghost"
                            className="text-white/70 hover:text-white hover:bg-white/5 
                         border border-white/10 hover:border-white/20
                         h-14 px-8 text-base rounded-full transition-all duration-300"
                        >
                            Explore Services
                        </Button>
                    </MagneticButton>
                </motion.div>

                {/* Stats */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.4 }}
                    className="mt-20 grid grid-cols-3 gap-8 max-w-2xl mx-auto"
                >
                    {[
                        { value: '2,000+', label: 'Students' },
                        { value: '15 Days', label: 'Avg. Setup' },
                        { value: '50+', label: 'Partners' },
                    ].map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.5 + index * 0.1 }}
                            className="text-center"
                        >
                            <div className="text-2xl md:text-3xl font-display font-bold text-white mb-1">
                                {stat.value}
                            </div>
                            <div className="text-xs uppercase tracking-[0.2em] text-white/40">
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>

            {/* Scroll indicator */}
            <ScrollIndicator />

            {/* Bottom gradient fade */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0f1a] to-transparent z-20" />
        </section>
    )
}
