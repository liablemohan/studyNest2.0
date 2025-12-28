'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Link from 'next/link'
import {
    CreditCard,
    Clock,
    Shield,
    CheckCircle,
    ArrowRight,
    Building2,
    Smartphone,
    Globe,
    FileText
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { LouisOwl } from '@/components/mascot'
import { MOCK_SERVICES } from '@/data/mockServices'

// Get banking service from mock data
const bankingService = MOCK_SERVICES.find(s => s.slug === 'banking-setup')

const BANK_PARTNERS = [
    { name: 'BNP Paribas', logo: '🏦', type: 'Traditional', features: ['No min. deposit', 'Student accounts'] },
    { name: 'Société Générale', logo: '🏛️', type: 'Traditional', features: ['Multi-currency', 'Student offers'] },
    { name: 'Boursorama', logo: '📱', type: 'Online', features: ['No fees', '100% digital'] },
    { name: 'N26', logo: '💳', type: 'Neo-bank', features: ['Instant setup', 'Free card'] },
]

const BANKING_STEPS = [
    {
        icon: FileText,
        title: 'Document Preparation',
        description: 'We verify and prepare all required documents including passport, student certificate, and proof of address'
    },
    {
        icon: Building2,
        title: 'Bank Selection',
        description: 'Choose from our partner banks based on your needs - traditional, online, or neo-banks'
    },
    {
        icon: Clock,
        title: 'Fast-Track Appointment',
        description: 'Skip the queue with our priority booking at partner banks - typically within 3-5 days'
    },
    {
        icon: CreditCard,
        title: 'Account Activation',
        description: 'Receive your French bank account and debit card, ready to use for CAF, rent, and more'
    },
]

export default function BankingPage() {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

    return (
        <div className="py-12">
            <div className="container mx-auto px-4">
                {/* Hero */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center max-w-3xl mx-auto mb-16"
                >
                    <div className="flex justify-center mb-4">
                        <LouisOwl pose="celebrating" size="lg" message="Open your French bank account in 15 days!" />
                    </div>
                    <Badge className="bg-brand-100 text-brand-700 mb-4">Banking Services</Badge>
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-brand-500 mb-6">
                        Fast-Track Banking for Students
                    </h1>
                    <p className="text-lg text-muted-foreground mb-8">
                        Opening a French bank account usually takes 45 days. With StudyNest,
                        get it done in just 10-15 days through our trusted banking partners.
                    </p>

                    {/* Key Stats */}
                    <div className="flex flex-wrap justify-center gap-8 mb-8">
                        <div className="text-center">
                            <div className="text-3xl font-bold text-brand-500">45 → 15</div>
                            <div className="text-sm text-muted-foreground">Days Saved</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-brand-500">€69</div>
                            <div className="text-sm text-muted-foreground">Service Fee</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-brand-500">4+</div>
                            <div className="text-sm text-muted-foreground">Partner Banks</div>
                        </div>
                    </div>

                    <Link href="/signup">
                        <Button size="lg" className="bg-gold-500 hover:bg-gold-600 text-brand-900">
                            Get Started
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                    </Link>
                </motion.div>

                {/* How It Works */}
                <div className="mb-20" ref={ref}>
                    <h2 className="text-2xl font-display font-bold text-center text-brand-500 mb-12">
                        How Our Banking Service Works
                    </h2>
                    <div className="grid md:grid-cols-4 gap-8">
                        {BANKING_STEPS.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                animate={inView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: index * 0.1 }}
                                className="text-center relative"
                            >
                                {index < BANKING_STEPS.length - 1 && (
                                    <div className="hidden md:block absolute top-8 left-[60%] w-full h-0.5 bg-brand-200" />
                                )}
                                <motion.div
                                    whileHover={{ scale: 1.1 }}
                                    className="relative z-10 mx-auto w-16 h-16 rounded-full bg-brand-500 flex items-center justify-center mb-4"
                                >
                                    <step.icon className="h-7 w-7 text-white" />
                                </motion.div>
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 w-6 h-6 rounded-full bg-gold-500 text-brand-900 text-xs font-bold flex items-center justify-center">
                                    {index + 1}
                                </div>
                                <h3 className="font-semibold text-foreground mb-2">{step.title}</h3>
                                <p className="text-sm text-muted-foreground">{step.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Bank Partners */}
                <div className="mb-20">
                    <h2 className="text-2xl font-display font-bold text-center text-brand-500 mb-4">
                        Our Banking Partners
                    </h2>
                    <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
                        We work with leading French banks to offer you the best options for your needs
                    </p>
                    <div className="grid md:grid-cols-4 gap-6">
                        {BANK_PARTNERS.map((bank, index) => (
                            <motion.div
                                key={bank.name}
                                initial={{ opacity: 0, y: 20 }}
                                animate={inView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: 0.5 + index * 0.1 }}
                                whileHover={{ y: -5 }}
                            >
                                <Card className="h-full hover:shadow-lg transition-shadow">
                                    <CardHeader className="text-center">
                                        <div className="text-4xl mb-2">{bank.logo}</div>
                                        <CardTitle className="text-lg">{bank.name}</CardTitle>
                                        <Badge variant="secondary">{bank.type}</Badge>
                                    </CardHeader>
                                    <CardContent>
                                        <ul className="space-y-2">
                                            {bank.features.map((feature, i) => (
                                                <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                                                    <CheckCircle className="h-4 w-4 text-green-500" />
                                                    {feature}
                                                </li>
                                            ))}
                                        </ul>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* What's Included */}
                <Card className="mb-20">
                    <CardHeader>
                        <CardTitle>What's Included in Our Banking Service</CardTitle>
                        <CardDescription>Everything you need to open your French bank account</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid md:grid-cols-2 gap-6">
                            {bankingService?.features.map((feature, index) => (
                                <div key={index} className="flex items-start gap-3">
                                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                                    <span className="text-muted-foreground">{feature}</span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    className="bg-brand-500 rounded-2xl p-8 md:p-12 text-center text-white"
                >
                    <Shield className="h-12 w-12 mx-auto mb-4 text-gold-400" />
                    <h3 className="text-2xl font-display font-bold mb-4">
                        Ready to Open Your French Bank Account?
                    </h3>
                    <p className="text-beige-200 mb-6 max-w-xl mx-auto">
                        Join hundreds of students who skipped the long queues and opened their
                        bank accounts in record time with StudyNest.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link href="/signup">
                            <Button size="lg" className="bg-gold-500 hover:bg-gold-600 text-brand-900">
                                Get Started for €69
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </Link>
                        <Link href="/services">
                            <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
                                View All Services
                            </Button>
                        </Link>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}
