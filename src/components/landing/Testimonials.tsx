'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'
import { MOCK_TESTIMONIALS } from '@/data/mockTestimonials'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Tilt3DCard } from '@/components/animations'

export function Testimonials() {
    const [currentIndex, setCurrentIndex] = useState(0)
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

    const nextTestimonial = () => {
        setCurrentIndex((prev) => (prev + 1) % MOCK_TESTIMONIALS.length)
    }

    const prevTestimonial = () => {
        setCurrentIndex((prev) =>
            prev === 0 ? MOCK_TESTIMONIALS.length - 1 : prev - 1
        )
    }

    return (
        <section className="py-20 bg-white" ref={ref}>
            <div className="container mx-auto px-4">
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-2xl mx-auto mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-500 mb-4">
                        What Students Say About Us
                    </h2>
                    <p className="text-muted-foreground text-lg">
                        Join thousands of international students who made their dream of studying in France a reality.
                    </p>
                </motion.div>

                {/* Desktop: Grid view */}
                <div className="hidden md:grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                    {MOCK_TESTIMONIALS.slice(0, 3).map((testimonial, index) => (
                        <motion.div
                            key={testimonial.id}
                            initial={{ opacity: 0, y: 50 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: index * 0.15, duration: 0.5 }}
                        >
                            <Tilt3DCard intensity={5}>
                                <TestimonialCard testimonial={testimonial} />
                            </Tilt3DCard>
                        </motion.div>
                    ))}
                </div>

                {/* Mobile: Animated Carousel */}
                <div className="md:hidden">
                    <div className="relative overflow-hidden">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentIndex}
                                initial={{ opacity: 0, x: 100 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -100 }}
                                transition={{ duration: 0.3 }}
                            >
                                <TestimonialCard testimonial={MOCK_TESTIMONIALS[currentIndex]} />
                            </motion.div>
                        </AnimatePresence>

                        {/* Navigation */}
                        <div className="flex items-center justify-center gap-4 mt-6">
                            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                                <Button
                                    variant="outline"
                                    size="icon"
                                    onClick={prevTestimonial}
                                    className="rounded-full"
                                >
                                    <ChevronLeft className="h-4 w-4" />
                                </Button>
                            </motion.div>

                            <div className="flex gap-2">
                                {MOCK_TESTIMONIALS.map((_, index) => (
                                    <motion.button
                                        key={index}
                                        onClick={() => setCurrentIndex(index)}
                                        whileHover={{ scale: 1.2 }}
                                        animate={{
                                            scale: index === currentIndex ? 1.2 : 1,
                                            backgroundColor: index === currentIndex ? '#1E3A5F' : '#d1dbe8'
                                        }}
                                        className="w-2 h-2 rounded-full transition-colors"
                                    />
                                ))}
                            </div>

                            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                                <Button
                                    variant="outline"
                                    size="icon"
                                    onClick={nextTestimonial}
                                    className="rounded-full"
                                >
                                    <ChevronRight className="h-4 w-4" />
                                </Button>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

function TestimonialCard({ testimonial }: { testimonial: typeof MOCK_TESTIMONIALS[0] }) {
    return (
        <div className="bg-beige-50 rounded-2xl p-6 relative h-full hover:shadow-lg transition-shadow">
            {/* Quote icon */}
            <motion.div
                initial={{ rotate: -10, opacity: 0.3 }}
                whileHover={{ rotate: 0, opacity: 0.5 }}
                transition={{ duration: 0.3 }}
            >
                <Quote className="absolute top-4 right-4 h-8 w-8 text-brand-100" />
            </motion.div>

            {/* Rating with animation */}
            <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                    >
                        <Star
                            className={cn(
                                'h-4 w-4',
                                i < testimonial.rating
                                    ? 'text-gold-500 fill-gold-500'
                                    : 'text-gray-300'
                            )}
                        />
                    </motion.div>
                ))}
            </div>

            {/* Quote */}
            <p className="text-foreground text-sm leading-relaxed mb-6">
                "{testimonial.quote}"
            </p>

            {/* Author */}
            <div className="flex items-center gap-3">
                <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-12 h-12 rounded-full overflow-hidden bg-brand-100"
                >
                    {testimonial.avatar ? (
                        <Image
                            src={testimonial.avatar}
                            alt={testimonial.name}
                            width={48}
                            height={48}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-brand-500 font-medium">
                            {testimonial.name.charAt(0)}
                        </div>
                    )}
                </motion.div>
                <div>
                    <p className="font-medium text-foreground">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground">
                        {testimonial.university} • {testimonial.country}
                    </p>
                </div>
            </div>
        </div>
    )
}
