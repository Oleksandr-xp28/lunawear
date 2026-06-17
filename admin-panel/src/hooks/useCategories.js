import { useState, useEffect, useCallback } from 'react'
import {
  fetchAllCategories, createCategory,
  updateCategory, deleteCategory, buildCategoryTree
} from '../lib/categoriesService'

export function useCategories() {
  const [categories, setCategories] = useState([])
  const [tree, setTree] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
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

  const create = useCallback(async (data) => {
    await createCategory(data)
    await load()
  }, [load])

  const update = useCallback(async (id, data) => {
    await updateCategory(id, data)
    await load()
  }, [load])

  const remove = useCallback(async (id) => {
    await deleteCategory(id)
    await load()
  }, [load])

  return { categories, tree, loading, error, create, update, remove, reload: load }
}
