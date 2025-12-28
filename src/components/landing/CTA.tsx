'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { LouisOwl } from '@/components/mascot'

export function CTA() {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })

    return (
        <section className="py-20 bg-brand-500 text-white relative overflow-hidden" ref={ref}>
            {/* Animated background decoration */}
            <div className="absolute inset-0 overflow-hidden">
                <motion.div
                    className="absolute top-0 right-0 w-96 h-96 bg-gold-500 rounded-full blur-3xl opacity-20"
                    animate={{
                        x: [0, 30, 0],
                        y: [0, -30, 0],
                        scale: [1, 1.1, 1],
                    }}
                    transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ transform: 'translate(50%, -50%)' }}
                />
                <motion.div
                    className="absolute bottom-0 left-0 w-96 h-96 bg-beige-500 rounded-full blur-3xl opacity-20"
                    animate={{
                        x: [0, -30, 0],
                        y: [0, 30, 0],
                        scale: [1, 1.2, 1],
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ transform: 'translate(-50%, 50%)' }}
                />
            </div>

            <div className="container mx-auto px-4 relative">
                <div className="max-w-3xl mx-auto text-center">
                    {/* Louis with megaphone */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={inView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ type: 'spring', stiffness: 200 }}
                        className="mb-6"
                    >
                        <LouisOwl
                            pose="celebrating"
                            size="lg"
                            message="Join 2,000+ students!"
                            showMessage
                        />
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="text-3xl md:text-4xl font-display font-bold mb-6"
                    >
                        Ready to Simplify Your Life in France?
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.4, duration: 0.5 }}
                        className="text-lg text-beige-200 mb-8 max-w-xl mx-auto"
                    >
                        Join 2,000+ international students who chose the stress-free path to their French adventure.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.6, duration: 0.5 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        <Link href="/signup">
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Button
                                    size="lg"
                                    className="bg-gold-500 hover:bg-gold-600 text-brand-900 font-semibold px-8 h-12 relative overflow-hidden group"
                                >
                                    {/* Shimmer effect */}
                                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                                    Get Started Today
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Button>
                            </motion.div>
                        </Link>
                        <Link href="/contact">
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Button
                                    size="lg"
                                    variant="outline"
                                    className="border-white/30 text-white hover:bg-white/10 h-12"
                                >
                                    <MessageCircle className="mr-2 h-5 w-5" />
                                    Talk to Our Team
                                </Button>
                            </motion.div>
                        </Link>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
