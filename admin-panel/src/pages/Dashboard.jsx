import { useEffect, useState } from 'react'
import { Package, Tag, ShoppingCart, Star, TrendingUp, AlertCircle } from 'lucide-react'
import { collection, getCountFromServer, query, where, orderBy, limit, getDocs } from 'firebase/firestore'
import { db } from '../lib/firebase'
import { Spinner } from '../components/ui'

function StatCard({ icon: Icon, label, value, sub, accent }) {
  return (
    <div className="border border-[var(--border)] p-5 flex flex-col gap-4 hover:border-[var(--accent)]/40 transition-colors">
      <div className="flex items-center justify-between">
        <span className="text-xs text-[var(--text-muted)] uppercase tracking-widest">{label}</span>
        <div className={`w-8 h-8 flex items-center justify-center border ${accent ? 'border-[var(--accent)]/30 bg-[var(--accent)]/10 text-[var(--accent)]' : 'border-[var(--border)] text-[var(--text-muted)]'}`}>
          <Icon size={14} />
        </div>
      </div>
      <div>
        <span className="font-display text-4xl text-[var(--text)]">{value}</span>
        {sub && <p className="text-xs text-[var(--text-muted)] mt-1">{sub}</p>}
      </div>
    </div>
  )
}

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [recentProducts, setRecentProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      try {
        const [prodCount, catCount, activeCount] = await Promise.all([
          getCountFromServer(collection(db, 'products')).then(s => s.data().count),
          getCountFromServer(collection(db, 'categories')).then(s => s.data().count),
          getCountFromServer(query(collection(db, 'products'), where('isActive', '==', true))).then(s => s.data().count),
        ])

        const recentSnap = await getDocs(
          query(collection(db, 'products'), orderBy('createdAt', 'desc'), limit(5))
        )

        setStats({ prodCount, catCount, activeCount })
        setRecentProducts(recentSnap.docs.map(d => ({ id: d.id, ...d.data() })))
      } catch (e) {
        console.error(e)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <Spinner size={32} />
    </div>
  )

  return (
    <div className="flex flex-col gap-8">
      {/* Page header */}
      <div>
        <h1 className="font-display text-5xl text-[var(--text)] leading-none">Dashboard</h1>
        <p className="text-[var(--text-muted)] mt-1 text-sm">Огляд вашого магазину</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Package} label="Всього товарів" value={stats?.prodCount ?? 0} accent />
        <StatCard icon={TrendingUp} label="Активних товарів" value={stats?.activeCount ?? 0} sub="відображаються в магазині" />
        <StatCard icon={Tag} label="Категорій" value={stats?.catCount ?? 0} />
        <StatCard icon={AlertCircle} label="Не в наявності" value={stats?.prodCount - stats?.activeCount ?? 0} sub="потребують уваги" />
      </div>

      {/* Recent products */}
      <div>
        <h2 className="font-display text-2xl text-[var(--text)] mb-4">Останні товари</h2>
        {recentProducts.length === 0 ? (
          <p className="text-[var(--text-muted)] text-sm">Ще немає товарів.</p>
        ) : (
          <div className="border border-[var(--border)]">
            {recentProducts.map((p, i) => (
              <div
                key={p.id}
                className={`flex items-center gap-4 px-4 py-3 ${i < recentProducts.length - 1 ? 'border-b border-[var(--border)]' : ''}`}
              >
                {p.mainImageUrl ? (
                  <img src={p.mainImageUrl} alt={p.name} className="w-10 h-10 object-cover border border-[var(--border)]" />
                ) : (
                  <div className="w-10 h-10 bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center">
                    <Package size={14} className="text-[var(--text-muted)]" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[var(--text)] truncate">{p.name}</p>
                  <p className="text-xs text-[var(--text-muted)]">{p.basePrice} ₴</p>
                </div>
                <span className={`text-xs px-2 py-0.5 border ${p.isActive ? 'border-emerald-500/20 text-emerald-400 bg-emerald-500/10' : 'border-[var(--border)] text-[var(--text-muted)]'}`}>
                  {p.isActive ? 'Активний' : 'Прихований'}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
