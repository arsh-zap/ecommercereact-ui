import { useState } from 'react'
import { Link } from 'react-router-dom'
import { products } from '../products.js'

function formatPrice(price) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(price)
}

function CartPage({ cartItems, onIncrease, onDecrease, onRemove }) {
  const [checkoutNotice, setCheckoutNotice] = useState('')
  const cartProducts = products.filter((product) => cartItems[product.id] > 0)
  const itemCount = Object.values(cartItems).reduce((total, quantity) => total + quantity, 0)
  const subtotal = cartProducts.reduce((total, product) => total + product.price * cartItems[product.id], 0)

  return (
    <div className="min-h-screen bg-[#faf9fc] text-[#241a30]">
      <header className="border-b border-[#eee9f2] bg-white">
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link
            to="/products"
            className="inline-flex items-center gap-3"
            aria-label="Continue shopping at Mere Goods"
          >
            <span className="grid size-10 place-items-center rounded-2xl bg-[#542b82] text-white">
              <svg viewBox="0 0 24 24" fill="none" className="size-6" aria-hidden="true">
                <path d="M4.5 18V6l7.5 7.1L19.5 6v12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="text-xl font-semibold tracking-[-0.04em]">Mere Goods</span>
          </Link>
          <Link
            to="/products"
            className="text-sm font-semibold text-[#673a96] transition hover:text-[#48216f]"
          >
            Continue shopping
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-5 pb-14 pt-8 sm:px-8 sm:pt-12 lg:px-12">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#825e9f]">Your picks</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-[-0.045em] sm:text-4xl">Your basket</h1>
          <p className="mt-2 text-sm text-slate-500">{itemCount} {itemCount === 1 ? 'item' : 'items'} in your basket</p>
        </div>

        {cartProducts.length === 0 ? (
          <section className="rounded-[24px] border border-[#eee9f2] bg-white px-6 py-16 text-center sm:py-20">
            <div className="mx-auto grid size-14 place-items-center rounded-full bg-[#f5f1f8] text-[#673a96]">
              <svg viewBox="0 0 24 24" fill="none" className="size-7" aria-hidden="true">
                <path d="M5 8.5h14l1 12H4l1-12Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                <path d="M9 9V6a3 3 0 0 1 6 0v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </div>
            <h2 className="mt-5 text-xl font-semibold tracking-[-0.03em]">Your basket is taking a breather</h2>
            <p className="mt-2 text-sm text-slate-500">Have a look around and add something you love.</p>
            <Link
              to="/products"
              className="mt-6 rounded-xl bg-[#542b82] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#45216f] focus:outline-none focus:ring-4 focus:ring-[#8c62b3]/20"
            >
              Explore the shop
            </Link>
          </section>
        ) : (
          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
            <section aria-label="Products in your basket" className="space-y-4">
              {cartProducts.map((product) => {
                const quantity = cartItems[product.id]

                return (
                  <article key={product.id} className="flex flex-col gap-4 rounded-[20px] border border-[#eee9f2] bg-white p-4 sm:flex-row sm:items-center sm:p-5">
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      className="h-36 w-full rounded-2xl object-cover sm:size-28"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#825e9f]">{product.category}</p>
                      <h2 className="mt-1 text-base font-semibold text-[#30253b]">{product.name}</h2>
                      <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500">{product.description}</p>
                      <p className="mt-2 text-sm font-semibold text-[#542b82]">{formatPrice(product.price)} <span className="font-normal text-slate-400">each</span></p>
                    </div>
                    <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                      <div className="inline-flex h-10 items-center rounded-xl border border-[#eee9f2]">
                        <button
                          type="button"
                          onClick={() => onDecrease(product.id)}
                          disabled={quantity <= 1}
                          aria-label={`Decrease ${product.name} quantity`}
                          className="grid size-10 place-items-center rounded-l-xl text-lg text-[#542b82] transition hover:bg-[#f7f3fa] disabled:cursor-not-allowed disabled:text-slate-300 disabled:hover:bg-transparent"
                        >
                          −
                        </button>
                        <span className="min-w-8 text-center text-sm font-semibold" aria-label={`${quantity} in basket`}>{quantity}</span>
                        <button
                          type="button"
                          onClick={() => onIncrease(product.id)}
                          aria-label={`Increase ${product.name} quantity`}
                          className="grid size-10 place-items-center rounded-r-xl text-lg text-[#542b82] transition hover:bg-[#f7f3fa]"
                        >
                          +
                        </button>
                      </div>
                      <p className="text-sm font-semibold text-[#30253b]">{formatPrice(product.price * quantity)}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemove(product.id)}
                      aria-label={`Remove ${product.name} from basket`}
                      className="self-end rounded-lg px-2 py-1 text-xs font-medium text-slate-400 transition hover:bg-red-50 hover:text-red-600 sm:self-start"
                    >
                      Remove
                    </button>
                  </article>
                )
              })}
            </section>

            <aside className="rounded-[20px] border border-[#eee9f2] bg-white p-5 sm:p-6">
              <h2 className="text-lg font-semibold">Order summary</h2>
              <div className="mt-5 space-y-3 border-b border-[#eee9f2] pb-5 text-sm">
                <div className="flex justify-between text-slate-500">
                  <span>Subtotal</span>
                  <span className="font-medium text-[#30253b]">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Shipping</span>
                  <span className="text-xs">Calculated at checkout</span>
                </div>
              </div>
              <div className="mt-5 flex justify-between text-base font-semibold">
                <span>Total</span>
                <span className="text-[#542b82]">{formatPrice(subtotal)}</span>
              </div>
              <p className="mt-2 text-[11px] leading-5 text-slate-400">Shipping and applicable taxes are calculated at checkout.</p>
              <button
                type="button"
                onClick={() => setCheckoutNotice('Checkout is not connected yet. Your basket is ready when it is.')}
                className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#542b82] px-4 text-sm font-semibold text-white shadow-[0_8px_18px_-8px_rgba(84,43,130,0.7)] transition hover:bg-[#45216f] focus:outline-none focus:ring-4 focus:ring-[#8c62b3]/25"
              >
                Checkout
                <svg viewBox="0 0 20 20" fill="none" className="size-4" aria-hidden="true">
                  <path d="M4.5 10h11m0 0-4-4m4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <p className="mt-3 min-h-5 text-center text-xs text-[#673a96]" role="status" aria-live="polite">{checkoutNotice}</p>
            </aside>
          </div>
        )}
      </main>
      <footer className="border-t border-[#eee9f2] bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-2 px-5 py-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <span>© 2026 Mere Goods</span>
          <span>Curated for the way you live.</span>
        </div>
      </footer>
    </div>
  )
}

export default CartPage
