'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
    LayoutDashboard,
    Package,
    CreditCard,
    FileText,
    Receipt,
    Settings,
    LogOut,
    ChevronLeft,
    ChevronRight,
} from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { dashboardNav } from '@/config/navigation'
import { siteConfig } from '@/config/site'
import { useAuth } from '@/context/AuthContext'
import { cn } from '@/lib/utils'

const iconMap: Record<string, React.FC<{ className?: string }>> = {
    LayoutDashboard,
    Package,
    CreditCard,
    FileText,
    Receipt,
    Settings,
}

export function DashboardSidebar() {
    const [collapsed, setCollapsed] = useState(false)
    const pathname = usePathname()
    const { logout } = useAuth()

    const handleLogout = async () => {
        await logout()
        window.location.href = '/'
    }

    return (
        <aside
            className={cn(
                'hidden lg:flex flex-col bg-white dark:bg-brand-800 border-r border-border h-screen sticky top-0 transition-all duration-300',
                collapsed ? 'w-16' : 'w-64'
            )}
        >
            {/* Logo */}
            <div className="h-16 flex items-center justify-between px-4 border-b border-border">
                {!collapsed && (
                    <Link href="/" className="flex items-center space-x-2">
                        <img
                            src="/logo.png"
                            alt={siteConfig.name}
                            className="h-10 w-auto"
                        />
                        <span className="text-lg font-display font-bold text-brand-500">
                            {siteConfig.name}
                        </span>
                    </Link>
                )}
                {collapsed && (
                    <img
                        src="/logo.png"
                        alt={siteConfig.name}
                        className="h-8 w-auto mx-auto"
                    />
                )}
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto p-3 space-y-1">
                {dashboardNav.map((item) => {
                    const Icon = item.icon ? iconMap[item.icon] : null
                    const isActive = pathname === item.href

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                                isActive
                                    ? 'bg-brand-500 text-white'
                                    : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                                collapsed && 'justify-center px-2'
                            )}
                            title={collapsed ? item.title : undefined}
                        >
                            {Icon && <Icon className={cn('h-5 w-5', collapsed && 'h-5 w-5')} />}
                            {!collapsed && <span>{item.title}</span>}
                        </Link>
                    )
                })}
            </nav>

            {/* Collapse Toggle & Logout */}
            <div className="p-3 border-t border-border space-y-2">
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className={cn(
                        'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors w-full',
                        collapsed && 'justify-center px-2'
                    )}
                >
                    {collapsed ? (
                        <ChevronRight className="h-5 w-5" />
                    ) : (
                        <>
                            <ChevronLeft className="h-5 w-5" />
                            <span>Collapse</span>
                        </>
                    )}
                </button>
                <button
                    onClick={handleLogout}
                    className={cn(
                        'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors w-full',
                        collapsed && 'justify-center px-2'
                    )}
                    title={collapsed ? 'Logout' : undefined}
                >
                    <LogOut className="h-5 w-5" />
                    {!collapsed && <span>Logout</span>}
                </button>
            </div>
        </aside>
    )
}
