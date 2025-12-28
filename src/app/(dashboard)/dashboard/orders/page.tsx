'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Package, Search, Filter, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { EmptyState } from '@/components/shared'
import { MOCK_ORDERS } from '@/data/mockOrders'
import { MOCK_SERVICES } from '@/data/mockServices'
import { formatDate, getStatusColor, formatStatusLabel } from '@/lib/utils'

export default function OrdersPage() {
    const [searchQuery, setSearchQuery] = useState('')
    const [statusFilter, setStatusFilter] = useState('all')

    // Get user's orders (mock)
    const userOrders = MOCK_ORDERS.filter(o => o.userId === 'user_student_001')

    const filteredOrders = userOrders.filter(order => {
        const service = MOCK_SERVICES.find(s => s.id === order.serviceId)
        const matchesSearch =
            order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
            service?.name.toLowerCase().includes(searchQuery.toLowerCase())

        const matchesStatus = statusFilter === 'all' || order.status === statusFilter

        return matchesSearch && matchesStatus
    })

    const activeOrders = filteredOrders.filter(o => !['completed', 'delivered'].includes(o.status))
    const completedOrders = filteredOrders.filter(o => ['completed', 'delivered'].includes(o.status))

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-display font-bold text-foreground">
                        My Orders
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        Track and manage your service orders
                    </p>
                </div>
                <Link href="/services">
                    <Button className="bg-brand-500 hover:bg-brand-600">
                        <Package className="h-4 w-4 mr-2" />
                        New Order
                    </Button>
                </Link>
            </div>

            {/* Filters */}
            <Card>
                <CardContent className="p-4">
                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search orders..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-10"
                            />
                        </div>
                        <Select value={statusFilter} onValueChange={setStatusFilter}>
                            <SelectTrigger className="w-full sm:w-[200px]">
                                <Filter className="h-4 w-4 mr-2" />
                                <SelectValue placeholder="Filter by status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Statuses</SelectItem>
                                <SelectItem value="in_progress">In Progress</SelectItem>
                                <SelectItem value="action_required">Action Required</SelectItem>
                                <SelectItem value="documents_review">Documents Review</SelectItem>
                                <SelectItem value="completed">Completed</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </CardContent>
            </Card>

            {/* Orders Tabs */}
            <Tabs defaultValue="active" className="space-y-4">
                <TabsList>
                    <TabsTrigger value="active">
                        Active ({activeOrders.length})
                    </TabsTrigger>
                    <TabsTrigger value="completed">
                        Completed ({completedOrders.length})
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="active">
                    {activeOrders.length > 0 ? (
                        <div className="space-y-4">
                            {activeOrders.map((order) => (
                                <OrderCard key={order.id} order={order} />
                            ))}
                        </div>
                    ) : (
                        <EmptyState
                            title="No active orders"
                            description="You don't have any orders in progress"
                            action={{
                                label: 'Browse Services',
                                href: '/services',
                            }}
                        />
                    )}
                </TabsContent>

                <TabsContent value="completed">
                    {completedOrders.length > 0 ? (
                        <div className="space-y-4">
                            {completedOrders.map((order) => (
                                <OrderCard key={order.id} order={order} />
                            ))}
                        </div>
                    ) : (
                        <EmptyState
                            title="No completed orders"
                            description="Your completed orders will appear here"
                        />
                    )}
                </TabsContent>
            </Tabs>
        </div>
    )
}

function OrderCard({ order }: { order: typeof MOCK_ORDERS[0] }) {
    const service = MOCK_SERVICES.find(s => s.id === order.serviceId)

    return (
        <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex items-start gap-4">
                        <div className="h-12 w-12 rounded-lg bg-brand-100 flex items-center justify-center shrink-0">
                            <Package className="h-6 w-6 text-brand-500" />
                        </div>
                        <div>
                            <h3 className="font-semibold">{service?.name || 'Service Order'}</h3>
                            <p className="text-sm text-muted-foreground">
                                Order #{order.id.slice(-8)} • {formatDate(order.createdAt)}
                            </p>
                            {order.notes && (
                                <p className="text-sm text-muted-foreground mt-1 line-clamp-1">
                                    {order.notes}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                        <div className="text-left sm:text-right">
                            <p className="font-semibold">€{order.price}</p>
                            <Badge className={getStatusColor(order.status)}>
                                {formatStatusLabel(order.status)}
                            </Badge>
                        </div>
                        <Link href={`/dashboard/orders/${order.id}`}>
                            <Button variant="outline" className="whitespace-nowrap">
                                View Details
                                <ArrowRight className="h-4 w-4 ml-2" />
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Progress indicators for active orders */}
                {order.status === 'action_required' && (
                    <div className="mt-4 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                        <p className="text-sm text-orange-800">
                            <strong>Action needed:</strong> Please check order details and provide required documents.
                        </p>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}
