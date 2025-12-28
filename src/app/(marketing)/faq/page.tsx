'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { FAQ_ITEMS } from '@/data/mockTestimonials'
import { LouisOwl } from '@/components/mascot'
import { Search, MessageCircle } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

export default function FAQPage() {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
    const [searchQuery, setSearchQuery] = useState('')

    const filteredFAQs = FAQ_ITEMS.filter(
        (item) =>
            item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.answer.toLowerCase().includes(searchQuery.toLowerCase())
    )

    // Group FAQs by category
    const categories = [
        { id: 'general', name: 'General', items: filteredFAQs.slice(0, 3) },
        { id: 'pricing', name: 'Pricing & Billing', items: filteredFAQs.slice(3, 5) },
        { id: 'services', name: 'Services', items: filteredFAQs.slice(5, 8) },
    ]

    return (
        <div className="py-12">
            <div className="container mx-auto px-4">
                {/* Hero */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center max-w-3xl mx-auto mb-12"
                >
                    <div className="flex justify-center mb-4">
                        <LouisOwl pose="thinking" size="lg" message="Got questions? I've got answers!" />
                    </div>
                    <Badge className="bg-brand-100 text-brand-700 mb-4">FAQ</Badge>
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-brand-500 mb-6">
                        Frequently Asked Questions
                    </h1>
                    <p className="text-lg text-muted-foreground mb-8">
                        Find answers to common questions about StudyNest services, pricing,
                        and how we help international students in France.
                    </p>

                    {/* Search */}
                    <div className="relative max-w-md mx-auto">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input
                            placeholder="Search questions..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-12 h-12"
                        />
                    </div>
                </motion.div>

                {/* FAQ Categories */}
                <div className="max-w-3xl mx-auto" ref={ref}>
                    {categories.map((category, categoryIndex) => (
                        <motion.div
                            key={category.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: categoryIndex * 0.1 }}
                            className="mb-10"
                        >
                            <h2 className="text-xl font-display font-bold text-brand-500 mb-4">
                                {category.name}
                            </h2>
                            <Accordion type="single" collapsible className="space-y-3">
                                {category.items.map((item, index) => (
                                    <AccordionItem
                                        key={index}
                                        value={`${category.id}-${index}`}
                                        className="bg-beige-50 rounded-xl px-6 border-none"
                                    >
                                        <AccordionTrigger className="text-left font-medium hover:no-underline py-5">
                                            {item.question}
                                        </AccordionTrigger>
                                        <AccordionContent className="text-muted-foreground pb-5">
                                            {item.answer}
                                        </AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>
                        </motion.div>
                    ))}

                    {filteredFAQs.length === 0 && (
                        <div className="text-center py-12">
                            <LouisOwl pose="confused" size="lg" />
                            <p className="text-muted-foreground mt-4">
                                No questions found matching "{searchQuery}"
                            </p>
                        </div>
                    )}
                </div>

                {/* Still have questions */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.5 }}
                    className="max-w-2xl mx-auto mt-16 text-center bg-brand-500 rounded-2xl p-8 text-white"
                >
                    <MessageCircle className="h-12 w-12 mx-auto mb-4 text-gold-400" />
                    <h3 className="text-2xl font-display font-bold mb-4">
                        Still have questions?
                    </h3>
                    <p className="text-beige-200 mb-6">
                        Can't find the answer you're looking for? Our support team is here to help!
                    </p>
                    <Link href="/contact">
                        <Button className="bg-gold-500 hover:bg-gold-600 text-brand-900">
                            Contact Support
                        </Button>
                    </Link>
                </motion.div>
            </div>
        </div>
    )
}
