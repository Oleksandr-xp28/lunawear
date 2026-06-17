import { createContext, useContext, useState, useEffect } from 'react'

const FavoritesContext = createContext(null)

export function FavoritesProvider({ children }) {
  const [ids, setIds] = useState(() => {
    try { return JSON.parse(localStorage.getItem('leora_favorites')) || [] } catch { return [] }
  })

  useEffect(() => {
    localStorage.setItem('leora_favorites', JSON.stringify(ids))
  }, [ids])

  function toggle(id) {
    setIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id])
  }

  function isFavorite(id) { return ids.includes(id) }

  return (
    <FavoritesContext.Provider value={{ ids, toggle, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  )
}

export const useFavorites = () => useContext(FavoritesContext)
