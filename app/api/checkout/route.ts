// app/api/checkout/route.ts
import { NextResponse, NextRequest } from 'next/server'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-03-31.basil',
})

export async function POST(req: NextRequest) {
  try {
    const { priceId } = await req.json()

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/success`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/cancel`,
    })

    return NextResponse.json({ url: session.url })
  } catch (error: unknown) {
    let message = 'Internal Server Error'
    if (error instanceof Error) message = error.message
    else if (typeof error === 'string') message = error
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
