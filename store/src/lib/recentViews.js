const STORAGE_KEY = 'leora_recent_product_ids'
const MAX_RECENT_PRODUCTS = 8

function readIds() {
  if (typeof window === 'undefined') return []
  try {
    const value = window.localStorage.getItem(STORAGE_KEY)
    const parsed = JSON.parse(value || '[]')
    return Array.isArray(parsed) ? parsed.filter(Boolean) : []
  } catch {
    return []
  }
}

function writeIds(ids) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids.slice(0, MAX_RECENT_PRODUCTS)))
}

export function addRecentlyViewedProduct(productId) {
  if (!productId) return
  const ids = readIds()
  writeIds([productId, ...ids.filter(id => id !== productId)])
}

export function getRecentlyViewedProductIds() {
  return readIds()
}
