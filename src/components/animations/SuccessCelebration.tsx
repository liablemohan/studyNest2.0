'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Confetti from 'react-confetti'
import { LouisOwl } from '@/components/mascot'
import { Button } from '@/components/ui/button'
import { X } from 'lucide-react'

interface SuccessCelebrationProps {
    isOpen: boolean
    onClose: () => void
    title?: string
    message?: string
}

export function SuccessCelebration({
    isOpen,
    onClose,
    title = 'Félicitations! 🎉',
    message = 'Your action was completed successfully!'
}: SuccessCelebrationProps) {
    const [windowSize, setWindowSize] = useState({ width: 0, height: 0 })
    const [showConfetti, setShowConfetti] = useState(true)

    useEffect(() => {
        setWindowSize({
            width: window.innerWidth,
            height: window.innerHeight
        })
    }, [])

    useEffect(() => {
        if (isOpen) {
            setShowConfetti(true)
            const timer = setTimeout(() => setShowConfetti(false), 5000)
            return () => clearTimeout(timer)
        }
    }, [isOpen])

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/50 z-50"
                    />

                    {/* Confetti */}
                    {showConfetti && (
                        <Confetti
                            width={windowSize.width}
                            height={windowSize.height}
                            colors={['#1E3A5F', '#E6D2B1', '#D4AF37', '#ffffff']}
                            recycle={false}
                            numberOfPieces={200}
                            style={{ position: 'fixed', top: 0, left: 0, zIndex: 51 }}
                        />
                    )}

                    {/* Modal */}
                    <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                        className="fixed inset-0 flex items-center justify-center z-52 pointer-events-none"
                    >
                        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md mx-4 text-center pointer-events-auto relative">
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={onClose}
                                className="absolute top-4 right-4"
                            >
                                <X className="h-4 w-4" />
                            </Button>

                            <motion.div
                                animate={{
                                    rotate: [0, -10, 10, -10, 10, 0],
                                    scale: [1, 1.1, 1]
                                }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                className="mb-6"
                            >
                                <LouisOwl pose="celebrating" size="xl" />
                            </motion.div>

                            <motion.h2
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.3 }}
                                className="text-2xl font-display font-bold text-brand-500 mb-2"
                            >
                                {title}
                            </motion.h2>

                            <motion.p
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.5 }}
                                className="text-muted-foreground mb-6"
                            >
                                {message}
                            </motion.p>

                            <motion.div
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.7 }}
                            >
                                <Button
                                    onClick={onClose}
                                    className="bg-brand-500 hover:bg-brand-600"
                                >
                                    Continue
                                </Button>
                            </motion.div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}
