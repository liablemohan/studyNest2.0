import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { FileX, Home, RefreshCw } from 'lucide-react'
import Link from 'next/link'

interface EmptyStateProps {
    icon?: React.ReactNode
    title: string
    description?: string
    action?: {
        label: string
        href?: string
        onClick?: () => void
    }
    className?: string
}

export function EmptyState({
    icon,
    title,
    description,
    action,
    className,
}: EmptyStateProps) {
    return (
        <div
            className={cn(
                'flex flex-col items-center justify-center py-12 px-4 text-center',
                className
            )}
        >
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
                {icon || <FileX className="h-8 w-8 text-muted-foreground" />}
            </div>
            <h3 className="text-lg font-semibold mb-2">{title}</h3>
            {description && (
                <p className="text-muted-foreground text-sm max-w-sm mb-6">
                    {description}
                </p>
            )}
            {action && (
                action.href ? (
                    <Link href={action.href}>
                        <Button>{action.label}</Button>
                    </Link>
                ) : (
                    <Button onClick={action.onClick}>{action.label}</Button>
                )
            )}
        </div>
    )
}

interface ErrorStateProps {
    title?: string
    message?: string
    retry?: () => void
    className?: string
}

export function ErrorState({
    title = 'Something went wrong',
    message = 'An error occurred while loading this content. Please try again.',
    retry,
    className,
}: ErrorStateProps) {
    return (
        <div
            className={cn(
                'flex flex-col items-center justify-center py-12 px-4 text-center',
                className
            )}
        >
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-100 mb-4">
                <RefreshCw className="h-8 w-8 text-red-500" />
            </div>
            <h3 className="text-lg font-semibold mb-2">{title}</h3>
            <p className="text-muted-foreground text-sm max-w-sm mb-6">{message}</p>
            <div className="flex gap-3">
                {retry && (
                    <Button onClick={retry}>
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Try Again
                    </Button>
                )}
                <Link href="/">
                    <Button variant="outline">
                        <Home className="h-4 w-4 mr-2" />
                        Go Home
                    </Button>
                </Link>
            </div>
        </div>
    )
}
