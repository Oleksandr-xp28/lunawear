import { useState, useCallback } from 'react'
import { fetchProducts } from '../lib/productsService'

export function useProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [lastDoc, setLastDoc] = useState(null)
  const [hasMore, setHasMore] = useState(false)

  const load = useCallback(async (options = {}) => {
    try {
      setLoading(true)
      setError(null)
      const result = await fetchProducts(options)
      setProducts(result.products)
      setLastDoc(result.lastDoc)
      setHasMore(result.hasMore)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [])

  const loadMore = useCallback(async (options = {}) => {
    if (!lastDoc || !hasMore) return
    try {
      setLoading(true)
      const result = await fetchProducts({ ...options, lastDoc })
      setProducts(prev => [...prev, ...result.products])
      setLastDoc(result.lastDoc)
      setHasMore(result.hasMore)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [lastDoc, hasMore])

  return { products, loading, error, hasMore, load, loadMore }
}
