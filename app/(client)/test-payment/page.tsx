'use client'

import { useState, useEffect } from 'react'

export default function TestPaymentPage() {
    const [loading, setLoading] = useState(false)
    const [result, setResult] = useState<any>(null)
    const [error, setError] = useState('')

    useEffect(() => {
        // Load Snap.js
        const snapUrl = process.env.NEXT_PUBLIC_MIDTRANS_SNAP_URL || 'https://app.sandbox.midtrans.com/snap/snap.js'
        const clientKey = process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY || ''

        const script = document.createElement('script')
        script.src = snapUrl
        script.setAttribute('data-client-key', clientKey)
        script.async = true
        document.body.appendChild(script)

        return () => {
            document.body.removeChild(script)
        }
    }, [])

    const handlePayment = async () => {
        try {
            setLoading(true)
            setError('')
            setResult(null)

            // 1. Create transaction via API
            // Since we don't have a direct "test payment" endpoint, we might need to simulate a project payment
            // For now, let's assume we call a specific test endpoint or existing invoice payment
            // But we can create a temporary API route for testing payment generation if needed.
            // Or we can try to hit the existing /api/payment/checkout if it supports raw parameters?
            // No, existing checkout likely requires an Invoice ID.

            // Let's create a temporary test transaction directly by calling a new test API route we'll make?
            // Or better, let's just make this page call an internal server action or API that uses the service directly.

            const res = await fetch('/api/test-payment-gen', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ amount: 100000 })
            })

            if (!res.ok) throw new Error('Failed to create transaction')

            const data = await res.json()
            setResult(data)

            // 2. Trigger Snap
            if (window.snap) {
                window.snap.pay(data.snapToken, {
                    onSuccess: (result: any) => console.log('success', result),
                    onPending: (result: any) => console.log('pending', result),
                    onError: (result: any) => console.log('error', result),
                    onClose: () => console.log('customer closed the popup without finishing the payment'),
                })
            } else {
                setError('Snap.js not loaded')
            }

        } catch (err: any) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="p-10">
            <h1 className="text-2xl font-bold mb-4">Test Payment Flow</h1>
            <button
                onClick={handlePayment}
                disabled={loading}
                className="px-4 py-2 bg-blue-600 text-white rounded disabled:bg-gray-400"
            >
                {loading ? 'Processing...' : 'Pay Rp 100.000'}
            </button>

            {error && <p className="text-red-600 mt-4">{error}</p>}

            {result && (
                <div className="mt-4 p-4 bg-gray-100 rounded">
                    <pre>{JSON.stringify(result, null, 2)}</pre>
                </div>
            )}
        </div>
    )
}

declare global {
    interface Window {
        snap: any
    }
}
