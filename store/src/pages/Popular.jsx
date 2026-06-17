import { useEffect } from 'react'
import { useProducts } from '../hooks/useProducts'
import ProductGrid from '../components/product/ProductGrid'
import { Spinner } from '../components/ui'

export default function Popular() {
  const { products, loading, hasMore, load, loadMore } = useProducts()

  useEffect(() => { load({ orderBy: 'createdAt' }) }, [load])

  return (
    <div className="max-w-[1210px] mx-auto py-4">
      <div className="px-4 mb-4">
        <h1 className="text-[#86654f] text-2xl font-extrabold">Популярні товари</h1>
      </div>
      {loading && products.length === 0 ? (
        <div className="flex justify-center py-16"><Spinner size={32} /></div>
      ) : (
        <>
          <ProductGrid products={products} />
          {products.length === 0 && <p className="text-center text-[#a08070] py-12">Немає товарів</p>}
          {hasMore && (
            <div className="flex justify-center mt-6 pb-4">
              <button onClick={() => loadMore({ orderBy: 'createdAt' })} disabled={loading} className="px-8 py-3 bg-[#86654f] text-white rounded-full hover:bg-[#6b4f3d] disabled:opacity-50">
                {loading ? 'Завантаження...' : 'Ще товари'}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
