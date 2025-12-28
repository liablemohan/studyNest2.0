'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Link from 'next/link'
import {
    Building2,
    Handshake,
    Users,
    TrendingUp,
    CheckCircle,
    ArrowRight,
    Mail,
    Star,
    ExternalLink
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { LouisOwl } from '@/components/mascot'
import { MOCK_PARTNERS, PARTNER_CATEGORIES, getFeaturedPartners, getPartnersByCategory } from '@/data/mockPartners'

const PARTNERSHIP_BENEFITS = [
    {
        icon: Users,
        title: 'Access 2,000+ Students',
        description: 'Connect with international students actively seeking services in France'
    },
    {
        icon: TrendingUp,
        title: 'Grow Your Business',
        description: 'Expand your customer base with motivated, verified student clients'
    },
    {
        icon: Handshake,
        title: 'Trusted Platform',
        description: 'Join a curated network of verified, student-friendly businesses'
    },
    {
        icon: Building2,
        title: 'Local Presence',
        description: 'Build brand awareness among the international student community'
    },
]

export default function PartnersPage() {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
    const featuredPartners = getFeaturedPartners()

    return (
        <div className="py-12">
            <div className="container mx-auto px-4">
                {/* Hero */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center max-w-3xl mx-auto mb-16"
                >
                    <Badge className="bg-brand-100 text-brand-700 mb-4">Partners</Badge>
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-brand-500 mb-6">
                        Our Trusted Partners
                    </h1>
                    <p className="text-lg text-muted-foreground">
                        We collaborate with leading French businesses to provide the best services
                        for international students. Together, we make student life easier.
                    </p>
                </motion.div>

                {/* Featured Partners */}
                <div className="mb-20" ref={ref}>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        className="text-center mb-12"
                    >
                        <h2 className="text-2xl font-display font-bold text-brand-500 mb-2">
                            Featured Partners
                        </h2>
                        <p className="text-muted-foreground">
                            Our top partners offering exclusive benefits to StudyNest students
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {featuredPartners.map((partner, index) => (
                            <motion.div
                                key={partner.id}
                                initial={{ opacity: 0, y: 30 }}
                                animate={inView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Link href={`/partners/${partner.slug}`}>
                                    <Card className="h-full hover:shadow-xl transition-all hover:border-brand-200 cursor-pointer group">
                                        <CardContent className="pt-6">
                                            <div className="flex items-center justify-between mb-4">
                                                <div className="w-16 h-16 bg-beige-50 rounded-xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                                                    {partner.logo}
                                                </div>
                                                <Badge className="bg-gold-100 text-gold-700">Featured</Badge>
                                            </div>
                                            <h3 className="font-semibold text-lg mb-1">{partner.name}</h3>
                                            <p className="text-sm text-muted-foreground mb-3">{partner.type}</p>
                                            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                                                <div className="flex items-center gap-1">
                                                    <Star className="h-4 w-4 text-gold-500 fill-gold-500" />
                                                    {partner.rating}
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <Users className="h-4 w-4" />
                                                    {partner.studentsServed}
                                                </div>
                                            </div>
                                            <div className="flex items-center text-brand-500 text-sm font-medium group-hover:gap-2 transition-all">
                                                View Profile
                                                <ArrowRight className="h-4 w-4 ml-1" />
                                            </div>
                                        </CardContent>
                                    </Card>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* All Partners by Category */}
                <div className="mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        className="text-center mb-12"
                    >
                        <h2 className="text-2xl font-display font-bold text-brand-500 mb-2">
                            All Partners
                        </h2>
                        <p className="text-muted-foreground">
                            Browse our complete directory of verified partners
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {MOCK_PARTNERS.map((partner, index) => (
                            <motion.div
                                key={partner.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={inView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: 0.3 + index * 0.05 }}
                            >
                                <Link href={`/partners/${partner.slug}`}>
                                    <Card className="h-full hover:shadow-lg transition-all hover:border-brand-200 cursor-pointer group">
                                        <CardContent className="pt-6">
                                            <div className="flex items-start gap-4">
                                                <div className="w-14 h-14 bg-beige-50 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 group-hover:scale-110 transition-transform">
                                                    {partner.logo}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <h3 className="font-semibold truncate">{partner.name}</h3>
                                                        {partner.featured && (
                                                            <Badge variant="secondary" className="text-xs">Featured</Badge>
                                                        )}
                                                    </div>
                                                    <p className="text-sm text-muted-foreground mb-2">{partner.type}</p>
                                                    <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
                                                        {partner.tagline}
                                                    </p>
                                                    <div className="flex items-center justify-between">
                                                        <div className="flex items-center gap-1 text-sm">
                                                            <Star className="h-3.5 w-3.5 text-gold-500 fill-gold-500" />
                                                            <span className="text-muted-foreground">{partner.rating}</span>
                                                        </div>
                                                        <span className="text-brand-500 text-sm flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                            View <ExternalLink className="h-3 w-3" />
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Become a Partner Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.5 }}
                    className="bg-gradient-to-br from-brand-500 to-brand-600 rounded-3xl p-8 md:p-12 text-white mb-16"
                >
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <div className="flex items-center gap-4 mb-6">
                                <LouisOwl pose="waving" size="lg" />
                                <div>
                                    <h2 className="text-3xl font-display font-bold">
                                        Become a Partner
                                    </h2>
                                    <p className="text-beige-200">
                                        Join our network of trusted businesses
                                    </p>
                                </div>
                            </div>

                            <p className="text-beige-200 mb-8">
                                Are you a local business looking to connect with international students?
                                Partner with StudyNest to reach motivated customers who need your services.
                            </p>

                            <div className="space-y-4 mb-8">
                                {PARTNERSHIP_BENEFITS.map((benefit, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={inView ? { opacity: 1, x: 0 } : {}}
                                        transition={{ delay: 0.6 + index * 0.1 }}
                                        className="flex items-start gap-3"
                                    >
                                        <div className="h-8 w-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                                            <benefit.icon className="h-4 w-4 text-gold-400" />
                                        </div>
                                        <div>
                                            <h4 className="font-medium">{benefit.title}</h4>
                                            <p className="text-sm text-beige-200">{benefit.description}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            <Link href="/contact?type=partnership">
                                <Button size="lg" className="bg-gold-500 hover:bg-gold-600 text-brand-900">
                                    <Mail className="mr-2 h-5 w-5" />
                                    Inquire About Partnership
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Button>
                            </Link>
                        </div>

                        <div className="hidden lg:block">
                            <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                                <CardHeader>
                                    <CardTitle className="text-white">Partner Benefits</CardTitle>
                                    <CardDescription className="text-beige-200">
                                        What you get as a StudyNest partner
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    {[
                                        'Dedicated partner profile page',
                                        'Featured listing on our platform',
                                        'Direct referrals from our team',
                                        'Co-marketing opportunities',
                                        'Student feedback and insights',
                                        'Quarterly partnership reviews',
                                    ].map((benefit, index) => (
                                        <div key={index} className="flex items-center gap-3">
                                            <CheckCircle className="h-5 w-5 text-gold-400" />
                                            <span className="text-white text-sm">{benefit}</span>
                                        </div>
                                    ))}
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </motion.div>

                {/* Stats */}
                <div className="grid md:grid-cols-4 gap-6 text-center">
                    {[
                        { value: '50+', label: 'Partner Businesses' },
                        { value: '2,000+', label: 'Students Served' },
                        { value: '15+', label: 'Cities Covered' },
                        { value: '98%', label: 'Satisfaction Rate' },
                    ].map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.8 + index * 0.1 }}
                            className="bg-beige-50 rounded-xl p-6"
                        >
                            <div className="text-3xl font-display font-bold text-brand-500 mb-1">
                                {stat.value}
                            </div>
                            <div className="text-sm text-muted-foreground">{stat.label}</div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    )
}
