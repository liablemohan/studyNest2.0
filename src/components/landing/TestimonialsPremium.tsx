'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import { MOCK_TESTIMONIALS } from '@/data/mockTestimonials'

export function TestimonialsPremium() {
    const ref = useRef<HTMLDivElement>(null)
    const isInView = useInView(ref, { once: true, margin: '-100px' })
    const [activeIndex, setActiveIndex] = useState(0)

    const testimonials = MOCK_TESTIMONIALS.slice(0, 5)

    const next = () => setActiveIndex((prev) => (prev + 1) % testimonials.length)
    const prev = () => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)

    return (
        <section
            ref={ref}
            className="relative py-32 bg-[#0a0f1a] overflow-hidden"
        >
            {/* Background gradient */}
            <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                   w-[800px] h-[800px] rounded-full opacity-10"
                style={{
                    background: 'radial-gradient(circle, rgba(230,210,177,0.3) 0%, transparent 60%)',
                    filter: 'blur(100px)',
                }}
            />

            <div className="container mx-auto px-4">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-3xl mx-auto mb-20"
                >
                    <span className="text-xs uppercase tracking-[0.3em] text-gold-400/80 mb-4 block">
                        Testimonials
                    </span>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white leading-[1.1]">
                        Stories from{' '}
                        <span className="text-white/40">our students</span>
                    </h2>
                </motion.div>

                {/* Main testimonial display */}
                <div className="max-w-4xl mx-auto">
                    <div className="relative">
                        {/* Quote icon */}
                        <Quote className="absolute -top-8 -left-4 md:-left-12 h-16 w-16 text-white/5" />

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeIndex}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.4 }}
                                className="text-center"
                            >
                                {/* Stars */}
                                <div className="flex justify-center gap-1 mb-8">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`h-5 w-5 ${i < testimonials[activeIndex].rating
                                                    ? 'text-gold-400 fill-gold-400'
                                                    : 'text-white/20'
                                                }`}
                                        />
                                    ))}
                                </div>

                                {/* Quote */}
                                <blockquote className="text-2xl md:text-3xl lg:text-4xl font-display text-white leading-relaxed mb-12">
                                    "{testimonials[activeIndex].quote}"
                                </blockquote>

                                {/* Author */}
                                <div className="flex items-center justify-center gap-4">
                                    <div className="w-14 h-14 rounded-full overflow-hidden bg-white/10 border-2 border-white/20">
                                        {testimonials[activeIndex].avatar ? (
                                            <Image
                                                src={testimonials[activeIndex].avatar}
                                                alt={testimonials[activeIndex].name}
                                                width={56}
                                                height={56}
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-white font-medium">
                                                {testimonials[activeIndex].name.charAt(0)}
                                            </div>
                                        )}
                                    </div>
                                    <div className="text-left">
                                        <div className="text-white font-medium">
                                            {testimonials[activeIndex].name}
                                        </div>
                                        <div className="text-sm text-white/50">
                                            {testimonials[activeIndex].university} • {testimonials[activeIndex].country}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Navigation */}
                    <div className="flex items-center justify-center gap-4 mt-12">
                        <button
                            onClick={prev}
                            className="p-3 rounded-full border border-white/10 text-white/50 
                       hover:border-white/30 hover:text-white transition-all"
                        >
                            <ChevronLeft className="h-5 w-5" />
                        </button>

                        {/* Dots */}
                        <div className="flex gap-2">
                            {testimonials.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setActiveIndex(index)}
                                    className={`w-2 h-2 rounded-full transition-all duration-300 ${index === activeIndex
                                            ? 'bg-gold-400 w-8'
                                            : 'bg-white/20 hover:bg-white/40'
                                        }`}
                                />
                            ))}
                        </div>

                        <button
                            onClick={next}
                            className="p-3 rounded-full border border-white/10 text-white/50 
                       hover:border-white/30 hover:text-white transition-all"
                        >
                            <ChevronRight className="h-5 w-5" />
                        </button>
                    </div>
                </div>

                {/* Trust indicators */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mt-24 pt-12 border-t border-white/10"
                >
                    <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
                        {[
                            { value: '4.9/5', label: 'Average Rating' },
                            { value: '2,000+', label: 'Happy Students' },
                            { value: '50+', label: 'Countries' },
                            { value: '98%', label: 'Would Recommend' },
                        ].map((stat, index) => (
                            <div key={stat.label} className="text-center">
                                <div className="text-2xl md:text-3xl font-display font-bold text-white">
                                    {stat.value}
                                </div>
                                <div className="text-xs text-white/40 uppercase tracking-wider mt-1">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
