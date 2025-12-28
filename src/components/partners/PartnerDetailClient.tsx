'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import {
    ArrowLeft,
    ArrowRight,
    Globe,
    Mail,
    Phone,
    MapPin,
    Star,
    Users,
    CheckCircle,
    ExternalLink,
    Building2,
    Calendar,
    Quote
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { LouisOwl } from '@/components/mascot'
import { Partner } from '@/data/mockPartners'

interface PartnerDetailClientProps {
    partner: Partner
}

export function PartnerDetailClient({ partner }: PartnerDetailClientProps) {
    return (
        <div className="py-8">
            <div className="container mx-auto px-4">
                {/* Back link */}
                <Link href="/partners" className="inline-flex items-center text-muted-foreground hover:text-brand-500 mb-6">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Partners
                </Link>

                {/* Hero Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-gradient-to-br from-brand-500 to-brand-600 rounded-3xl p-8 md:p-12 text-white mb-12"
                >
                    <div className="flex flex-col md:flex-row items-start gap-8">
                        <div className="flex-shrink-0">
                            <div className="w-24 h-24 md:w-32 md:h-32 bg-white rounded-2xl flex items-center justify-center text-5xl md:text-6xl">
                                {partner.logo}
                            </div>
                        </div>
                        <div className="flex-1">
                            <div className="flex flex-wrap items-center gap-3 mb-3">
                                <Badge className="bg-white/20 text-white border-white/30">
                                    {partner.type}
                                </Badge>
                                {partner.featured && (
                                    <Badge className="bg-gold-500 text-brand-900">
                                        Featured Partner
                                    </Badge>
                                )}
                            </div>
                            <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">
                                {partner.name}
                            </h1>
                            <p className="text-xl text-beige-200 mb-4">{partner.tagline}</p>

                            <div className="flex flex-wrap items-center gap-6 text-sm">
                                <div className="flex items-center gap-2">
                                    <Star className="h-5 w-5 text-gold-400 fill-gold-400" />
                                    <span>{partner.rating} Rating</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Users className="h-5 w-5 text-gold-400" />
                                    <span>{partner.studentsServed.toLocaleString()} Students Served</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Calendar className="h-5 w-5 text-gold-400" />
                                    <span>Since {partner.founded}</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col gap-3">
                            <a href={partner.website} target="_blank" rel="noopener noreferrer">
                                <Button className="bg-white text-brand-500 hover:bg-beige-100 w-full">
                                    <Globe className="mr-2 h-4 w-4" />
                                    Visit Website
                                    <ExternalLink className="ml-2 h-4 w-4" />
                                </Button>
                            </a>
                            <Link href="/signup">
                                <Button className="bg-gold-500 hover:bg-gold-600 text-brand-900 w-full">
                                    Get Started
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            </Link>
                        </div>
                    </div>
                </motion.div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* About */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                        >
                            <Card>
                                <CardHeader>
                                    <CardTitle>About {partner.name}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground leading-relaxed">
                                        {partner.description}
                                    </p>
                                </CardContent>
                            </Card>
                        </motion.div>

                        {/* Student Benefits */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <LouisOwl pose="celebrating" size="sm" />
                                        Exclusive Student Benefits
                                    </CardTitle>
                                    <CardDescription>
                                        Special perks available through StudyNest
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid md:grid-cols-2 gap-4">
                                        {partner.studentBenefits.map((benefit, index) => (
                                            <motion.div
                                                key={index}
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: 0.3 + index * 0.05 }}
                                                className="flex items-start gap-3"
                                            >
                                                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                                                <span className="text-sm">{benefit}</span>
                                            </motion.div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>

                        {/* Services */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            <Card>
                                <CardHeader>
                                    <CardTitle>Services & Pricing</CardTitle>
                                    <CardDescription>
                                        What {partner.name} offers to students
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        {partner.services.map((service, index) => (
                                            <div
                                                key={index}
                                                className="flex items-center justify-between p-4 bg-beige-50 rounded-lg"
                                            >
                                                <div>
                                                    <h4 className="font-medium">{service.name}</h4>
                                                    <p className="text-sm text-muted-foreground">{service.description}</p>
                                                </div>
                                                {service.price && (
                                                    <Badge variant="secondary" className="text-lg font-semibold">
                                                        {service.price}
                                                    </Badge>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>

                        {/* Testimonial */}
                        {partner.testimonial && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                            >
                                <Card className="bg-brand-50 border-brand-100">
                                    <CardContent className="pt-6">
                                        <Quote className="h-8 w-8 text-brand-200 mb-4" />
                                        <blockquote className="text-lg italic text-foreground mb-4">
                                            "{partner.testimonial.quote}"
                                        </blockquote>
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-brand-200 flex items-center justify-center">
                                                <span className="text-brand-600 font-medium">
                                                    {partner.testimonial.author.charAt(0)}
                                                </span>
                                            </div>
                                            <div>
                                                <p className="font-medium">{partner.testimonial.author}</p>
                                                <p className="text-sm text-muted-foreground">{partner.testimonial.role}</p>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        )}
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Contact Info */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            <Card>
                                <CardHeader>
                                    <CardTitle>Contact Information</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    {partner.contact.email && (
                                        <a
                                            href={`mailto:${partner.contact.email}`}
                                            className="flex items-center gap-3 text-sm hover:text-brand-500 transition-colors"
                                        >
                                            <Mail className="h-4 w-4 text-muted-foreground" />
                                            {partner.contact.email}
                                        </a>
                                    )}
                                    {partner.contact.phone && (
                                        <a
                                            href={`tel:${partner.contact.phone}`}
                                            className="flex items-center gap-3 text-sm hover:text-brand-500 transition-colors"
                                        >
                                            <Phone className="h-4 w-4 text-muted-foreground" />
                                            {partner.contact.phone}
                                        </a>
                                    )}
                                    {partner.contact.address && (
                                        <div className="flex items-start gap-3 text-sm">
                                            <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                                            {partner.contact.address}
                                        </div>
                                    )}

                                    <Separator />

                                    <div className="flex items-center gap-3">
                                        <Building2 className="h-4 w-4 text-muted-foreground" />
                                        <span className="text-sm">HQ: {partner.headquarters}</span>
                                    </div>

                                    {/* Social Links */}
                                    {Object.keys(partner.socialLinks).length > 0 && (
                                        <>
                                            <Separator />
                                            <div className="flex gap-3">
                                                {partner.socialLinks.facebook && (
                                                    <a href={partner.socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-brand-500">
                                                        <span className="text-xl">📘</span>
                                                    </a>
                                                )}
                                                {partner.socialLinks.twitter && (
                                                    <a href={partner.socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-brand-500">
                                                        <span className="text-xl">🐦</span>
                                                    </a>
                                                )}
                                                {partner.socialLinks.instagram && (
                                                    <a href={partner.socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-brand-500">
                                                        <span className="text-xl">📸</span>
                                                    </a>
                                                )}
                                                {partner.socialLinks.linkedin && (
                                                    <a href={partner.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-brand-500">
                                                        <span className="text-xl">💼</span>
                                                    </a>
                                                )}
                                            </div>
                                        </>
                                    )}
                                </CardContent>
                            </Card>
                        </motion.div>

                        {/* CTA */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            <Card className="bg-brand-500 text-white border-none">
                                <CardContent className="pt-6 text-center">
                                    <LouisOwl pose="guiding" size="md" />
                                    <h3 className="font-display font-bold text-lg mt-4 mb-2">
                                        Ready to get started?
                                    </h3>
                                    <p className="text-sm text-beige-200 mb-4">
                                        Sign up with StudyNest to access {partner.name}'s exclusive student benefits
                                    </p>
                                    <Link href="/signup">
                                        <Button className="w-full bg-gold-500 hover:bg-gold-600 text-brand-900">
                                            Sign Up Now
                                            <ArrowRight className="ml-2 h-4 w-4" />
                                        </Button>
                                    </Link>
                                </CardContent>
                            </Card>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    )
}
