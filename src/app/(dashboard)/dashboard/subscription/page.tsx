'use client'

import Link from 'next/link'
import {
    CreditCard,
    Check,
    ArrowRight,
    AlertCircle,
    Zap
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { useAuth } from '@/context/AuthContext'
import { SUBSCRIPTION_PACKAGES, PACKAGE_FEATURES_COMPARISON } from '@/data/mockPackages'
import { formatDate } from '@/lib/utils'

export default function SubscriptionPage() {
    const { user } = useAuth()

    // Mock current subscription data
    const currentTier = user?.subscription?.tier || 'comfort'
    const currentPackage = SUBSCRIPTION_PACKAGES.find(p => p.tier === currentTier)

    const mockSubscription = {
        status: 'active',
        currentPeriodStart: new Date('2024-12-01'),
        currentPeriodEnd: new Date('2025-01-01'),
        billingInterval: 'monthly',
        nextBillAmount: currentPackage?.monthlyPrice || 59,
        servicesUsed: 3,
        totalServices: 8,
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-display font-bold text-foreground">
                    Subscription
                </h1>
                <p className="text-muted-foreground mt-1">
                    Manage your StudyNest subscription and billing
                </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Current Plan */}
                <div className="lg:col-span-2 space-y-6">
                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle>Current Plan</CardTitle>
                                    <CardDescription>Your active subscription details</CardDescription>
                                </div>
                                <Badge className="bg-green-100 text-green-800 px-3 py-1">
                                    Active
                                </Badge>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="h-16 w-16 rounded-xl bg-brand-100 flex items-center justify-center">
                                    <CreditCard className="h-8 w-8 text-brand-500" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-display font-bold text-brand-500">
                                        {currentPackage?.name} Plan
                                    </h3>
                                    <p className="text-muted-foreground">
                                        €{mockSubscription.nextBillAmount}/{mockSubscription.billingInterval === 'monthly' ? 'month' : 'year'}
                                    </p>
                                </div>
                            </div>

                            <Separator />

                            <div className="grid sm:grid-cols-2 gap-4">
                                <div>
                                    <p className="text-sm text-muted-foreground">Current Period</p>
                                    <p className="font-medium">
                                        {formatDate(mockSubscription.currentPeriodStart)} - {formatDate(mockSubscription.currentPeriodEnd)}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Next Billing Date</p>
                                    <p className="font-medium">
                                        {formatDate(mockSubscription.currentPeriodEnd)}
                                    </p>
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-muted-foreground">Services Used</span>
                                    <span className="font-medium">
                                        {mockSubscription.servicesUsed} of {mockSubscription.totalServices}
                                    </span>
                                </div>
                                <Progress
                                    value={(mockSubscription.servicesUsed / mockSubscription.totalServices) * 100}
                                    className="h-2"
                                />
                            </div>

                            <div className="flex flex-wrap gap-3">
                                <Link href="/pricing">
                                    <Button className="bg-gold-500 hover:bg-gold-600 text-brand-900">
                                        <Zap className="h-4 w-4 mr-2" />
                                        Upgrade Plan
                                    </Button>
                                </Link>
                                <Button variant="outline">
                                    Change Billing Cycle
                                </Button>
                                <Button variant="ghost" className="text-red-600 hover:text-red-700 hover:bg-red-50">
                                    Cancel Subscription
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Plan Features */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Your Plan Features</CardTitle>
                            <CardDescription>What's included in your {currentPackage?.name} plan</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="grid sm:grid-cols-2 gap-3">
                                {currentPackage?.features.map((feature, index) => (
                                    <div key={index} className="flex items-start gap-2">
                                        <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                                        <span className="text-sm text-muted-foreground">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Payment Method */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Payment Method</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                                <div className="h-10 w-16 bg-gradient-to-r from-blue-600 to-blue-400 rounded flex items-center justify-center text-white text-xs font-bold">
                                    VISA
                                </div>
                                <div>
                                    <p className="font-medium text-sm">•••• •••• •••• 4242</p>
                                    <p className="text-xs text-muted-foreground">Expires 12/26</p>
                                </div>
                            </div>
                            <Button variant="outline" className="w-full" size="sm">
                                Update Payment Method
                            </Button>
                        </CardContent>
                    </Card>

                    {/* Billing History */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Recent Invoices</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {[
                                { date: 'Dec 1, 2024', amount: 59, status: 'paid' },
                                { date: 'Nov 1, 2024', amount: 59, status: 'paid' },
                                { date: 'Oct 1, 2024', amount: 59, status: 'paid' },
                            ].map((invoice, index) => (
                                <div key={index} className="flex items-center justify-between text-sm">
                                    <div>
                                        <p className="font-medium">{invoice.date}</p>
                                        <p className="text-muted-foreground">€{invoice.amount}</p>
                                    </div>
                                    <Button variant="ghost" size="sm">
                                        Download
                                    </Button>
                                </div>
                            ))}
                            <Link href="/dashboard/transactions">
                                <Button variant="link" className="w-full text-brand-500 p-0">
                                    View All Transactions
                                    <ArrowRight className="h-4 w-4 ml-1" />
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>

                    {/* Need Help */}
                    <Card className="bg-beige-50 border-beige-200">
                        <CardContent className="p-4">
                            <div className="flex items-start gap-3">
                                <AlertCircle className="h-5 w-5 text-brand-500 mt-0.5" />
                                <div>
                                    <p className="font-medium text-sm">Questions about billing?</p>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        Contact our support team for help with your subscription.
                                    </p>
                                    <Button variant="link" className="p-0 h-auto mt-2 text-brand-500">
                                        Contact Support
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Compare Plans */}
            <Card>
                <CardHeader>
                    <CardTitle>Compare Plans</CardTitle>
                    <CardDescription>See what you could get with an upgrade</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b">
                                    <th className="text-left py-3 px-4 font-medium">Feature</th>
                                    {SUBSCRIPTION_PACKAGES.map((pkg) => (
                                        <th
                                            key={pkg.id}
                                            className={`text-center py-3 px-4 font-medium ${pkg.tier === currentTier ? 'bg-brand-50 text-brand-600' : ''
                                                }`}
                                        >
                                            {pkg.name}
                                            {pkg.tier === currentTier && (
                                                <Badge className="ml-2 bg-brand-500 text-white text-xs">Current</Badge>
                                            )}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {PACKAGE_FEATURES_COMPARISON.slice(0, 6).map((feature, index) => (
                                    <tr key={index} className="border-b">
                                        <td className="py-3 px-4 text-muted-foreground">{feature.feature}</td>
                                        <td className={`text-center py-3 px-4 ${currentTier === 'starter' ? 'bg-brand-50' : ''}`}>
                                            {typeof feature.starter === 'boolean' ? (
                                                feature.starter ? <Check className="h-4 w-4 text-green-500 mx-auto" /> : '—'
                                            ) : feature.starter}
                                        </td>
                                        <td className={`text-center py-3 px-4 ${currentTier === 'essential' ? 'bg-brand-50' : ''}`}>
                                            {typeof feature.essential === 'boolean' ? (
                                                feature.essential ? <Check className="h-4 w-4 text-green-500 mx-auto" /> : '—'
                                            ) : feature.essential}
                                        </td>
                                        <td className={`text-center py-3 px-4 ${currentTier === 'comfort' ? 'bg-brand-50' : ''}`}>
                                            {typeof feature.comfort === 'boolean' ? (
                                                feature.comfort ? <Check className="h-4 w-4 text-green-500 mx-auto" /> : '—'
                                            ) : feature.comfort}
                                        </td>
                                        <td className={`text-center py-3 px-4 ${currentTier === 'premium' ? 'bg-brand-50' : ''}`}>
                                            {typeof feature.premium === 'boolean' ? (
                                                feature.premium ? <Check className="h-4 w-4 text-green-500 mx-auto" /> : '—'
                                            ) : feature.premium}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="text-center mt-4">
                        <Link href="/pricing">
                            <Button variant="outline">
                                View Full Comparison
                                <ArrowRight className="h-4 w-4 ml-2" />
                            </Button>
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
