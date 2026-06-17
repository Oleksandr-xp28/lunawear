import { useState, useCallback, useRef } from 'react'
import {
  fetchProducts,
  createProduct, updateProduct, deleteProduct
} from '../lib/productsService'

export function useProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [lastDoc, setLastDoc] = useState(null)
  const [hasMore, setHasMore] = useState(false)
  const queryRef = useRef({})

  const load = useCallback(async (options = {}) => {
    try {
      setLoading(true)
      setError(null)
      queryRef.current = { ...options }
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

  const reload = useCallback(() => load(queryRef.current), [load])

  const loadMore = useCallback(async (options = {}) => {
    if (!lastDoc || !hasMore) return
    try {
      setLoading(true)
      const result = await fetchProducts({ ...queryRef.current, ...options, lastDoc })
      setProducts(prev => [...prev, ...result.products])
      setLastDoc(result.lastDoc)
      setHasMore(result.hasMore)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [lastDoc, hasMore])

  const create = useCallback(async (data, variants, id) => {
    const createdId = await createProduct(data, variants, id)
    await reload()
    return createdId
  }, [reload])

  const update = useCallback(async (id, data, variants) => {
    await updateProduct(id, data, variants)
    await reload()
    return id
  }, [reload])

  const remove = useCallback(async (id) => {
    await deleteProduct(id)
    await reload()
  }, [reload])

  return {
    products, loading, error, hasMore,
    load, loadMore, create, update, remove
  }
}
