'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { User } from '@/types'
import { MOCK_USERS, getPublicUser } from '@/data/mockUsers'

interface AuthContextType {
    user: User | null
    isAuthenticated: boolean
    isLoading: boolean
    login: (email: string, password: string) => Promise<void>
    loginWithGoogle: () => Promise<void>
    signup: (data: SignupData) => Promise<void>
    logout: () => Promise<void>
    updateUser: (data: Partial<User>) => void
}

interface SignupData {
    firstName: string
    lastName: string
    email: string
    password: string
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        checkSession()
    }, [])

    const checkSession = async () => {
        try {
            const storedUser = localStorage.getItem('studynest_user')
            if (storedUser) {
                setUser(JSON.parse(storedUser))
            }
        } catch (error) {
            console.error('Session check failed:', error)
        } finally {
            setIsLoading(false)
        }
    }

    const login = async (email: string, password: string) => {
        setIsLoading(true)

        try {
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 800))

            // Find user in mock data
            const foundUser = MOCK_USERS.find(
                u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
            )

            if (!foundUser) {
                throw new Error('Invalid email or password')
            }

            const publicUser = getPublicUser(foundUser)
            setUser(publicUser)
            localStorage.setItem('studynest_user', JSON.stringify(publicUser))
            localStorage.setItem('studynest_token', `mock_token_${foundUser.id}`)
        } catch (error) {
            throw error
        } finally {
            setIsLoading(false)
        }
    }

    const loginWithGoogle = async () => {
        setIsLoading(true)

        try {
            // Simulate Google OAuth flow
            await new Promise(resolve => setTimeout(resolve, 1000))

            // For demo, just login with the first student user
            const demoUser = MOCK_USERS.find(u => u.role === 'student')
            if (demoUser) {
                const publicUser = getPublicUser(demoUser)
                setUser(publicUser)
                localStorage.setItem('studynest_user', JSON.stringify(publicUser))
                localStorage.setItem('studynest_token', `mock_token_${demoUser.id}`)
            }
        } catch (error) {
            throw new Error('Google sign-in failed')
        } finally {
            setIsLoading(false)
        }
    }

    const signup = async (data: SignupData) => {
        setIsLoading(true)

        try {
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 800))

            // Check if email already exists
            const existingUser = MOCK_USERS.find(
                u => u.email.toLowerCase() === data.email.toLowerCase()
            )

            if (existingUser) {
                throw new Error('An account with this email already exists')
            }

            // Create new user (in real app, this would be an API call)
            const newUser: User = {
                id: `user_${Date.now()}`,
                email: data.email,
                firstName: data.firstName,
                lastName: data.lastName,
                role: 'student',
                createdAt: new Date(),
                updatedAt: new Date(),
            }

            setUser(newUser)
            localStorage.setItem('studynest_user', JSON.stringify(newUser))
            localStorage.setItem('studynest_token', `mock_token_${newUser.id}`)
        } catch (error) {
            throw error
        } finally {
            setIsLoading(false)
        }
    }

    const logout = async () => {
        setUser(null)
        localStorage.removeItem('studynest_user')
        localStorage.removeItem('studynest_token')
    }

    const updateUser = (data: Partial<User>) => {
        if (user) {
            const updatedUser = { ...user, ...data, updatedAt: new Date() }
            setUser(updatedUser)
            localStorage.setItem('studynest_user', JSON.stringify(updatedUser))
        }
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated: !!user,
                isLoading,
                login,
                loginWithGoogle,
                signup,
                logout,
                updateUser,
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}
