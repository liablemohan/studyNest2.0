'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Check, X, ArrowRight, HelpCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from '@/components/ui/tooltip'
import { SUBSCRIPTION_PACKAGES, PACKAGE_FEATURES_COMPARISON } from '@/data/mockPackages'
import { FAQ_ITEMS } from '@/data/mockTestimonials'
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion'
import { cn } from '@/lib/utils'

export default function PricingPage() {
    const [billingInterval, setBillingInterval] = useState<'monthly' | 'annual'>('monthly')

    return (
        <div className="py-12">
            <div className="container mx-auto px-4">
                {/* Hero */}
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <Badge className="bg-brand-100 text-brand-700 mb-4">Pricing</Badge>
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-brand-500 mb-6">
                        Simple, Transparent Pricing
                    </h1>
                    <p className="text-lg text-muted-foreground">
                        Choose the plan that fits your needs. All plans include access to our
                        student community and basic resources.
                    </p>
                </div>

                {/* Billing Toggle */}
                <div className="flex items-center justify-center gap-4 mb-12">
                    <span className={cn(
                        'text-sm font-medium',
                        billingInterval === 'monthly' ? 'text-foreground' : 'text-muted-foreground'
                    )}>
                        Monthly
                    </span>
                    <Switch
                        checked={billingInterval === 'annual'}
                        onCheckedChange={(checked) => setBillingInterval(checked ? 'annual' : 'monthly')}
                    />
                    <span className={cn(
                        'text-sm font-medium',
                        billingInterval === 'annual' ? 'text-foreground' : 'text-muted-foreground'
                    )}>
                        Annual
                        <Badge className="ml-2 bg-green-100 text-green-700 text-xs">
                            Save ~15%
                        </Badge>
                    </span>
                </div>

                {/* Pricing Cards */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
                    {SUBSCRIPTION_PACKAGES.map((pkg) => (
                        <Card
                            key={pkg.id}
                            className={cn(
                                'relative flex flex-col',
                                pkg.recommended
                                    ? 'border-2 border-brand-500 shadow-xl scale-105 z-10'
                                    : 'border hover:border-brand-200 hover:shadow-lg'
                            )}
                        >
                            {/* Badge */}
                            {pkg.badge && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                                    <Badge
                                        className={cn(
                                            'px-3',
                                            pkg.tier === 'premium'
                                                ? 'bg-gold-500 text-brand-900'
                                                : 'bg-brand-500 text-white'
                                        )}
                                    >
                                        {pkg.badge}
                                    </Badge>
                                </div>
                            )}

                            <CardHeader className="text-center pt-8">
                                <CardTitle className="text-xl">{pkg.name}</CardTitle>
                                <CardDescription>{pkg.description}</CardDescription>
                            </CardHeader>

                            <CardContent className="flex-1 flex flex-col">
                                {/* Price */}
                                <div className="text-center mb-6">
                                    <div className="flex items-baseline justify-center gap-1">
                                        <span className="text-4xl font-display font-bold text-brand-500">
                                            €{billingInterval === 'monthly' ? pkg.monthlyPrice : Math.round(pkg.annualPrice / 12)}
                                        </span>
                                        <span className="text-muted-foreground">/mo</span>
                                    </div>
                                    {billingInterval === 'annual' && (
                                        <p className="text-sm text-muted-foreground mt-1">
                                            €{pkg.annualPrice} billed annually
                                        </p>
                                    )}
                                </div>

                                {/* Features */}
                                <ul className="space-y-3 flex-1">
                                    {pkg.features.map((feature, index) => (
                                        <li key={index} className="flex items-start gap-2 text-sm">
                                            <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                                            <span className="text-muted-foreground">{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                {/* CTA */}
                                <Link
                                    href={`/checkout/package?tier=${pkg.tier}&interval=${billingInterval}`}
                                    className="mt-6"
                                >
                                    <Button
                                        className={cn(
                                            'w-full',
                                            pkg.recommended
                                                ? 'bg-brand-500 hover:bg-brand-600'
                                                : ''
                                        )}
                                        variant={pkg.recommended ? 'default' : 'outline'}
                                    >
                                        Choose {pkg.name}
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Button>
                                </Link>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Feature Comparison Table */}
                <div className="mb-20">
                    <h2 className="text-2xl font-display font-bold text-center mb-8">
                        Compare All Features
                    </h2>
                    <Card>
                        <CardContent className="p-0 overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b bg-muted/50">
                                        <th className="text-left py-4 px-6 font-medium">Feature</th>
                                        {SUBSCRIPTION_PACKAGES.map((pkg) => (
                                            <th key={pkg.id} className="text-center py-4 px-4 font-medium">
                                                {pkg.name}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {PACKAGE_FEATURES_COMPARISON.map((feature: { feature: string; tooltip?: string; starter: boolean | string; essential: boolean | string; comfort: boolean | string; premium: boolean | string }, index: number) => (
                                        <tr key={index} className="border-b">
                                            <td className="py-4 px-6">
                                                <TooltipProvider>
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-sm">{feature.feature}</span>
                                                        {feature.tooltip && (
                                                            <Tooltip>
                                                                <TooltipTrigger>
                                                                    <HelpCircle className="h-4 w-4 text-muted-foreground" />
                                                                </TooltipTrigger>
                                                                <TooltipContent>
                                                                    <p className="max-w-xs">{feature.tooltip}</p>
                                                                </TooltipContent>
                                                            </Tooltip>
                                                        )}
                                                    </div>
                                                </TooltipProvider>
                                            </td>
                                            {['starter', 'essential', 'comfort', 'premium'].map((tier) => {
                                                const value = feature[tier as keyof typeof feature]
                                                return (
                                                    <td key={tier} className="text-center py-4 px-4">
                                                        {typeof value === 'boolean' ? (
                                                            value ? (
                                                                <Check className="h-5 w-5 text-green-500 mx-auto" />
                                                            ) : (
                                                                <X className="h-5 w-5 text-muted-foreground/30 mx-auto" />
                                                            )
                                                        ) : (
                                                            <span className="text-sm font-medium">{value}</span>
                                                        )}
                                                    </td>
                                                )
                                            })}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </CardContent>
                    </Card>
                </div>

                {/* FAQ */}
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-2xl font-display font-bold text-center mb-8">
                        Frequently Asked Questions
                    </h2>
                    <Accordion type="single" collapsible className="space-y-4">
                        {FAQ_ITEMS.filter((_, i) => [0, 1, 2, 5, 6].includes(i)).map((item, index) => (
                            <AccordionItem
                                key={index}
                                value={`item-${index}`}
                                className="bg-muted/50 rounded-xl px-6 border-none"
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
                </div>

                {/* CTA */}
                <div className="text-center mt-16">
                    <p className="text-muted-foreground mb-4">
                        Still have questions?
                    </p>
                    <Link href="/contact">
                        <Button variant="outline" size="lg">
                            Contact Our Team
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    )
}
