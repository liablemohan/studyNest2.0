import { loadStripe, Stripe } from '@stripe/stripe-js'

let stripePromise: Promise<Stripe | null>

export const getStripe = () => {
    if (!stripePromise) {
        stripePromise = loadStripe(
            process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || ''
        )
    }
    return stripePromise
}

interface CreateCheckoutSessionParams {
    priceId?: string
    packageId?: string
    serviceId?: string
    type: 'subscription' | 'one-time'
    successUrl: string
    cancelUrl: string
}

export async function createCheckoutSession(params: CreateCheckoutSessionParams) {
    const response = await fetch('/api/stripe/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
    })

    if (!response.ok) {
        throw new Error('Failed to create checkout session')
    }

    return response.json()
}

export async function redirectToCheckout(checkoutUrl: string) {
    window.location.href = checkoutUrl
}
