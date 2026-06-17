import { useEffect, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { LogOut } from 'lucide-react'
import { clsx } from 'clsx'
import { useAuth } from '../context/AuthContext'
import { fetchProducts } from '../lib/productsService'
import { getRecentlyViewedProductIds } from '../lib/recentViews'
import ProductCard from '../components/product/ProductCard'
import { Spinner } from '../components/ui'

const accountNav = [
  { to: '/account', label: 'Акаунт учасника клубу', end: true },
  { to: '/account/orders', label: 'Мої замовлення' },
  { to: '/account/data', label: 'Мої дані' },
]

const coupons = [
  {
    title: '100 UAH ЗНИЖКИ',
    text: 'При покупці мінімум 300 UAH. Купон дійсний протягом 14 днів після активації. Купон не можна поєднувати з іншими акціями.',
    points: 200,
  },
  {
    title: 'БЕЗКОШТОВНА ДОСТАВКА',
    text: 'При покупці мінімум 1 UAH. Купон дійсний протягом 14 днів після активації. Купон не можна поєднувати з іншими акціями.',
    points: 400,
  },
]

function AccountSidebar({ onSignOut }) {
  return (
    <aside className="w-full border border-[#d1bda7] bg-[#e9ded2] lg:w-[288px] lg:shrink-0">
      <nav className="grid sm:grid-cols-3 lg:block">
        {accountNav.map(item => (
          <NavLink key={item.to} to={item.to} end={item.end}>
            {({ isActive }) => (
              <span
                className={clsx(
                  'flex min-h-[65px] items-center justify-center border-[#d1bda7] px-4 text-center text-[16px] leading-tight text-[#86654f] transition-colors sm:border-r sm:last:border-r-0 lg:border-b lg:border-r-0 lg:text-[20px]',
                  isActive ? 'font-medium' : 'bg-[#e9ded2] hover:bg-[#ddd0c4]'
                )}
                style={isActive
                  ? { background: 'radial-gradient(ellipse at center, #cdbba7 0%, #e9ded2 100%)' }
                  : undefined
                }
              >
                {item.label}
              </span>
            )}
          </NavLink>
        ))}
      </nav>
      <button
        type="button"
        onClick={onSignOut}
        className="flex min-h-[65px] w-full items-center justify-center gap-2 border-t border-[#d1bda7] px-4 text-[16px] text-[#86654f] transition-colors hover:bg-[#ddd0c4] lg:text-[20px]"
      >
        <LogOut size={18} />
        Вийти
      </button>
    </aside>
  )
}

function CouponCard({ title, text, points }) {
  return (
    <article className="relative min-h-[170px] rounded-[14px] bg-[#86654f] px-8 py-5 text-white sm:min-h-[245px] sm:px-10">
      <span className="absolute -left-4 top-1/2 h-12 w-8 -translate-y-1/2 rounded-r-full bg-[#efe6db]" aria-hidden="true" />
      <span className="absolute -right-4 top-1/2 h-12 w-8 -translate-y-1/2 rounded-l-full bg-[#efe6db]" aria-hidden="true" />
      <h2 className="text-[20px] font-extrabold leading-tight">{title}</h2>
      <p className="mt-1 max-w-[314px] text-[16px] leading-tight sm:text-[18px]">{text}</p>
      <button
        type="button"
        disabled
        className="mt-5 flex h-[56px] w-full items-center justify-center rounded-[22px] bg-[#d9d9d9] px-4 text-[32px] font-normal leading-normal text-white whitespace-nowrap sm:absolute sm:bottom-[22px] sm:left-4 sm:right-4 sm:mt-0 sm:w-auto"
        style={{ fontFamily: 'Inter, sans-serif' }}
      >
        Активуй за {points} балів
      </button>
    </article>
  )
}

function RecentProducts({ products, loading }) {
  return (
    <section className="mt-8 bg-[#e9ded2] px-4 py-6 md:px-8 lg:mt-[72px] lg:min-h-[837px]">
      <h2 className="text-center text-[28px] font-extrabold leading-tight text-[#86654f] md:text-[32px]">
        Останні перегляди
      </h2>

      {loading ? (
        <div className="flex justify-center py-16">
          <Spinner size={32} />
        </div>
      ) : (
        <div className="mt-5 grid max-w-[390px] grid-cols-1 gap-6 sm:max-w-none sm:grid-cols-2 lg:mt-6 lg:grid-cols-3">
          {products.map(product => (
            <ProductCard key={product.id} product={product} favoriteColor="#878383" />
          ))}
        </div>
      )}
    </section>
  )
}

export default function Account() {
  const { signOut } = useAuth()
  const navigate = useNavigate()
  const [recentProducts, setRecentProducts] = useState([])
  const [loadingRecent, setLoadingRecent] = useState(true)

  useEffect(() => {
    let alive = true
    async function loadRecentProducts() {
      setLoadingRecent(true)
      try {
        const recentIds = getRecentlyViewedProductIds()
        const { products } = await fetchProducts({ limit: 200 })
        const byId = new Map(products.map(product => [product.id, product]))
        const recent = recentIds.map(id => byId.get(id)).filter(Boolean)
        const visibleProducts = recent.length ? recent.slice(0, 3) : products.slice(0, 1)
        if (alive) setRecentProducts(visibleProducts)
      } catch {
        if (alive) setRecentProducts([])
      } finally {
        if (alive) setLoadingRecent(false)
      }
    }
    loadRecentProducts()
    return () => { alive = false }
  }, [])

  async function handleSignOut() {
    await signOut()
    navigate('/')
  }

  return (
    <div className="mx-auto w-full max-w-[1210px] px-4 pb-10 pt-6 lg:px-0 lg:pt-0">
      <div className="items-start gap-[94px] lg:flex">
        <AccountSidebar onSignOut={handleSignOut} />

        <main className="min-w-0 flex-1 pt-8 lg:pt-6">
          <h1 className="text-center text-[28px] font-extrabold leading-tight text-[#86654f] md:text-[32px]">
            Акаунт учасника клубу
          </h1>

          <div className="mt-6 grid gap-6 md:grid-cols-[283px_minmax(0,1fr)] md:items-center lg:mt-[29px]">
            <div className="flex h-[100px] w-full items-center justify-center rounded-[100px] bg-[#86654f] px-8 text-[34px] font-bold leading-none text-white md:text-[40px]">
              150 балів
            </div>

            <div className="space-y-5 text-[20px] leading-tight text-[#86654f] md:text-[24px]">
              <div className="flex items-center justify-between gap-4">
                <span>На перевірці (30 днів)</span>
                <strong className="font-extrabold">0 балів</strong>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span>Скоро закінчиться термін дії</span>
                <strong className="font-extrabold">0 балів</strong>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:mt-[65px]">
            {coupons.map(coupon => (
              <CouponCard key={coupon.title} {...coupon} />
            ))}
          </div>
        </main>
      </div>

      <RecentProducts products={recentProducts} loading={loadingRecent} />
    </div>
  )
}
