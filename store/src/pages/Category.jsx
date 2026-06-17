import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { SlidersHorizontal } from 'lucide-react'
import { fetchProducts } from '../lib/productsService'
import { fetchAllCategories, getCategoryWithDescendantIds } from '../lib/categoriesService'
import ProductGrid from '../components/product/ProductGrid'
import FilterDrawer from '../components/filters/FilterDrawer'
import { Spinner } from '../components/ui'
import { useToast } from '../hooks/useToast'

function applyClientFilters(products, filters) {
  let result = [...products]
  if (filters.minPrice) result = result.filter(p => p.price >= filters.minPrice)
  if (filters.maxPrice) result = result.filter(p => p.price <= filters.maxPrice)
  if (filters.sizes?.length) result = result.filter(p => p.sizes?.some(s => filters.sizes.includes(s)))
  if (filters.sort === 'price_asc') result.sort((a, b) => a.price - b.price)
  else if (filters.sort === 'price_desc') result.sort((a, b) => b.price - a.price)
  return result
}

export default function Category() {
  const showToast = useToast()
  const { slug } = useParams()

  const [products, setProducts] = useState([])
  const [filtered, setFiltered] = useState([])
  const [lastDoc, setLastDoc] = useState(null)
  const [hasMore, setHasMore] = useState(false)
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [filters, setFilters] = useState({})
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [category, setCategory] = useState(null)
  const [categoryIds, setCategoryIds] = useState(undefined)

  useEffect(() => {
    setCategory(null)
    setCategoryIds(undefined)
    setProducts([])

    fetchAllCategories({ activeOnly: true })
      .then(cats => {
        const current = cats.find(c => c.slug === slug)
        setCategory(current || null)
        setCategoryIds(current ? getCategoryWithDescendantIds(cats, current.id) : [])
      })
      .catch(() => {
        setCategory(null)
        setCategoryIds([])
      })
  }, [slug])

  useEffect(() => {
    if (categoryIds === undefined) return
    setLoading(true)

    if (categoryIds.length === 0) {
      setProducts([])
      setLastDoc(null)
      setHasMore(false)
      setLoading(false)
      return
    }

    fetchProducts({ categoryIds, limit: 60 })
      .then(res => {
        setProducts(res.products)
        setLastDoc(res.lastDoc)
        setHasMore(res.hasMore)
      })
      .catch(() => showToast('Помилка завантаження товарів', 'error'))
      .finally(() => setLoading(false))
  }, [categoryIds, showToast])

  useEffect(() => { setFiltered(applyClientFilters(products, filters)) }, [products, filters])

  async function loadMore() {
    if (!lastDoc || !hasMore || loadingMore) return
    setLoadingMore(true)
    try {
      const res = await fetchProducts({ categoryIds, lastDoc, limit: 60 })
      const all = [...products, ...res.products]
      setProducts(all)
      setLastDoc(res.lastDoc)
      setHasMore(res.hasMore)
    } catch {
      showToast('Помилка завантаження товарів', 'error')
    } finally {
      setLoadingMore(false)
    }
  }

  return (
    <div className="max-w-[1210px] mx-auto py-4">
      <div className="px-4 flex items-center justify-between mb-4">
        <h1 className="text-[#86654f] text-2xl font-extrabold">{category?.name || slug}</h1>
        <button onClick={() => setDrawerOpen(true)} className="flex items-center gap-2 px-4 py-2 border border-[#86654f] text-[#86654f] rounded-full text-sm">
          <SlidersHorizontal size={16} />Фільтри
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-16"><Spinner size={32} /></div>
      ) : (
        <>
          <ProductGrid products={filtered} />
          {filtered.length === 0 && <p className="text-center text-[#a08070] py-12">Товарів не знайдено</p>}
          {hasMore && filtered.length > 0 && (
            <div className="flex justify-center mt-6 pb-4">
              <button onClick={loadMore} disabled={loadingMore} className="px-8 py-3 bg-[#86654f] text-white rounded-full hover:bg-[#6b4f3d] disabled:opacity-50">
                {loadingMore ? 'Завантаження...' : 'Ще товари'}
              </button>
            </div>
          )}
        </>
      )}

      <FilterDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} onFilter={setFilters} initialFilters={filters} />
    </div>
  )
}
