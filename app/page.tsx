'use client'

import StripeMethod from './payments/Stripe/stripe'

type Labels = {
  label: string
  value: number
}

export default function Home() {
  const labelButtons: Labels[] = [
    {
      label: 'Stripe',
      value: 0,
    },
    {
      label: 'Paypal',
      value: 1,
    },
    {
      label: 'Mercado Pago',
      value: 2,
    },
    {
      label: 'Paypal',
      value: 3,
    },
    {
      label: 'Mercado Pago',
      value: 4,
    },
  ]

  const handleClick = (value: number) => {
    console.log(value)
  }

  return (
    <section className='flex flex-col items-center p-20'>
      <div className='block p-6 bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700'>
        <p className='text-2xl text-white font-bold text-center mb-5'>
          Pasarela de pagos
        </p>
        <div className='inline-flex rounded-md shadow-xs' role='group'>
          {labelButtons.map(({ label, value }) => (
            <>
              <button
                type='button'
                className='px-4 py-2 text-sm font-medium text-gray-900 bg-white border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-blue-700 dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:hover:text-white dark:hover:bg-gray-700 dark:focus:ring-blue-500 dark:focus:text-white'
                onClick={() => handleClick(value)}
              >
                {label}
              </button>
            </>
          ))}
        </div>
        <StripeMethod />
      </div>
    </section>
  )
}
