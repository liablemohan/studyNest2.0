import { cn } from '@/lib/utils'
import { Check, Circle } from 'lucide-react'
import { formatDate, formatRelativeTime } from '@/lib/utils'

interface TimelineItem {
    status: string
    label: string
    timestamp: Date
    note?: string
    isCompleted: boolean
    isCurrent: boolean
}

interface StatusTimelineProps {
    items: TimelineItem[]
    className?: string
}

export function StatusTimeline({ items, className }: StatusTimelineProps) {
    return (
        <div className={cn('space-y-0', className)}>
            {items.map((item, index) => (
                <div key={index} className="flex gap-4">
                    {/* Timeline line and dot */}
                    <div className="flex flex-col items-center">
                        <div
                            className={cn(
                                'flex h-8 w-8 items-center justify-center rounded-full border-2',
                                item.isCompleted
                                    ? 'bg-green-500 border-green-500 text-white'
                                    : item.isCurrent
                                        ? 'bg-brand-500 border-brand-500 text-white'
                                        : 'bg-white border-muted text-muted-foreground'
                            )}
                        >
                            {item.isCompleted ? (
                                <Check className="h-4 w-4" />
                            ) : (
                                <Circle className="h-3 w-3 fill-current" />
                            )}
                        </div>
                        {index < items.length - 1 && (
                            <div
                                className={cn(
                                    'w-0.5 flex-1 min-h-[40px]',
                                    item.isCompleted ? 'bg-green-500' : 'bg-muted'
                                )}
                            />
                        )}
                    </div>

                    {/* Content */}
                    <div className="pb-6 flex-1">
                        <div className="flex items-center justify-between">
                            <h4
                                className={cn(
                                    'font-medium',
                                    item.isCurrent ? 'text-brand-500' : ''
                                )}
                            >
                                {item.label}
                            </h4>
                            <span className="text-xs text-muted-foreground">
                                {formatRelativeTime(item.timestamp)}
                            </span>
                        </div>
                        {item.note && (
                            <p className="text-sm text-muted-foreground mt-1">{item.note}</p>
                        )}
                        <p className="text-xs text-muted-foreground mt-1">
                            {formatDate(item.timestamp, 'MMM d, yyyy HH:mm')}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    )
}

interface OrderTimelineProps {
    statusHistory: Array<{
        status: string
        timestamp: Date
        note?: string
        updatedBy?: string
    }>
    currentStatus: string
}

const STATUS_LABELS: Record<string, string> = {
    payment_received: 'Payment Received',
    documents_requested: 'Documents Requested',
    documents_review: 'Documents Under Review',
    in_progress: 'In Progress',
    action_required: 'Action Required',
    awaiting_partner: 'Awaiting Partner',
    completed: 'Completed',
    delivered: 'Delivered',
}

export function OrderTimeline({ statusHistory, currentStatus }: OrderTimelineProps) {
    const items: TimelineItem[] = statusHistory.map((item, index) => ({
        status: item.status,
        label: STATUS_LABELS[item.status] || item.status,
        timestamp: item.timestamp,
        note: item.note,
        isCompleted: index < statusHistory.length - 1 || currentStatus === 'completed' || currentStatus === 'delivered',
        isCurrent: index === statusHistory.length - 1 && currentStatus !== 'completed' && currentStatus !== 'delivered',
    }))

    return <StatusTimeline items={items} />
}
