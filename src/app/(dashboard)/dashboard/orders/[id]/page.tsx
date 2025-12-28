'use client'

import { use } from 'react'
import Link from 'next/link'
import {
    ArrowLeft,
    Package,
    FileText,
    Download,
    Upload,
    MessageCircle,
    CheckCircle
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { OrderTimeline } from '@/components/shared/StatusTimeline'
import { MOCK_ORDERS } from '@/data/mockOrders'
import { MOCK_SERVICES } from '@/data/mockServices'
import { formatDate, formatCurrency, getStatusColor, formatStatusLabel, formatFileSize } from '@/lib/utils'

export default function OrderDetailPage({
    params
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = use(params)

    const order = MOCK_ORDERS.find(o => o.id === id)
    const service = order ? MOCK_SERVICES.find(s => s.id === order.serviceId) : null

    if (!order) {
        return (
            <div className="text-center py-12">
                <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h2 className="text-xl font-semibold mb-2">Order not found</h2>
                <p className="text-muted-foreground mb-4">
                    The order you're looking for doesn't exist.
                </p>
                <Link href="/dashboard/orders">
                    <Button>Back to Orders</Button>
                </Link>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-4">
                    <Link href="/dashboard/orders">
                        <Button variant="ghost" size="icon">
                            <ArrowLeft className="h-5 w-5" />
                        </Button>
                    </Link>
                    <div>
                        <h1 className="text-2xl font-display font-bold text-foreground">
                            Order #{order.id.slice(-8)}
                        </h1>
                        <p className="text-muted-foreground">
                            {service?.name || 'Service Order'}
                        </p>
                    </div>
                </div>
                <Badge className={`${getStatusColor(order.status)} text-sm px-3 py-1`}>
                    {formatStatusLabel(order.status)}
                </Badge>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Order Timeline */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Order Progress</CardTitle>
                            <CardDescription>Track the status of your order</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <OrderTimeline
                                statusHistory={order.statusHistory}
                                currentStatus={order.status}
                            />
                        </CardContent>
                    </Card>

                    {/* Required Documents */}
                    {order.requiredDocuments && order.requiredDocuments.length > 0 && (
                        <Card>
                            <CardHeader>
                                <CardTitle>Required Documents</CardTitle>
                                <CardDescription>Please upload these documents to proceed</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-3">
                                    {order.requiredDocuments.map((doc, index) => {
                                        const uploaded = order.uploadedDocuments?.find(
                                            d => d.name.toLowerCase().includes(doc.toLowerCase().split(' ')[0])
                                        )
                                        return (
                                            <div
                                                key={index}
                                                className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                                            >
                                                <div className="flex items-center gap-3">
                                                    {uploaded ? (
                                                        <CheckCircle className="h-5 w-5 text-green-500" />
                                                    ) : (
                                                        <FileText className="h-5 w-5 text-muted-foreground" />
                                                    )}
                                                    <div>
                                                        <p className="font-medium text-sm">{doc}</p>
                                                        {uploaded && (
                                                            <p className="text-xs text-muted-foreground">
                                                                Uploaded {formatDate(uploaded.uploadedAt!)}
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>
                                                {uploaded ? (
                                                    <Button variant="ghost" size="sm">
                                                        <Download className="h-4 w-4 mr-2" />
                                                        View
                                                    </Button>
                                                ) : (
                                                    <Button size="sm" variant="outline">
                                                        <Upload className="h-4 w-4 mr-2" />
                                                        Upload
                                                    </Button>
                                                )}
                                            </div>
                                        )
                                    })}
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Uploaded Documents */}
                    {order.uploadedDocuments && order.uploadedDocuments.length > 0 && (
                        <Card>
                            <CardHeader>
                                <CardTitle>Uploaded Documents</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-3">
                                    {order.uploadedDocuments.map((doc) => (
                                        <div
                                            key={doc.id}
                                            className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                                        >
                                            <div className="flex items-center gap-3">
                                                <FileText className="h-5 w-5 text-brand-500" />
                                                <div>
                                                    <p className="font-medium text-sm">{doc.name}</p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {formatFileSize(doc.size)} • {formatDate(doc.uploadedAt)}
                                                    </p>
                                                </div>
                                            </div>
                                            <Button variant="ghost" size="sm">
                                                <Download className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Deliverables */}
                    {order.deliverables && order.deliverables.length > 0 && (
                        <Card className="border-green-200 bg-green-50">
                            <CardHeader>
                                <CardTitle className="text-green-800">Deliverables</CardTitle>
                                <CardDescription className="text-green-700">
                                    Files delivered by our team
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-3">
                                    {order.deliverables.map((doc) => (
                                        <div
                                            key={doc.id}
                                            className="flex items-center justify-between p-3 bg-white rounded-lg"
                                        >
                                            <div className="flex items-center gap-3">
                                                <FileText className="h-5 w-5 text-green-600" />
                                                <div>
                                                    <p className="font-medium text-sm">{doc.name}</p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {formatFileSize(doc.size)} • {formatDate(doc.uploadedAt)}
                                                    </p>
                                                </div>
                                            </div>
                                            <Button size="sm" className="bg-green-600 hover:bg-green-700">
                                                <Download className="h-4 w-4 mr-2" />
                                                Download
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    )}
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Order Summary */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Order Summary</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Service</span>
                                <span className="font-medium">{service?.name}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Order Date</span>
                                <span className="font-medium">{formatDate(order.createdAt)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Est. Duration</span>
                                <span className="font-medium">{service?.estimatedDuration || 'N/A'}</span>
                            </div>
                            <Separator />
                            <div className="flex justify-between text-lg">
                                <span className="font-semibold">Total Paid</span>
                                <span className="font-bold text-brand-500">
                                    {formatCurrency(order.price)}
                                </span>
                            </div>
                            <Badge
                                className={
                                    order.paymentStatus === 'paid'
                                        ? 'bg-green-100 text-green-800 w-full justify-center py-2'
                                        : 'bg-yellow-100 text-yellow-800 w-full justify-center py-2'
                                }
                            >
                                {order.paymentStatus === 'paid' ? '✓ Payment Complete' : 'Payment Pending'}
                            </Badge>
                        </CardContent>
                    </Card>

                    {/* Notes */}
                    {order.notes && (
                        <Card>
                            <CardHeader>
                                <CardTitle>Your Notes</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground">{order.notes}</p>
                            </CardContent>
                        </Card>
                    )}

                    {/* Need Help */}
                    <Card className="bg-brand-50 border-brand-200">
                        <CardContent className="p-6 text-center">
                            <MessageCircle className="h-10 w-10 text-brand-500 mx-auto mb-3" />
                            <h4 className="font-semibold mb-2">Need Help?</h4>
                            <p className="text-sm text-muted-foreground mb-4">
                                Have questions about your order?
                            </p>
                            <Button className="w-full bg-brand-500 hover:bg-brand-600">
                                Contact Support
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
