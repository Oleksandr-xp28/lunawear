import { useState, useEffect, useCallback } from 'react'
import { fetchAllCategories, buildCategoryTree } from '../lib/categoriesService'

export function useCategories() {
  const [categories, setCategories] = useState([])
  const [tree, setTree] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    try {
      setLoading(true)
      const data = await fetchAllCategories()
      setCategories(data)
      setTree(buildCategoryTree(data))
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { load() }, [load])

  return { categories, tree, loading, error }
}
