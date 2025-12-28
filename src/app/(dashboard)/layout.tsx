'use client'

import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { DashboardSidebar } from '@/components/layout/DashboardSidebar'
import { AdminSidebar } from '@/components/layout/AdminSidebar'
import { DashboardHeader } from '@/components/layout/DashboardHeader'
import { LoadingPage } from '@/components/shared/LoadingSpinner'
import { useAuth } from '@/context/AuthContext'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { dashboardNav, adminNav } from '@/config/navigation'

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const { user, isAuthenticated, isLoading } = useAuth()
    const router = useRouter()
    const pathname = usePathname()
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    const isAdminRoute = pathname.startsWith('/admin')

    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            router.push('/login')
        }

        // Redirect students away from admin routes
        if (!isLoading && isAuthenticated && isAdminRoute && user?.role !== 'admin') {
            router.push('/dashboard')
        }
    }, [isLoading, isAuthenticated, isAdminRoute, user?.role, router])

    if (isLoading) {
        return <LoadingPage message="Loading your dashboard..." />
    }

    if (!isAuthenticated) {
        return null
    }

    return (
        <div className="flex h-screen bg-beige-50 dark:bg-brand-900 transition-colors">
            {/* Desktop Sidebar */}
            {isAdminRoute ? <AdminSidebar /> : <DashboardSidebar />}

            {/* Mobile Sidebar */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetContent side="left" className="p-0 w-64">
                    <MobileSidebar
                        isAdmin={isAdminRoute}
                        onClose={() => setMobileMenuOpen(false)}
                    />
                </SheetContent>
            </Sheet>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                <DashboardHeader onMenuClick={() => setMobileMenuOpen(true)} />
                <main className="flex-1 overflow-y-auto p-4 lg:p-6 bg-beige-50 dark:bg-brand-900 transition-colors">
                    {children}
                </main>
            </div>
        </div>
    )
}

function MobileSidebar({
    isAdmin,
    onClose
}: {
    isAdmin: boolean
    onClose: () => void
}) {
    const pathname = usePathname()
    const { logout } = useAuth()
    const nav = isAdmin ? adminNav : dashboardNav

    return (
        <div className={`h-full flex flex-col ${isAdmin ? 'bg-brand-500 text-white' : 'bg-white'}`}>
            <div className="h-16 flex items-center px-4 border-b border-border">
                <span className={`text-lg font-display font-bold ${isAdmin ? 'text-white' : 'text-brand-500'}`}>
                    {isAdmin ? 'Admin Panel' : 'Dashboard'}
                </span>
            </div>
            <nav className="flex-1 p-3 space-y-1">
                {nav.map((item) => {
                    const isActive = pathname === item.href
                    return (
                        <a
                            key={item.href}
                            href={item.href}
                            onClick={onClose}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive
                                ? isAdmin
                                    ? 'bg-white text-brand-500'
                                    : 'bg-brand-500 text-white'
                                : isAdmin
                                    ? 'text-beige-200 hover:bg-brand-400'
                                    : 'text-muted-foreground hover:bg-muted'
                                }`}
                        >
                            {item.title}
                        </a>
                    )
                })}
            </nav>
            <div className="p-3 border-t border-border">
                <button
                    onClick={async () => {
                        await logout()
                        window.location.href = '/'
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium ${isAdmin ? 'text-red-300 hover:bg-red-500/20' : 'text-red-600 hover:bg-red-50'
                        }`}
                >
                    Logout
                </button>
            </div>
        </div>
    )
}
