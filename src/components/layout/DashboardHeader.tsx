'use client'

import Link from 'next/link'
import { Bell, Menu, Search, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useAuth } from '@/context/AuthContext'
import { getInitials } from '@/lib/utils'

interface DashboardHeaderProps {
    onMenuClick?: () => void
}

export function DashboardHeader({ onMenuClick }: DashboardHeaderProps) {
    const { user, logout } = useAuth()

    const handleLogout = async () => {
        await logout()
        window.location.href = '/'
    }

    return (
        <header className="sticky top-0 z-40 h-16 bg-white dark:bg-brand-800 border-b border-border flex items-center justify-between px-4 lg:px-6 transition-colors">
            {/* Left side - Mobile menu & Search */}
            <div className="flex items-center gap-4">
                {/* Mobile menu button */}
                <button
                    onClick={onMenuClick}
                    className="lg:hidden p-2 -ml-2 hover:bg-muted rounded-md"
                    aria-label="Open menu"
                >
                    <Menu className="h-5 w-5" />
                </button>

                {/* Search */}
                <div className="hidden sm:flex items-center gap-2 bg-muted dark:bg-brand-700 rounded-lg px-3 py-2 w-64">
                    <Search className="h-4 w-4 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="bg-transparent border-none outline-none text-sm flex-1 placeholder:text-muted-foreground"
                    />
                </div>
            </div>

            {/* Right side - Theme Toggle, Notifications & User */}
            <div className="flex items-center gap-3">
                {/* Theme Toggle */}
                <ThemeToggle variant="icon" />
                {/* Notifications */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="relative">
                            <Bell className="h-5 w-5" />
                            <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-gold-500 text-[10px] font-bold text-white flex items-center justify-center">
                                3
                            </span>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-80">
                        <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="flex flex-col items-start gap-1 cursor-pointer">
                            <span className="font-medium">Bank appointment confirmed</span>
                            <span className="text-xs text-muted-foreground">Dec 27 at 10:00 AM</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="flex flex-col items-start gap-1 cursor-pointer">
                            <span className="font-medium">Document uploaded successfully</span>
                            <span className="text-xs text-muted-foreground">2 hours ago</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="flex flex-col items-start gap-1 cursor-pointer">
                            <span className="font-medium">Welcome to StudyNest!</span>
                            <span className="text-xs text-muted-foreground">3 days ago</span>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-center text-brand-500 cursor-pointer">
                            View all notifications
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>

                {/* User menu */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="flex items-center gap-2">
                            <div className="h-8 w-8 rounded-full bg-brand-500 text-white text-sm font-medium flex items-center justify-center">
                                {user ? getInitials(user.firstName, user.lastName) : 'U'}
                            </div>
                            <span className="hidden sm:inline font-medium">
                                {user?.firstName} {user?.lastName}
                            </span>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                        <DropdownMenuLabel>
                            <div className="flex flex-col">
                                <span>{user?.firstName} {user?.lastName}</span>
                                <span className="text-xs font-normal text-muted-foreground">{user?.email}</span>
                            </div>
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem asChild>
                            <Link href="/dashboard">Dashboard</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                            <Link href="/dashboard/account">Account Settings</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                            <Link href="/dashboard/subscription">Subscription</Link>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                            className="text-red-600 cursor-pointer"
                            onClick={handleLogout}
                        >
                            Logout
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </header>
    )
}
