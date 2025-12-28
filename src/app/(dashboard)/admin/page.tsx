'use client'

import Link from 'next/link'
import {
    Users,
    Package,
    TrendingUp,
    TrendingDown,
    ArrowRight,
    DollarSign,
    UserPlus,
    Clock,
    AlertCircle
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
    MOCK_ADMIN_METRICS,
    MOCK_RECENT_ACTIVITY,
    MOCK_SUBSCRIPTION_BREAKDOWN
} from '@/data/mockAnalytics'
import { MOCK_ORDERS } from '@/data/mockOrders'
import { MOCK_SERVICES } from '@/data/mockServices'
import { formatDate, formatRelativeTime, getStatusColor, formatStatusLabel } from '@/lib/utils'

export default function AdminDashboardPage() {
    const pendingOrders = MOCK_ORDERS.filter(o =>
        ['action_required', 'documents_review', 'awaiting_partner'].includes(o.status)
    )

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-display font-bold text-foreground">
                        Admin Dashboard
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        Overview of StudyNest operations
                    </p>
                </div>
                <div className="flex gap-3">
                    <Link href="/admin/notifications">
                        <Button variant="outline" size="sm">
                            Send Notification
                        </Button>
                    </Link>
                    <Link href="/admin/analytics">
                        <Button size="sm" className="bg-brand-500 hover:bg-brand-600">
                            View Analytics
                        </Button>
                    </Link>
                </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {MOCK_ADMIN_METRICS.slice(0, 6).map((metric, index) => (
                    <Card key={index}>
                        <CardContent className="p-6">
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="text-sm text-muted-foreground">{metric.label}</p>
                                    <p className="text-2xl font-display font-bold mt-1">
                                        {metric.value}
                                    </p>
                                    {metric.description && (
                                        <p className="text-xs text-muted-foreground mt-1">
                                            {metric.description}
                                        </p>
                                    )}
                                </div>
                                {metric.change !== undefined && (
                                    <Badge
                                        className={
                                            metric.changeType === 'positive'
                                                ? 'bg-green-100 text-green-800'
                                                : 'bg-red-100 text-red-800'
                                        }
                                    >
                                        {metric.changeType === 'positive' ? (
                                            <TrendingUp className="h-3 w-3 mr-1" />
                                        ) : (
                                            <TrendingDown className="h-3 w-3 mr-1" />
                                        )}
                                        {Math.abs(metric.change)}%
                                    </Badge>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Orders Needing Attention */}
                <Card className="lg:col-span-2">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle>Orders Needing Attention</CardTitle>
                            <CardDescription>Orders requiring admin action</CardDescription>
                        </div>
                        <Link href="/admin/orders">
                            <Button variant="ghost" size="sm">
                                View All
                                <ArrowRight className="h-4 w-4 ml-1" />
                            </Button>
                        </Link>
                    </CardHeader>
                    <CardContent>
                        {pendingOrders.length > 0 ? (
                            <div className="space-y-4">
                                {pendingOrders.slice(0, 5).map((order) => {
                                    const service = MOCK_SERVICES.find(s => s.id === order.serviceId)
                                    return (
                                        <div
                                            key={order.id}
                                            className="flex items-center justify-between p-4 bg-muted/50 rounded-lg"
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="h-10 w-10 rounded-lg bg-brand-100 flex items-center justify-center">
                                                    <Package className="h-5 w-5 text-brand-500" />
                                                </div>
                                                <div>
                                                    <p className="font-medium text-sm">{service?.name}</p>
                                                    <p className="text-xs text-muted-foreground">
                                                        #{order.id.slice(-8)} • {formatRelativeTime(order.updatedAt)}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <Badge className={getStatusColor(order.status)}>
                                                    {formatStatusLabel(order.status)}
                                                </Badge>
                                                <Link href={`/admin/orders/${order.id}`}>
                                                    <Button size="sm" variant="outline">
                                                        Review
                                                    </Button>
                                                </Link>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        ) : (
                            <div className="text-center py-8">
                                <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                                <p className="text-muted-foreground">No orders need attention</p>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Recent Activity */}
                <Card>
                    <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {MOCK_RECENT_ACTIVITY.slice(0, 5).map((activity) => (
                                <div key={activity.id} className="flex items-start gap-3">
                                    <div className={`h-8 w-8 rounded-full flex items-center justify-center ${activity.type === 'order' ? 'bg-blue-100' :
                                            activity.type === 'user' ? 'bg-green-100' :
                                                'bg-purple-100'
                                        }`}>
                                        {activity.type === 'order' ? (
                                            <Package className="h-4 w-4 text-blue-600" />
                                        ) : activity.type === 'user' ? (
                                            <UserPlus className="h-4 w-4 text-green-600" />
                                        ) : (
                                            <DollarSign className="h-4 w-4 text-purple-600" />
                                        )}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm">{activity.message}</p>
                                        <p className="text-xs text-muted-foreground">
                                            {formatRelativeTime(activity.timestamp)}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Subscription Breakdown */}
            <Card>
                <CardHeader>
                    <CardTitle>Subscription Distribution</CardTitle>
                    <CardDescription>Active subscriptions by plan</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid sm:grid-cols-4 gap-6">
                        {MOCK_SUBSCRIPTION_BREAKDOWN.map((plan) => (
                            <div key={plan.name} className="text-center p-4 bg-muted/50 rounded-lg">
                                <p className="text-3xl font-display font-bold text-brand-500">
                                    {plan.value}
                                </p>
                                <p className="text-sm text-muted-foreground mt-1">{plan.name}</p>
                                <div className="mt-2 h-2 bg-brand-100 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-brand-500"
                                        style={{ width: `${(plan.value / 287) * 100}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* Quick Links */}
            <div className="grid sm:grid-cols-4 gap-4">
                <Link href="/admin/users">
                    <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
                        <CardContent className="p-6 flex items-center gap-4">
                            <div className="h-12 w-12 rounded-lg bg-blue-100 flex items-center justify-center">
                                <Users className="h-6 w-6 text-blue-600" />
                            </div>
                            <div>
                                <h4 className="font-medium">Manage Users</h4>
                                <p className="text-sm text-muted-foreground">287 active</p>
                            </div>
                        </CardContent>
                    </Card>
                </Link>

                <Link href="/admin/orders">
                    <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
                        <CardContent className="p-6 flex items-center gap-4">
                            <div className="h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center">
                                <Package className="h-6 w-6 text-green-600" />
                            </div>
                            <div>
                                <h4 className="font-medium">All Orders</h4>
                                <p className="text-sm text-muted-foreground">64 active</p>
                            </div>
                        </CardContent>
                    </Card>
                </Link>

                <Link href="/admin/housing">
                    <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
                        <CardContent className="p-6 flex items-center gap-4">
                            <div className="h-12 w-12 rounded-lg bg-purple-100 flex items-center justify-center">
                                <Clock className="h-6 w-6 text-purple-600" />
                            </div>
                            <div>
                                <h4 className="font-medium">Housing</h4>
                                <p className="text-sm text-muted-foreground">156 listings</p>
                            </div>
                        </CardContent>
                    </Card>
                </Link>

                <Link href="/admin/services">
                    <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
                        <CardContent className="p-6 flex items-center gap-4">
                            <div className="h-12 w-12 rounded-lg bg-orange-100 flex items-center justify-center">
                                <TrendingUp className="h-6 w-6 text-orange-600" />
                            </div>
                            <div>
                                <h4 className="font-medium">Services</h4>
                                <p className="text-sm text-muted-foreground">12 active</p>
                            </div>
                        </CardContent>
                    </Card>
                </Link>
            </div>
        </div>
    )
}
