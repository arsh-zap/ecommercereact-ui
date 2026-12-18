import { useEffect, useState } from 'react'
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import CartPage from './components/CartPage.jsx'
import ProductsPage from './components/ProductsPage.jsx'

const initialForm = {
  name: '',
  email: '',
  password: '',
}

function AuthPage() {
  const [mode, setMode] = useState('login')
  const [formData, setFormData] = useState(initialForm)
  const [showPassword, setShowPassword] = useState(false)
  const isSignUp = mode === 'signup'

  function handleSubmit(event) {
    event.preventDefault()
    console.log(`${isSignUp ? 'Sign up' : 'Login'} form submitted`, formData)
  }

  function handleModeChange(nextMode) {
    setMode(nextMode)
    setFormData(initialForm)
    setShowPassword(false)
  }

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((currentForm) => ({ ...currentForm, [name]: value }))
  }

  return (
    <main className="min-h-screen bg-[#faf9fc] p-3 text-slate-900 sm:p-5 lg:p-8">
      <div className="mx-auto grid min-h-[calc(100vh-1.5rem)] max-w-[1440px] overflow-hidden rounded-[28px] bg-white shadow-[0_24px_90px_-35px_rgba(47,24,80,0.28)] sm:min-h-[calc(100vh-2.5rem)] lg:grid-cols-[1.03fr_0.97fr]">
        <section className="relative hidden min-h-[720px] overflow-hidden bg-[#542b82] px-12 py-10 text-white lg:flex lg:flex-col xl:px-16">
          <div className="absolute -left-28 top-44 h-80 w-80 rounded-full bg-[#9a6bd1]/25 blur-3xl" />
          <div className="absolute -bottom-36 -right-20 h-[480px] w-[480px] rounded-full bg-[#c4a4ef]/20 blur-3xl" />
          <div className="absolute right-0 top-0 h-full w-full bg-[radial-gradient(ellipse_at_75%_35%,rgba(255,255,255,0.12),transparent_42%)]" />

          <Link to="/" className="relative z-10 inline-flex w-fit items-center gap-3" aria-label="Mere home">
            <span className="grid size-10 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/20">
              <svg viewBox="0 0 24 24" fill="none" className="size-6" aria-hidden="true">
                <path d="M4.5 18V6l7.5 7.1L19.5 6v12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="text-xl font-semibold tracking-[-0.04em]">Mere Goods</span>
          </Link>

          <div className="relative z-10 mt-20 max-w-lg xl:mt-24">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-[#d9c4f4]">A little more you</p>
            <h1 className="max-w-md text-5xl font-semibold leading-[1.08] tracking-[-0.055em] xl:text-[60px]">
              Good things are just around the corner.
            </h1>
            <p className="mt-6 max-w-sm text-base leading-7 text-white/75">
              Find thoughtful pieces for everyday living, picked to make your next favorite thing feel closer.
            </p>
          </div>

          <div className="relative z-10 mt-auto flex min-h-[290px] items-end justify-center pt-10">
            <div className="absolute bottom-7 left-1/2 h-52 w-[75%] -translate-x-1/2 rounded-[50%] bg-[#2f194b]/35 blur-2xl" />
            <div className="relative flex h-[272px] w-full max-w-[480px] items-center justify-center">
              <div className="absolute left-[8%] top-[16%] size-3 rounded-full bg-[#eccb98]" />
              <div className="absolute right-[10%] top-[5%] size-2 rounded-full bg-white/70" />
              <div className="absolute right-[20%] top-[24%] size-4 rounded-full border border-white/40" />
              <div className="absolute left-[19%] top-[4%] h-10 w-10 rounded-full border border-white/25" />
              <div className="absolute bottom-0 h-40 w-[72%] rounded-t-[48%] bg-gradient-to-br from-[#d6b8f3] via-[#ac84d6] to-[#8058ad] shadow-[inset_-18px_-8px_30px_rgba(49,25,76,0.25)]" />
              <div className="absolute bottom-[66px] left-[22%] h-[126px] w-[25%] rotate-[-13deg] rounded-[30px_30px_17px_17px] bg-gradient-to-br from-[#f5dfc4] to-[#d2a982] shadow-[12px_18px_24px_rgba(47,25,70,0.25)]">
                <div className="absolute left-1/2 top-[-15px] h-7 w-[58%] -translate-x-1/2 rounded-t-full border-[5px] border-b-0 border-[#eccbac]" />
                <div className="absolute inset-x-0 top-[45%] text-center text-[10px] font-semibold tracking-[0.2em] text-[#976c4d]">Mere Goods</div>
              </div>
              <div className="absolute bottom-[57px] right-[21%] h-[145px] w-[28%] rotate-[10deg] rounded-[34px_34px_19px_19px] bg-gradient-to-br from-[#f9f4ed] to-[#d9c8b7] shadow-[12px_18px_24px_rgba(47,25,70,0.28)]">
                <div className="absolute left-1/2 top-[-19px] h-9 w-[52%] -translate-x-1/2 rounded-t-full border-[6px] border-b-0 border-[#e6d9cc]" />
                <div className="absolute left-1/2 top-[42%] h-10 w-10 -translate-x-1/2 rounded-full bg-[#a776ab]/75 blur-[1px]" />
              </div>
              <div className="absolute bottom-[26px] left-1/2 h-3 w-[62%] -translate-x-1/2 rounded-full bg-[#efdcf8]/45 blur-sm" />
            </div>
          </div>

          <div className="relative z-10 mt-2 flex items-center justify-between border-t border-white/15 pt-5 text-xs text-white/65">
            <span>Curated for the way you live.</span>
            <span>01 — 03</span>
          </div>
        </section>

        <section className="flex min-h-[calc(100vh-1.5rem)] flex-col px-5 py-7 sm:px-10 sm:py-10 lg:min-h-0 lg:px-12 xl:px-20">
          <header className="flex items-center justify-between lg:justify-end">
            <Link to="/" className="inline-flex items-center gap-2.5 lg:hidden" aria-label="Mere home">
              <span className="grid size-9 place-items-center rounded-xl bg-[#542b82] text-white">
                <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden="true">
                  <path d="M4.5 18V6l7.5 7.1L19.5 6v12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="text-lg font-semibold tracking-[-0.04em]">Mere Goods</span>
            </Link>
            <div className="flex items-center gap-4 text-sm">
              <Link to="/products" className="font-medium text-[#673a96] hover:text-[#48216f]">Shop</Link>
              <p className="hidden text-slate-500 sm:block">
                Need help? <a href="mailto:hello@Mere.example" className="font-medium text-[#673a96] hover:text-[#48216f]">Get in touch</a>
              </p>
            </div>
          </header>

          <div className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-center py-12 lg:py-8">
            <div className="mb-8">
              <p className="mb-3 text-sm font-semibold text-[#7950a5]">{isSignUp ? 'Join the good things' : 'Welcome back'}</p>
              <h2 className="text-[34px] font-semibold leading-tight tracking-[-0.05em] text-[#241a30] sm:text-[40px]">
                {isSignUp ? 'Create your account' : 'Sign in to Mere Goods'}
              </h2>
              <p className="mt-3 text-[15px] leading-6 text-slate-500">
                {isSignUp ? 'Make an account and find something you’ll love.' : 'Your next favorite find is waiting for you.'}
              </p>
            </div>

            <div className="mb-7 grid grid-cols-2 rounded-xl bg-[#f5f2f8] p-1">
              <button
                type="button"
                onClick={() => handleModeChange('login')}
                aria-pressed={!isSignUp}
                className={`rounded-[10px] px-4 py-2.5 text-sm font-semibold transition ${!isSignUp ? 'bg-white text-[#4c2870] shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
              >
                Sign in
              </button>
              <button
                type="button"
                onClick={() => handleModeChange('signup')}
                aria-pressed={isSignUp}
                className={`rounded-[10px] px-4 py-2.5 text-sm font-semibold transition ${isSignUp ? 'bg-white text-[#4c2870] shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
              >
                Create account
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {isSignUp && (
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-700">Full name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="h-[50px] w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-[#8c62b3] focus:ring-4 focus:ring-[#8c62b3]/10"
                  />
                </div>
              )}
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">Email address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="h-[50px] w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-[#8c62b3] focus:ring-4 focus:ring-[#8c62b3]/10"
                />
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label htmlFor="password" className="block text-sm font-medium text-slate-700">Password</label>
                  {!isSignUp && <a href="mailto:hello@Mere.example?subject=Password%20help" className="text-xs font-medium text-[#704397] hover:text-[#48216f]">Forgot password?</a>}
                </div>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete={isSignUp ? 'new-password' : 'current-password'}
                    placeholder={isSignUp ? 'At least 8 characters' : 'Enter your password'}
                    minLength={isSignUp ? 8 : undefined}
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="h-[50px] w-full rounded-xl border border-slate-200 bg-white px-4 pr-16 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-[#8c62b3] focus:ring-4 focus:ring-[#8c62b3]/10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute inset-y-0 right-0 px-4 text-xs font-semibold text-slate-500 hover:text-[#542b82]"
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>

              {isSignUp && (
                <label className="flex items-start gap-2.5 text-xs leading-5 text-slate-500">
                  <input type="checkbox" required className="mt-1 size-4 accent-[#673a96]" />
                  <span>I agree to the <a href="#terms" className="font-medium text-[#673a96] underline-offset-2 hover:underline">Terms of Service</a> and <a href="#privacy" className="font-medium text-[#673a96] underline-offset-2 hover:underline">Privacy Policy</a>.</span>
                </label>
              )}

              {!isSignUp && (
                <label className="flex items-center gap-2.5 text-sm text-slate-500">
                  <input type="checkbox" className="size-4 rounded accent-[#673a96]" />
                  Keep me signed in
                </label>
              )}

              <button
                type="submit"
                className="flex h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#542b82] px-4 text-sm font-semibold text-white shadow-[0_8px_18px_-8px_rgba(84,43,130,0.7)] transition hover:bg-[#45216f] focus:outline-none focus:ring-4 focus:ring-[#8c62b3]/25"
              >
                {isSignUp ? 'Create account' : 'Sign in'}
                <svg viewBox="0 0 20 20" fill="none" className="size-4" aria-hidden="true">
                  <path d="M4.5 10h11m0 0-4-4m4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </form>

            <p className="mt-7 text-center text-sm text-slate-500">
              {isSignUp ? 'Already have an account?' : 'New to Mere Goods?'}{' '}
              <button
                type="button"
                onClick={() => handleModeChange(isSignUp ? 'login' : 'signup')}
                className="font-semibold text-[#673a96] hover:text-[#48216f]"
              >
                {isSignUp ? 'Sign in' : 'Create an account'}
              </button>
            </p>
          </div>

          <footer className="flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-5 text-xs text-slate-400 sm:flex-row">
            <span>© 2026 Mere Goods</span>
            <div className="flex gap-5">
              <a href="#privacy" className="hover:text-slate-600">Privacy</a>
              <a href="#terms" className="hover:text-slate-600">Terms</a>
            </div>
          </footer>
        </section>
      </div>
    </main>
  )
}

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function App() {
  const [cartItems, setCartItems] = useState({})

  function addToCart(product) {
    setCartItems((currentItems) => ({
      ...currentItems,
      [product.id]: (currentItems[product.id] ?? 0) + 1,
    }))
  }

  function increaseQuantity(productId) {
    setCartItems((currentItems) => ({
      ...currentItems,
      [productId]: currentItems[productId] + 1,
    }))
  }

  function decreaseQuantity(productId) {
    setCartItems((currentItems) => ({
      ...currentItems,
      [productId]: Math.max(1, currentItems[productId] - 1),
    }))
  }

  function removeFromCart(productId) {
    setCartItems((currentItems) => {
      const nextItems = { ...currentItems }
      delete nextItems[productId]
      return nextItems
    })
  }

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<AuthPage />} />
        <Route path="/products" element={<ProductsPage cartItems={cartItems} onAddToCart={addToCart} />} />
        <Route
          path="/cart"
          element={
            <CartPage
              cartItems={cartItems}
              onIncrease={increaseQuantity}
              onDecrease={decreaseQuantity}
              onRemove={removeFromCart}
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}

export default App
