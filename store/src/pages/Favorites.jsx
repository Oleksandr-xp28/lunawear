import { useEffect, useState } from 'react'
import { Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getDoc, doc } from 'firebase/firestore'
import { db } from '../lib/firebase'
import { useFavorites } from '../context/FavoritesContext'
import ProductGrid from '../components/product/ProductGrid'
import { Spinner } from '../components/ui'
import { useToast } from '../hooks/useToast'

export default function Favorites() {
  const { ids } = useFavorites()
  const showToast = useToast()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (ids.length === 0) {
      setProducts([])
      return
    }

    setLoading(true)
    Promise.all(ids.map(id => getDoc(doc(db, 'products', id))))
      .then(snaps => setProducts(snaps.filter(snap => snap.exists()).map(snap => ({ id: snap.id, ...snap.data() }))))
      .catch(() => showToast('Помилка завантаження обраного', 'error'))
      .finally(() => setLoading(false))
  }, [ids, showToast])

  if (loading) {
    return (
      <div className="mx-auto flex max-w-[1210px] justify-center px-4 py-16">
        <Spinner size={32} />
      </div>
    )
  }

  if (ids.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center px-4 py-24 text-center">
        <Heart size={48} className="mb-4 text-[#f3daca]" />
        <p className="mb-2 text-lg font-semibold text-[#86654f]">Обране порожнє</p>
        <p className="mb-6 text-sm text-[#a08070]">Додайте товари до обраного, натиснувши на серце</p>
        <Link to="/" className="rounded-full bg-[#86654f] px-8 py-3 text-white transition-colors hover:bg-[#6b4f3d]">
          До каталогу
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[1210px] px-4 pb-12 pt-6 md:px-0">
      <div className="mb-5">
        <h1 className="text-[28px] font-extrabold leading-tight text-[#86654f] md:text-[32px]">
          Обране • {products.length}
        </h1>
      </div>
      <ProductGrid products={products} variant="favorites" />
    </div>
  )
}
