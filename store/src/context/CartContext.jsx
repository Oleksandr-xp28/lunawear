import { createContext, useContext, useState, useEffect } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('leora_cart')) || [] } catch { return [] }
  })

  useEffect(() => {
    localStorage.setItem('leora_cart', JSON.stringify(items))
  }, [items])

  function addItem(item) {
    setItems(prev => {
      const existing = prev.find(i =>
        i.productId === item.productId && i.variantId === item.variantId && i.size === item.size
      )
      if (existing) {
        return prev.map(i =>
          i.productId === item.productId && i.variantId === item.variantId && i.size === item.size
            ? { ...i, quantity: i.quantity + (item.quantity || 1) }
            : i
        )
      }
      return [...prev, { ...item, quantity: item.quantity || 1 }]
    })
  }

  function removeItem(productId, variantId, size) {
    setItems(prev => prev.filter(i => !(i.productId === productId && i.variantId === variantId && i.size === size)))
  }

  function updateQty(productId, variantId, size, qty) {
    if (qty <= 0) { removeItem(productId, variantId, size); return }
    setItems(prev =>
      prev.map(i => i.productId === productId && i.variantId === variantId && i.size === size ? { ...i, quantity: qty } : i)
    )
  }

  function clearCart() { setItems([]) }

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0)
  const count = items.reduce((sum, i) => sum + i.quantity, 0)

  return (
    <CartContext.Provider value={{ items, total, count, addItem, removeItem, updateQty, clearCart }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
