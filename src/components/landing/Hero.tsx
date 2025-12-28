'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Shield, Clock, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { LouisOwl } from '@/components/mascot'
import { FloatingElement } from '@/components/animations'

export function Hero() {
    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-brand-500 via-brand-600 to-brand-700 text-white">
            {/* Animated Background Blobs */}
            <div className="absolute inset-0 overflow-hidden">
                <motion.div
                    className="absolute top-0 left-0 w-96 h-96 bg-gold-500 rounded-full blur-3xl opacity-20"
                    animate={{
                        x: [0, 50, 0],
                        y: [0, 30, 0],
                        scale: [1, 1.1, 1],
                    }}
                    transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ transform: 'translate(-50%, -50%)' }}
                />
                <motion.div
                    className="absolute bottom-0 right-0 w-96 h-96 bg-beige-500 rounded-full blur-3xl opacity-20"
                    animate={{
                        x: [0, -50, 0],
                        y: [0, -30, 0],
                        scale: [1, 1.2, 1],
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ transform: 'translate(50%, 50%)' }}
                />
            </div>

            {/* Floating French Icons */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {['🥐', '🗼', '🍷', '📚', '🎨'].map((icon, i) => (
                    <motion.div
                        key={i}
                        className="absolute text-3xl opacity-10"
                        initial={{ y: '120%', x: `${20 + i * 15}%` }}
                        animate={{ y: '-10%' }}
                        transition={{
                            duration: 20 + i * 3,
                            repeat: Infinity,
                            delay: i * 2,
                            ease: 'linear',
                        }}
                    >
                        {icon}
                    </motion.div>
                ))}
            </div>

            <div className="container mx-auto px-4 py-20 md:py-28 relative">
                <div className="max-w-4xl mx-auto text-center">
                    {/* Badge with Animation */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6"
                    >
                        <span className="text-gold-400 text-sm font-medium">🎓 Trusted by 2,000+ Students</span>
                    </motion.div>

                    {/* Louis the Owl - Greeting */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
                        className="mb-6"
                    >
                        <FloatingElement duration={4} distance={8}>
                            <div className="flex items-center justify-center gap-4">
                                <LouisOwl
                                    pose="waving"
                                    size="lg"
                                    message="Bonjour! Ready to start your French adventure?"
                                    showMessage
                                />
                            </div>
                        </FloatingElement>
                    </motion.div>

                    {/* Heading */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight mb-6"
                    >
                        Your All-in-One Guide to{' '}
                        <motion.span
                            className="text-gold-400 inline-block"
                            animate={{
                                textShadow: [
                                    '0 0 20px rgba(212,175,55,0)',
                                    '0 0 20px rgba(212,175,55,0.3)',
                                    '0 0 20px rgba(212,175,55,0)'
                                ]
                            }}
                            transition={{ duration: 3, repeat: Infinity }}
                        >
                            Student Life in France
                        </motion.span>
                    </motion.h1>

                    {/* Subheading */}
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                        className="text-lg md:text-xl text-beige-200 max-w-2xl mx-auto mb-8"
                    >
                        Housing, banking, admin—simplified. Join thousands of international students
                        who made their transition to France stress-free.
                    </motion.p>

                    {/* CTAs with Animations */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.6 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
                    >
                        <Link href="/pricing">
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Button
                                    size="lg"
                                    className="bg-gold-500 hover:bg-gold-600 text-brand-900 font-semibold px-8 h-12 text-base relative overflow-hidden group"
                                >
                                    {/* Shimmer effect */}
                                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                                    View Packages
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Button>
                            </motion.div>
                        </Link>
                        <Link href="#how-it-works">
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Button
                                    size="lg"
                                    variant="outline"
                                    className="border-white/30 text-white hover:bg-white/10 h-12 text-base"
                                >
                                    How It Works
                                </Button>
                            </motion.div>
                        </Link>
                    </motion.div>

                    {/* Trust indicators with stagger */}
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={{
                            visible: {
                                transition: { staggerChildren: 0.1, delayChildren: 0.8 }
                            }
                        }}
                        className="flex flex-wrap items-center justify-center gap-6 text-sm"
                    >
                        {[
                            { icon: Shield, text: 'Verified Housing' },
                            { icon: Clock, text: '15-Day Banking' },
                            { icon: Users, text: '24/7 Support' },
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                variants={{
                                    hidden: { opacity: 0, y: 20 },
                                    visible: { opacity: 1, y: 0 }
                                }}
                                whileHover={{ scale: 1.1 }}
                                className="flex items-center gap-2 cursor-default"
                            >
                                <item.icon className="h-5 w-5 text-gold-400" />
                                <span className="text-beige-200">{item.text}</span>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* Animated Wave */}
            <div className="absolute bottom-0 left-0 right-0">
                <motion.svg
                    viewBox="0 0 1440 120"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-full h-auto"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 0.5 }}
                >
                    <motion.path
                        d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
                        fill="white"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ delay: 1, duration: 1.5, ease: 'easeInOut' }}
                    />
                </motion.svg>
            </div>
        </section>
    )
}
