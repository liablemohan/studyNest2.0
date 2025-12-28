'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Check, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { SUBSCRIPTION_PACKAGES } from '@/data/mockPackages'
import { cn } from '@/lib/utils'

export function PricingPreview() {
    const [billingInterval, setBillingInterval] = useState<'monthly' | 'annual'>('monthly')

    return (
        <section className="py-20 bg-beige-50">
            <div className="container mx-auto px-4">
                {/* Section header */}
                <div className="text-center max-w-2xl mx-auto mb-8">
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-500 mb-4">
                        Simple, Transparent Pricing
                    </h2>
                    <p className="text-muted-foreground text-lg">
                        Choose the package that fits your needs. Cancel anytime.
                    </p>
                </div>

                {/* Billing toggle */}
                <div className="flex items-center justify-center gap-4 mb-12">
                    <span className={cn(
                        'text-sm font-medium',
                        billingInterval === 'monthly' ? 'text-foreground' : 'text-muted-foreground'
                    )}>
                        Monthly
                    </span>
                    <button
                        onClick={() => setBillingInterval(prev => prev === 'monthly' ? 'annual' : 'monthly')}
                        className="relative w-14 h-7 bg-brand-500 rounded-full transition-colors"
                    >
                        <span
                            className={cn(
                                'absolute w-5 h-5 bg-white rounded-full top-1 transition-transform',
                                billingInterval === 'annual' ? 'translate-x-8' : 'translate-x-1'
                            )}
                        />
                    </button>
                    <span className={cn(
                        'text-sm font-medium',
                        billingInterval === 'annual' ? 'text-foreground' : 'text-muted-foreground'
                    )}>
                        Annual
                        <Badge variant="secondary" className="ml-2 bg-gold-100 text-gold-700 text-xs">
                            Save ~15%
                        </Badge>
                    </span>
                </div>

                {/* Pricing cards */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                    {SUBSCRIPTION_PACKAGES.map((pkg) => (
                        <div
                            key={pkg.id}
                            className={cn(
                                'relative bg-white rounded-2xl p-6 border-2 transition-all',
                                pkg.recommended
                                    ? 'border-brand-500 shadow-lg scale-105'
                                    : 'border-border hover:border-brand-200 hover:shadow-md'
                            )}
                        >
                            {/* Badge */}
                            {pkg.badge && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                                    <Badge
                                        className={cn(
                                            pkg.tier === 'premium'
                                                ? 'bg-gold-500 text-brand-900'
                                                : 'bg-brand-500 text-white'
                                        )}
                                    >
                                        {pkg.badge}
                                    </Badge>
                                </div>
                            )}

                            {/* Header */}
                            <div className="text-center mb-6">
                                <h3 className="text-lg font-semibold text-foreground mb-2">
                                    {pkg.name}
                                </h3>
                                <div className="flex items-baseline justify-center gap-1">
                                    <span className="text-3xl font-display font-bold text-brand-500">
                                        €{billingInterval === 'monthly' ? pkg.monthlyPrice : Math.round(pkg.annualPrice / 12)}
                                    </span>
                                    <span className="text-muted-foreground text-sm">/month</span>
                                </div>
                                {billingInterval === 'annual' && (
                                    <p className="text-xs text-muted-foreground mt-1">
                                        Billed €{pkg.annualPrice}/year
                                    </p>
                                )}
                            </div>

                            {/* Features */}
                            <ul className="space-y-3 mb-6">
                                {pkg.features.slice(0, 4).map((feature, index) => (
                                    <li key={index} className="flex items-start gap-2 text-sm">
                                        <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                                        <span className="text-muted-foreground">{feature}</span>
                                    </li>
                                ))}
                                {pkg.features.length > 4 && (
                                    <li className="text-sm text-brand-500 font-medium">
                                        +{pkg.features.length - 4} more features
                                    </li>
                                )}
                            </ul>

                            {/* CTA */}
                            <Link href={`/checkout/package?tier=${pkg.tier}&interval=${billingInterval}`}>
                                <Button
                                    className={cn(
                                        'w-full',
                                        pkg.recommended
                                            ? 'bg-brand-500 hover:bg-brand-600 text-white'
                                            : ''
                                    )}
                                    variant={pkg.recommended ? 'default' : 'outline'}
                                >
                                    Choose {pkg.name}
                                </Button>
                            </Link>
                        </div>
                    ))}
                </div>

                {/* View full comparison */}
                <div className="text-center mt-8">
                    <Link href="/pricing" className="inline-flex items-center gap-2 text-brand-500 hover:text-brand-600 font-medium">
                        View full comparison
                        <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>
            </div>
        </section>
    )
}
