'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
    Home,
    CreditCard,
    FileText,
    Briefcase,
    Users,
    Headphones
} from 'lucide-react'
import { FEATURES } from '@/data/mockTestimonials'
import { LouisOwl, OwlPose } from '@/components/mascot'
import { Tilt3DCard } from '@/components/animations'

const iconMap: Record<string, React.FC<{ className?: string }>> = {
    Home,
    CreditCard,
    FileText,
    Briefcase,
    Users,
    Headphones,
}

// Louis poses for each feature
const owlPoses: OwlPose[] = ['guiding', 'reading', 'thinking', 'watching', 'celebrating', 'waving']

export function Features() {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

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
                        Everything You Need to Thrive in France
                    </h2>
                    <p className="text-muted-foreground text-lg">
                        From finding your perfect apartment to opening a bank account,
                        we've got every aspect of your student life covered.
                    </p>
                </motion.div>

                {/* Features grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {FEATURES.map((feature, index) => {
                        const Icon = iconMap[feature.icon] || Home
                        const owlPose = owlPoses[index % owlPoses.length]

                        return (
                            <motion.div
                                key={feature.id}
                                initial={{ opacity: 0, y: 50 }}
                                animate={inView ? { opacity: 1, y: 0 } : {}}
                                transition={{
                                    delay: index * 0.1,
                                    duration: 0.5,
                                    type: 'spring',
                                    stiffness: 100
                                }}
                            >
                                <Tilt3DCard intensity={5}>
                                    <div className="group p-6 rounded-2xl bg-white border border-border hover:border-brand-200 hover:shadow-xl transition-all duration-300 h-full">
                                        <div className="flex items-start gap-4">
                                            <motion.div
                                                whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                                                transition={{ duration: 0.3 }}
                                                className="flex-shrink-0 w-12 h-12 rounded-xl bg-brand-50 group-hover:bg-brand-100 flex items-center justify-center transition-colors"
                                            >
                                                <Icon className="h-6 w-6 text-brand-500" />
                                            </motion.div>
                                            <div className="flex-1">
                                                <h3 className="text-lg font-semibold text-foreground mb-2">
                                                    {feature.title}
                                                </h3>
                                                <p className="text-muted-foreground text-sm leading-relaxed">
                                                    {feature.description}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Louis appears on hover */}
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0 }}
                                            whileHover={{ opacity: 1, scale: 1 }}
                                            className="absolute bottom-4 right-4 pointer-events-none"
                                        >
                                            <LouisOwl pose={owlPose} size="xs" />
                                        </motion.div>
                                    </div>
                                </Tilt3DCard>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
