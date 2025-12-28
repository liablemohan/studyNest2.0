'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
    LayoutDashboard,
    Users,
    Package,
    Briefcase,
    Home,
    BarChart3,
    Bell,
    LogOut,
    ChevronLeft,
    ChevronRight,
    Settings,
} from 'lucide-react'
import { useState } from 'react'
import { adminNav } from '@/config/navigation'
import { siteConfig } from '@/config/site'
import { useAuth } from '@/context/AuthContext'
import { cn } from '@/lib/utils'

const iconMap: Record<string, React.FC<{ className?: string }>> = {
    LayoutDashboard,
    Users,
    Package,
    Briefcase,
    Home,
    BarChart3,
    Bell,
    Settings,
}

export function AdminSidebar() {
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
                'hidden lg:flex flex-col bg-brand-500 text-white h-screen sticky top-0 transition-all duration-300',
                collapsed ? 'w-16' : 'w-64'
            )}
        >
            {/* Logo */}
            <div className="h-16 flex items-center justify-between px-4 border-b border-brand-400">
                {!collapsed && (
                    <Link href="/admin" className="flex items-center space-x-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-brand-500 font-bold">
                            S
                        </div>
                        <div>
                            <span className="text-lg font-display font-bold">
                                {siteConfig.name}
                            </span>
                            <span className="block text-xs text-beige-300">Admin Panel</span>
                        </div>
                    </Link>
                )}
                {collapsed && (
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-brand-500 font-bold mx-auto">
                        S
                    </div>
                )}
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto p-3 space-y-1">
                {adminNav.map((item) => {
                    const Icon = item.icon ? iconMap[item.icon] : null
                    const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`)

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                                isActive
                                    ? 'bg-white text-brand-500'
                                    : 'text-beige-200 hover:bg-brand-400 hover:text-white',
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
            <div className="p-3 border-t border-brand-400 space-y-2">
                <Link
                    href="/"
                    className={cn(
                        'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-beige-200 hover:bg-brand-400 hover:text-white transition-colors w-full',
                        collapsed && 'justify-center px-2'
                    )}
                    title={collapsed ? 'Back to Site' : undefined}
                >
                    <Home className="h-5 w-5" />
                    {!collapsed && <span>Back to Site</span>}
                </Link>
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className={cn(
                        'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-beige-200 hover:bg-brand-400 hover:text-white transition-colors w-full',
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
                        'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-300 hover:bg-red-500/20 transition-colors w-full',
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
