'use client'

import Link from 'next/link'
import {
    Package,
    FileText,
    CreditCard,
    ArrowRight,
    Upload,
    MessageCircle,
    CheckCircle,
    Clock,
    AlertCircle
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { useAuth } from '@/context/AuthContext'
import { MOCK_ORDERS } from '@/data/mockOrders'
import { MOCK_SERVICES } from '@/data/mockServices'
import { formatDate, formatCurrency, getStatusColor, formatStatusLabel } from '@/lib/utils'

export default function DashboardPage() {
    const { user } = useAuth()

    // Get user's orders (mock)
    const userOrders = MOCK_ORDERS.filter(o => o.userId === 'user_student_001')
    const activeOrders = userOrders.filter(o => !['completed', 'delivered'].includes(o.status))

    // Mock onboarding progress
    const onboardingItems = [
        { id: 1, label: 'Upload passport and visa', completed: true },
        { id: 2, label: 'Bank appointment scheduled', completed: true },
        { id: 3, label: 'SIM card activation', completed: false, inProgress: true },
        { id: 4, label: 'Housing secured', completed: false },
        { id: 5, label: 'Attend welcome event', completed: false },
    ]
    const completedCount = onboardingItems.filter(i => i.completed).length
    const progressPercent = (completedCount / onboardingItems.length) * 100

    return (
        <div className="space-y-6">
            {/* Welcome Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-display font-bold text-foreground">
                        Welcome back, {user?.firstName}! 👋
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        Here's what's happening with your account
                    </p>
                </div>
                <div className="flex gap-3">
                    <Link href="/dashboard/documents">
                        <Button variant="outline" size="sm">
                            <Upload className="h-4 w-4 mr-2" />
                            Upload Documents
                        </Button>
                    </Link>
                    <Button size="sm" className="bg-brand-500 hover:bg-brand-600">
                        <MessageCircle className="h-4 w-4 mr-2" />
                        Contact Support
                    </Button>
                </div>
            </div>

            {/* Onboarding Checklist */}
            <Card className="bg-gradient-to-r from-brand-500 to-brand-600 text-white border-none">
                <CardHeader>
                    <CardTitle className="text-white">Getting Started in France</CardTitle>
                    <CardDescription className="text-beige-200">
                        Complete these steps to settle in smoothly
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between text-sm">
                            <span>{completedCount} of {onboardingItems.length} completed</span>
                            <span>{Math.round(progressPercent)}%</span>
                        </div>
                        <Progress value={progressPercent} className="bg-brand-400 h-2" />
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-4">
                            {onboardingItems.map((item) => (
                                <div
                                    key={item.id}
                                    className={`flex items-center gap-2 text-sm ${item.completed ? 'text-beige-100' : 'text-beige-300'
                                        }`}
                                >
                                    {item.completed ? (
                                        <CheckCircle className="h-4 w-4 text-green-400" />
                                    ) : item.inProgress ? (
                                        <Clock className="h-4 w-4 text-gold-400" />
                                    ) : (
                                        <div className="h-4 w-4 rounded-full border-2 border-beige-400" />
                                    )}
                                    <span className={item.inProgress ? 'text-gold-400' : ''}>
                                        {item.label}
                                        {item.inProgress && ' (In Progress)'}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Subscription Card */}
                <Card className="lg:col-span-1">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-base font-medium">Current Plan</CardTitle>
                        <Badge className="bg-green-100 text-green-800">Active</Badge>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div>
                                <p className="text-2xl font-display font-bold text-brand-500">
                                    {user?.subscription?.tier ?
                                        user.subscription.tier.charAt(0).toUpperCase() + user.subscription.tier.slice(1)
                                        : 'Comfort'
                                    }
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    €59/month • Renews Jan 15, 2025
                                </p>
                            </div>
                            <div className="text-sm">
                                <div className="flex justify-between py-2 border-b">
                                    <span className="text-muted-foreground">Services used</span>
                                    <span className="font-medium">3 of 8 included</span>
                                </div>
                                <div className="flex justify-between py-2">
                                    <span className="text-muted-foreground">Support</span>
                                    <span className="font-medium">WhatsApp (12h)</span>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <Link href="/dashboard/subscription" className="flex-1">
                                    <Button variant="outline" size="sm" className="w-full">
                                        Manage
                                    </Button>
                                </Link>
                                <Link href="/pricing" className="flex-1">
                                    <Button size="sm" className="w-full bg-gold-500 hover:bg-gold-600 text-brand-900">
                                        Upgrade
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Active Orders */}
                <Card className="lg:col-span-2">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-base font-medium">Active Orders</CardTitle>
                        <Link href="/dashboard/orders" className="text-sm text-brand-500 hover:text-brand-600 flex items-center">
                            View All
                            <ArrowRight className="h-4 w-4 ml-1" />
                        </Link>
                    </CardHeader>
                    <CardContent>
                        {activeOrders.length > 0 ? (
                            <div className="space-y-4">
                                {activeOrders.slice(0, 3).map((order) => {
                                    const service = MOCK_SERVICES.find(s => s.id === order.serviceId)
                                    return (
                                        <div
                                            key={order.id}
                                            className="flex items-center justify-between p-4 bg-beige-50 rounded-lg"
                                        >
                                            <div className="flex items-start gap-3">
                                                <div className="h-10 w-10 rounded-lg bg-brand-100 flex items-center justify-center">
                                                    <Package className="h-5 w-5 text-brand-500" />
                                                </div>
                                                <div>
                                                    <p className="font-medium text-sm">
                                                        {service?.name || 'Order'}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground">
                                                        #{order.id.slice(-8)} • {formatDate(order.createdAt)}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <Badge className={getStatusColor(order.status)}>
                                                    {formatStatusLabel(order.status)}
                                                </Badge>
                                                <Link href={`/dashboard/orders/${order.id}`}>
                                                    <Button variant="ghost" size="sm">
                                                        View
                                                    </Button>
                                                </Link>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        ) : (
                            <div className="text-center py-8">
                                <Package className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                                <p className="text-muted-foreground mb-4">No active orders</p>
                                <Link href="/services">
                                    <Button>Browse Services</Button>
                                </Link>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Available Services */}
            <Card>
                <CardHeader>
                    <CardTitle className="text-base font-medium">Services Available in Your Plan</CardTitle>
                    <CardDescription>Use these services included in your Comfort subscription</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {MOCK_SERVICES.filter(s => s.includedInTiers.includes('comfort')).slice(0, 4).map((service) => (
                            <div
                                key={service.id}
                                className="p-4 border rounded-lg hover:border-brand-300 hover:shadow-sm transition-all"
                            >
                                <div className="h-10 w-10 rounded-lg bg-brand-50 flex items-center justify-center mb-3">
                                    <FileText className="h-5 w-5 text-brand-500" />
                                </div>
                                <h4 className="font-medium text-sm mb-1">{service.name}</h4>
                                <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                                    {service.description}
                                </p>
                                <div className="flex items-center justify-between">
                                    <Badge variant="outline" className="text-xs">Included</Badge>
                                    <Link href={`/services/${service.slug}`}>
                                        <Button variant="ghost" size="sm" className="text-brand-500 p-0 h-auto">
                                            Use Service →
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* Quick Actions */}
            <div className="grid sm:grid-cols-3 gap-4">
                <Link href="/dashboard/documents">
                    <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
                        <CardContent className="p-6 flex items-center gap-4">
                            <div className="h-12 w-12 rounded-lg bg-blue-100 flex items-center justify-center">
                                <Upload className="h-6 w-6 text-blue-600" />
                            </div>
                            <div>
                                <h4 className="font-medium">Upload Documents</h4>
                                <p className="text-sm text-muted-foreground">Add required files</p>
                            </div>
                        </CardContent>
                    </Card>
                </Link>

                <Link href="/dashboard/transactions">
                    <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
                        <CardContent className="p-6 flex items-center gap-4">
                            <div className="h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center">
                                <CreditCard className="h-6 w-6 text-green-600" />
                            </div>
                            <div>
                                <h4 className="font-medium">Payment History</h4>
                                <p className="text-sm text-muted-foreground">View transactions</p>
                            </div>
                        </CardContent>
                    </Card>
                </Link>

                <Link href="/housing">
                    <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
                        <CardContent className="p-6 flex items-center gap-4">
                            <div className="h-12 w-12 rounded-lg bg-purple-100 flex items-center justify-center">
                                <Package className="h-6 w-6 text-purple-600" />
                            </div>
                            <div>
                                <h4 className="font-medium">Browse Housing</h4>
                                <p className="text-sm text-muted-foreground">Find your apartment</p>
                            </div>
                        </CardContent>
                    </Card>
                </Link>
            </div>
        </div>
    )
}
