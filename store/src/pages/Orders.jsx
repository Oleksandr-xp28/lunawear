import { useEffect, useState } from 'react'
import { useNavigate, NavLink } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import { clsx } from 'clsx'
import { fetchOrdersByUser } from '../lib/ordersService'
import { fetchProducts } from '../lib/productsService'
import { useAuth } from '../context/AuthContext'
import { Spinner, Badge } from '../components/ui'
import ProductCard from '../components/product/ProductCard'

const STATUS_MAP = {
  pending: { label: 'В обробці', color: 'yellow' },
  processing: { label: 'Обробляється', color: 'yellow' },
  shipped: { label: 'Відправлено', color: 'accent' },
  delivered: { label: 'Доставлено', color: 'green' },
  cancelled: { label: 'Скасовано', color: 'red' },
}

const NAV_ITEMS = [
  { to: '/account', label: 'Акаунт учасника клубу', end: true },
  { to: '/account/orders', label: 'Мої замовлення' },
  { to: '/account/data', label: 'Мої дані' },
]

const RECOMMENDATION_FALLBACK_IMAGES = [
  '/figma-assets/orders-suggestion-kids.png',
  '/figma-assets/orders-suggestion-dress.png',
  '/figma-assets/orders-suggestion-trench.png',
]

const EMPTY_ORDERS_BOX_IMAGE = new URL('../assets/figma/empty-orders-box.png', import.meta.url).href

function formatDate(ts) {
  if (!ts) return ''
  const date = ts.toDate ? ts.toDate() : new Date(ts)
  return date.toLocaleDateString('uk-UA', { day: 'numeric', month: 'long', year: 'numeric' })
}

function formatPrice(value) {
  return `${Number(value || 0).toLocaleString('uk-UA')} грн`
}

function AccountNav() {
  return (
    <aside className="w-full border border-[#d1bda7] bg-[#e9ded2] lg:h-[468px] lg:w-[288px] lg:shrink-0">
      <nav className="grid sm:grid-cols-3 lg:block">
        {NAV_ITEMS.map(item => (
          <NavLink key={item.to} to={item.to} end={item.end}>
            {({ isActive }) => (
              <span
                className={clsx(
                  'flex min-h-[65px] items-center justify-center border-[#d1bda7] px-4 text-center text-[16px] leading-tight text-[#86654f] transition-colors sm:border-r sm:last:border-r-0 lg:border-b lg:border-r-0 lg:text-[20px]',
                  isActive ? 'font-normal' : 'bg-[#e9ded2] hover:bg-[#ddd0c4]'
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
    </aside>
  )
}

function OrderCard({ order }) {
  const status = STATUS_MAP[order.status] || { label: order.status || 'Невідомо', color: 'default' }

  return (
    <article className="rounded-[10px] border border-[#d1bda7] bg-white p-5 text-[#86654f]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <span className="text-[14px] text-[#a08070]">{formatDate(order.createdAt)}</span>
        <Badge color={status.color}>{status.label}</Badge>
      </div>

      <div className="space-y-2">
        {order.items?.map((item, index) => (
          <p key={`${item.productId || item.name}-${index}`} className="text-[16px] leading-tight text-[#3d2b1f]">
            {item.name} x {item.quantity}{item.size ? ` (${item.size})` : ''}
          </p>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-[#f3daca] pt-3">
        <span className="text-[14px] text-[#a08070]">Разом</span>
        <span className="text-[20px] font-extrabold text-[#86654f]">{formatPrice(order.total)}</span>
      </div>
    </article>
  )
}

function EmptyOrders() {
  return (
    <div className="flex flex-col items-center text-center text-[#86654f]">
      <img
        src={EMPTY_ORDERS_BOX_IMAGE}
        alt=""
        className="h-[168px] w-[168px] object-cover md:h-[255px] md:w-[255px]"
      />
      <div className="-mt-1 md:-mt-4">
        <p className="text-[24px] font-extrabold leading-tight md:text-[32px]">Замовлення відсутні</p>
        <p className="mt-4 text-[18px] font-normal leading-tight md:text-[20px]">Немає замовлень за весь період</p>
      </div>
    </div>
  )
}

function OrdersContent({ loading, orders }) {
  if (loading) {
    return (
      <div className="flex justify-center py-16">
        <Spinner size={32} />
      </div>
    )
  }

  if (orders.length === 0) return <EmptyOrders />

  return (
    <div className="mx-auto w-full max-w-[620px] space-y-4">
      {orders.map(order => <OrderCard key={order.id} order={order} />)}
    </div>
  )
}

function Recommendations({ products }) {
  if (!products.length) return null

  return (
    <section className="mt-10 bg-[#e9ded2] px-4 py-6 md:px-8 lg:mt-[63px] lg:min-h-[857px] lg:px-0 lg:pt-4">
      <h2 className="text-center text-[28px] font-extrabold leading-tight text-[#86654f] md:text-[32px]">
        Не забувайте про ці продукти
      </h2>

      <div className="mx-auto mt-5 grid max-w-[390px] grid-cols-1 gap-6 sm:max-w-none sm:grid-cols-2 lg:mt-6 lg:grid-cols-3">
        {products.map((product, index) => {
          const hasImage = product.images?.[0] || product.mainImageUrl || product.image
          const productWithFallbackImage = hasImage
            ? product
            : { ...product, image: RECOMMENDATION_FALLBACK_IMAGES[index % RECOMMENDATION_FALLBACK_IMAGES.length] }

          return (
            <ProductCard key={product.id} product={productWithFallbackImage} favoriteColor="#878383" />
          )
        })}
      </div>
    </section>
  )
}

export default function Orders() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [suggested, setSuggested] = useState([])

  useEffect(() => {
    if (!user) return undefined

    let alive = true
    setLoading(true)

    fetchOrdersByUser(user.uid)
      .then(userOrders => {
        if (alive) setOrders(userOrders)
      })
      .finally(() => {
        if (alive) setLoading(false)
      })

    fetchProducts({ limit: 3 })
      .then(result => {
        if (alive) setSuggested(result.products)
      })
      .catch(() => {
        if (alive) setSuggested([])
      })

    return () => { alive = false }
  }, [user])

  return (
    <>
      <div className="mx-auto w-full max-w-[640px] px-4 pb-10 pt-4 lg:hidden">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-5 flex items-center gap-1 text-sm text-[#a08070] transition-colors hover:text-[#86654f]"
        >
          <ChevronLeft size={16} />
          Назад
        </button>
        <h1 className="mb-5 text-[28px] font-extrabold leading-tight text-[#86654f]">Мої замовлення</h1>
        <OrdersContent loading={loading} orders={orders} />
        <Recommendations products={suggested} />
      </div>

      <div className="mx-auto hidden w-full max-w-[1210px] pb-[82px] pt-0 lg:block">
        <div className="flex min-h-[468px] items-start gap-[94px]">
          <AccountNav />

          <main className="min-w-0 flex-1 pt-3">
            <h1 className="text-center text-[32px] font-extrabold leading-tight text-[#86654f]">
              Мої замовлення
            </h1>
            <div className="mt-0">
              <OrdersContent loading={loading} orders={orders} />
            </div>
          </main>
        </div>

        <Recommendations products={suggested} />
      </div>
    </>
  )
}
