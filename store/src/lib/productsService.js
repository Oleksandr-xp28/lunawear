import {
  collection, getDocs,
  query, where, limit,
  startAfter,
  getCountFromServer
} from 'firebase/firestore'
import { db } from './firebase'

const COL = 'products'
const VARIANTS_COL = 'variants'
const PRODUCTS_READ_LIMIT = 200

function getSortableValue(product, field) {
  return product[field]?.toMillis?.() ?? product[field] ?? 0
}

function sortProducts(products, field, direction = 'desc') {
  const modifier = direction === 'asc' ? 1 : -1
  return [...products].sort((a, b) => {
    const av = getSortableValue(a, field)
    const bv = getSortableValue(b, field)
    if (av === bv) return String(a.id).localeCompare(String(b.id))
    return av > bv ? modifier : -modifier
  })
}

function normalizeProduct(product) {
  const variantImages = (product.variants || []).flatMap(v => v.images || [])
  const images = product.images?.length
    ? product.images
    : [product.mainImageUrl, product.image, ...variantImages].filter(Boolean)
  const variantSizes = (product.variants || []).flatMap(v => Object.keys(v.sizes || {}))
  const sizes = product.sizes?.length
    ? product.sizes
    : (product.availableSizes?.length ? product.availableSizes : [...new Set(variantSizes)])
  const price = product.price ?? product.salePrice ?? product.basePrice ?? 0

  return {
    ...product,
    price,
    images,
    sizes,
    mainImageUrl: product.mainImageUrl || images[0] || '',
  }
}

export async function fetchProducts({ categoryId, categoryIds, lastDoc, orderBy: orderByField = 'createdAt', limit: pageLimit = 20 } = {}) {
  const ids = categoryIds?.length ? [...new Set(categoryIds)] : (categoryId ? [categoryId] : [])
  const constraints = [where('isActive', '==', true), limit(PRODUCTS_READ_LIMIT)]
  if (lastDoc) constraints.push(startAfter(lastDoc))

  const snap = await getDocs(query(collection(db, COL), ...constraints))
  const idSet = new Set(ids)
  const products = snap.docs
    .map(d => normalizeProduct({ id: d.id, ...d.data() }))
    .filter(product => idSet.size === 0 || idSet.has(product.categoryId))

  return {
    products: sortProducts(products, orderByField).slice(0, pageLimit),
    lastDoc: snap.docs[snap.docs.length - 1] || null,
    hasMore: snap.docs.length === PRODUCTS_READ_LIMIT,
  }
}

export async function fetchProductById(slug) {
  const q = query(collection(db, COL), where('slug', '==', slug), where('isActive', '==', true), limit(1))
  const snap = await getDocs(q)
  if (snap.empty) return null
  const docSnap = snap.docs[0]
  const product = { id: docSnap.id, ...docSnap.data() }
  const varSnap = await getDocs(collection(db, COL, docSnap.id, VARIANTS_COL))
  product.variants = varSnap.docs.map(d => ({ id: d.id, ...d.data() }))
  return normalizeProduct(product)
}

export async function getProductsCount() {
  const snap = await getCountFromServer(collection(db, COL))
  return snap.data().count
}
