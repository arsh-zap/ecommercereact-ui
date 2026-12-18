import { useState } from 'react'
import { Link } from 'react-router-dom'
import { products } from '../products.js'

function ShoppingBagIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden="true">
      <path d="M5 8.5h14l1 12H4l1-12Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M9 9V6a3 3 0 0 1 6 0v3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

function ProductsPage({ cartItems, onAddToCart }) {
  const [announcement, setAnnouncement] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortOrder, setSortOrder] = useState('featured')
  const cartCount = Object.values(cartItems).reduce((total, quantity) => total + quantity, 0)
  const normalizedSearch = searchQuery.trim().toLowerCase()
  const visibleProducts = products
    .filter((product) => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
      const searchableText = `${product.name} ${product.description} ${product.category}`.toLowerCase()
      return matchesCategory && searchableText.includes(normalizedSearch)
    })
    .sort((first, second) => {
      if (sortOrder === 'price-low') return first.price - second.price
      if (sortOrder === 'price-high') return second.price - first.price
      return products.indexOf(first) - products.indexOf(second)
    })
  const categories = [
    { label: 'All finds', value: 'all' },
    { label: 'Home & living', value: 'Home' },
    { label: 'Accessories', value: 'Accessories' },
    { label: 'Fragrance', value: 'Fragrance' },
    { label: 'Stationery', value: 'Stationery' },
  ]

  function addToCart(product) {
    onAddToCart(product)
    setAnnouncement(`${product.name} added to your bag`)
  }

  return (
    <div className="min-h-screen bg-[#faf9fc] text-[#241a30]">
      <header className="border-b border-[#eee9f2] bg-white">
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link to="/products" className="inline-flex items-center gap-3" aria-label="Mere Goods home">
            <span className="grid size-10 place-items-center rounded-2xl bg-[#542b82] text-white">
              <svg viewBox="0 0 24 24" fill="none" className="size-6" aria-hidden="true">
                <path d="M4.5 18V6l7.5 7.1L19.5 6v12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="text-xl font-semibold tracking-[-0.04em]">Mere Goods</span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex" aria-label="Main navigation">
            <Link to="/products" className="text-[#542b82]">Shop</Link>
            <a href="#products" className="transition hover:text-[#542b82]">New arrivals</a>
            <a href="#sale" className="transition hover:text-[#542b82]">Sale</a>
          </nav>

          <div className="flex items-center gap-3">
            <Link to="/" className="hidden text-sm font-medium text-slate-500 transition hover:text-[#542b82] sm:block">Sign in</Link>
            <Link
              to="/cart"
              aria-label={`Shopping bag, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
              className="relative grid size-11 place-items-center rounded-full border border-[#eee9f2] text-[#542b82] transition hover:bg-[#f7f3fa]"
            >
              <ShoppingBagIcon />
              <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-[#542b82] text-[10px] font-semibold text-white">{cartCount}</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-5 pb-12 pt-7 sm:px-8 sm:pt-10 lg:px-12">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#825e9f]">The Mere edit</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-[-0.045em] sm:text-4xl">Find your next favorite</h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">Considered little things for living well, made to be kept close.</p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[250px_minmax(0,1fr)] xl:gap-10">
          <aside className="space-y-5 lg:sticky lg:top-6" aria-label="Shop sidebar">
            <section id="sale" className="relative isolate overflow-hidden rounded-[24px] bg-[#542b82] p-6 text-white shadow-[0_16px_36px_-22px_rgba(84,43,130,0.8)]">
              <div className="absolute -right-8 -top-10 -z-10 size-40 rounded-full border-[24px] border-white/10" />
              <div className="absolute -bottom-14 -left-12 -z-10 size-44 rounded-full bg-[#bb9bd7]/25 blur-2xl" />
              <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#eadcf8]">
                <span className="size-1.5 rounded-full bg-[#f7c987]" />
                Trending sale
              </p>
              <p className="mt-5 text-[42px] font-semibold leading-none tracking-[-0.06em]">Up to 30%</p>
              <p className="mt-2 text-lg font-medium">off the little things</p>
              <p className="mt-3 max-w-[190px] text-sm leading-5 text-white/70">A few customer favorites, at a little nicer price.</p>
              <a href="#products" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-[#542b82] transition hover:bg-[#f3eafa]">
                Shop the sale
                <span aria-hidden="true">→</span>
              </a>
              <p className="mt-4 text-[10px] text-white/50">Selected styles only · while they last</p>
            </section>

            <section className="rounded-[20px] border border-[#eee9f2] bg-white p-5">
              <h2 className="text-sm font-semibold">Shop by category</h2>
              <ul className="mt-3 space-y-1 text-sm text-slate-500">
                {categories.map((category) => (
                  <li key={category.value}>
                    <button
                      type="button"
                      onClick={() => setSelectedCategory(category.value)}
                      aria-pressed={selectedCategory === category.value}
                      className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left transition hover:bg-[#f7f3fa] hover:text-[#542b82] ${selectedCategory === category.value ? 'bg-[#f7f3fa] font-medium text-[#542b82]' : ''}`}
                    >
                      {category.label}
                      {category.value === 'all' && <span className="text-xs">6</span>}
                    </button>
                  </li>
                ))}
              </ul>
            </section>

            <div className="rounded-[20px] border border-[#eee9f2] bg-[#f5f1f8] p-5">
              <p className="text-sm font-semibold text-[#3d2c4d]">A little note</p>
              <p className="mt-1.5 text-xs leading-5 text-slate-500">Free shipping on orders over ₹75. Thoughtful finds, delivered to your door.</p>
            </div>
          </aside>

          <section id="products" aria-labelledby="products-heading">
            <div className="mb-5 grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(220px,280px)] sm:items-end">
              <div>
                <h2 id="products-heading" className="text-lg font-semibold tracking-[-0.02em]">Good things, picked for you</h2>
                <p className="mt-1 text-xs text-slate-500">{visibleProducts.length} thoughtful finds</p>
              </div>
              <label className="relative block">
                <span className="sr-only">Search products</span>
                <svg viewBox="0 0 24 24" fill="none" className="pointer-events-none absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-slate-400" aria-hidden="true">
                  <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.7" />
                  <path d="m16 16 4.2 4.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                </svg>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search products..."
                  className="h-11 w-full rounded-xl border border-[#eee9f2] bg-white pl-10 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-[#9b78b7] focus:ring-4 focus:ring-[#8c62b3]/10"
                />
              </label>
            </div>

            <div className="mb-5 flex justify-end">
              <label className="flex items-center gap-2 text-xs text-slate-500">
                Sort by
                <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)} className="rounded-lg border border-[#eee9f2] bg-white px-3 py-2 text-xs font-medium text-slate-700 outline-none focus:border-[#9b78b7]">
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: low to high</option>
                  <option value="price-high">Price: high to low</option>
                </select>
              </label>
            </div>

            <p className="sr-only" role="status" aria-live="polite">{announcement}</p>
            {visibleProducts.length === 0 ? (
              <div className="rounded-[20px] border border-[#eee9f2] bg-white px-6 py-14 text-center">
                <h3 className="text-base font-semibold text-[#30253b]">No finds just yet</h3>
                <p className="mt-2 text-sm text-slate-500">Try another search or choose a different category.</p>
                <button
                  type="button"
                  onClick={() => { setSearchQuery(''); setSelectedCategory('all') }}
                  className="mt-5 rounded-xl border border-[#d9cbe5] px-4 py-2.5 text-xs font-semibold text-[#542b82] transition hover:bg-[#f7f3fa]"
                >
                  Clear search and filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {visibleProducts.map((product) => (
                <article key={product.id} className="group overflow-hidden rounded-[20px] border border-[#eee9f2] bg-white transition duration-200 hover:-translate-y-1 hover:shadow-[0_18px_38px_-24px_rgba(53,34,72,0.32)]">
                  <div className={`relative aspect-[4/3] overflow-hidden ${product.color}`}>
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      loading="lazy"
                      className="size-full object-cover transition duration-500 group-hover:scale-[1.04]"
                    />
                    {product.badge && (
                      <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-semibold text-[#542b82] shadow-sm backdrop-blur">
                        {product.badge}
                      </span>
                    )}
                    <span className="absolute bottom-3 right-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-medium text-slate-600 backdrop-blur">{product.category}</span>
                  </div>
                  <div className="p-4 sm:p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-sm font-semibold leading-5 text-[#30253b]">{product.name}</h3>
                      <p className="shrink-0 text-sm font-semibold text-[#542b82]">₹{product.price.toFixed(2)}</p>
                    </div>
                    <p className="mt-2 min-h-10 text-xs leading-5 text-slate-500">{product.description}</p>
                    {cartItems[product.id] > 0 ? (
                      <p className="mt-4 flex h-10 items-center justify-center rounded-xl bg-[#f7f3fa] text-xs font-semibold text-[#542b82]">
                        Already in your basket
                      </p>
                    ) : (
                      <button
                        type="button"
                        onClick={() => addToCart(product)}
                        className="mt-4 flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-[#d9cbe5] text-xs font-semibold text-[#542b82] transition hover:border-[#542b82] hover:bg-[#542b82] hover:text-white focus:outline-none focus:ring-4 focus:ring-[#8c62b3]/15"
                      >
                        <ShoppingBagIcon />
                        Add to cart
                      </button>
                    )}
                  </div>
                </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
      <footer className="border-t border-[#eee9f2] bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-5 py-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <span>© 2026 Mere Goods</span>
          <span>Curated for the way you live.</span>
        </div>
      </footer>
    </div>
  )
}

export default ProductsPage
