'use client'
import { useState } from 'react'

const products = [
  { id: '1', name: 'Product 1', price: 1000 },
  { id: '2', name: 'Product 2', price: 2000 },
]

export default function StripeMethod() {
  const [cart] = useState(products)

  const handleCheckout = async () => {
    const res = await fetch('/api/create-checkout-session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: cart }),
    })

    const data = await res.json()
    // Ahora la API debe devolver { url: string } (la url de Checkout)
    if (!data?.url) {
      console.error('No se recibió session.url desde el servidor', data)
      return
    }

    // Redirige al navegador directamente
    window.location.href = data.url
  }

  return (
    <div className='pt-5 text-center'>
      <button
        className='text-white border-4 border-amber-200 rounded-lg p-3'
        onClick={handleCheckout}
      >
        Proceder al pago
      </button>
    </div>
  )
}
