// server-side (Next.js)
import Stripe from 'stripe'
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-03-31.basil',
})

interface CartItem {
  name: string
  price: number
}

export async function POST(req: Request) {
  const { items } = await req.json()
  console.log(items, '***************')

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    mode: 'payment',
    line_items: items.map((it: CartItem) => ({
      price_data: {
        currency: 'usd',
        product_data: { name: it.name },
        unit_amount: it.price,
      },
      quantity: 1,
    })),
    success_url: `${process.env.NEXT_PUBLIC_URL}/success`,
    cancel_url: `${process.env.NEXT_PUBLIC_URL}/cancel`,
  })

  return new Response(JSON.stringify({ url: session.url }), {
    headers: { 'Content-Type': 'application/json' },
  })
}
