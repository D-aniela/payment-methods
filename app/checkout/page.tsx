// app/checkout/page.tsx
'use client'

import { loadStripe } from '@stripe/stripe-js'
import {
  Elements,
  PaymentElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js'
import { useEffect, useState } from 'react'

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
)

const CheckoutForm = () => {
  const stripe = useStripe()
  const elements = useElements()

  const [clientSecret, setClientSecret] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/payment-intent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: 1000 }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.clientSecret) {
          setClientSecret(data.clientSecret)
        } else {
          setMessage('Error al inicializar pago.')
        }
      })
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!stripe || !elements) return

    setLoading(true)

    const result = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${process.env.NEXT_PUBLIC_APP_URL}/success`,
      },
    })

    if (result.error) {
      setMessage(result.error.message || 'Error desconocido')
    }

    setLoading(false)
  }

  return (
    <div>
      {clientSecret ? (
        <Elements stripe={stripePromise} options={{ clientSecret }}>
          <form onSubmit={handleSubmit}>
            <PaymentElement />
            <button disabled={!stripe || loading}>
              {loading ? 'Procesando…' : 'Pagar'}
            </button>
          </form>
        </Elements>
      ) : (
        <div>Cargando formulario…</div>
      )}
      {message && <div>{message}</div>}
    </div>
  )
}

export default function CheckoutPage() {
  return <CheckoutForm />
}
