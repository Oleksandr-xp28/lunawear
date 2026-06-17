import {
  collection, doc, getDocs, getDoc,
  setDoc, updateDoc,
  query, where, orderBy, limit,
  startAfter, serverTimestamp, writeBatch,
  getCountFromServer
} from 'firebase/firestore'
import { db } from './firebase'
import { uploadProductImages } from './cloudinary'

const COL = 'products'
const VARIANTS_COL = 'variants'
const PAGE_SIZE = 20
const FALLBACK_PAGE_MULTIPLIER = 4

export { uploadProductImages }

function isMissingIndexError(error) {
  const message = String(error?.message || '')
  return error?.code === 'failed-precondition'
    || /requires an index|index.*required|missing index/i.test(message)
}

function normalizeSearch(value) {
  return (value || '').trim().toLowerCase()
}

function matchesSearch(product, term) {
  if (!term) return true
  return [product.name, product.slug, product.sku]
    .filter(Boolean)
    .some(value => String(value).toLowerCase().includes(term))
}

function getSortableValue(product, field) {
  return product[field]?.toMillis?.() ?? product[field] ?? 0
}

function sortProducts(products, field = 'createdAt', direction = 'desc') {
  const modifier = direction === 'asc' ? 1 : -1
  return [...products].sort((a, b) => {
    const av = getSortableValue(a, field)
    const bv = getSortableValue(b, field)
    if (av === bv) return String(a.id).localeCompare(String(b.id))
    return av > bv ? modifier : -modifier
  })
}

function productDocRef(id) {
  return id ? doc(db, COL, id) : doc(collection(db, COL))
}

export function reserveProductId() {
  return productDocRef().id
}

async function fetchProductsFallback({ categoryId, lastDoc, term, pageSize }) {
  const constraints = [limit(pageSize * FALLBACK_PAGE_MULTIPLIER)]
  if (lastDoc) constraints.push(startAfter(lastDoc))

  const snap = await getDocs(query(collection(db, COL), ...constraints))
  const products = snap.docs
    .map(d => ({ id: d.id, ...d.data() }))
    .filter(product => !categoryId || product.categoryId === categoryId)
    .filter(product => matchesSearch(product, term))

  return {
    products: sortProducts(products).slice(0, pageSize),
    lastDoc: snap.docs[snap.docs.length - 1] || null,
    hasMore: snap.docs.length === pageSize * FALLBACK_PAGE_MULTIPLIER,
  }
}

export async function fetchProducts({ categoryId, lastDoc, search, pageSize = PAGE_SIZE } = {}) {
  const term = normalizeSearch(search)
  const products = []
  let cursor = lastDoc || null
  let hasMore = false

  try {
    while (products.length < pageSize) {
      const constraints = []
      if (categoryId) constraints.push(where('categoryId', '==', categoryId))
      constraints.push(orderBy('createdAt', 'desc'))
      if (cursor) constraints.push(startAfter(cursor))
      constraints.push(limit(pageSize))

      const snap = await getDocs(query(collection(db, COL), ...constraints))
      hasMore = snap.docs.length === pageSize
      if (snap.empty) break

      cursor = snap.docs[snap.docs.length - 1]
      products.push(
        ...snap.docs
          .map(d => ({ id: d.id, ...d.data() }))
          .filter(product => matchesSearch(product, term))
      )

      if (!term || !hasMore) break
    }
  } catch (error) {
    if (!isMissingIndexError(error)) throw error
    return fetchProductsFallback({ categoryId, lastDoc, term, pageSize })
  }

  return {
    products,
    lastDoc: cursor,
    hasMore,
  }
}

export async function fetchProductById(id) {
  const snap = await getDoc(doc(db, COL, id))
  if (!snap.exists()) return null
  const product = { id: snap.id, ...snap.data() }

  const varSnap = await getDocs(collection(db, COL, id, VARIANTS_COL))
  product.variants = varSnap.docs.map(d => ({ id: d.id, ...d.data() }))
  return product
}

export async function getProductsCount() {
  const snap = await getCountFromServer(collection(db, COL))
  return snap.data().count
}

export async function createProduct(data, variants, id) {
  const { variants: _, ...productData } = data
  const docRef = productDocRef(id)
  await setDoc(docRef, {
    ...productData,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })

  if (variants && variants.length > 0) {
    const batch = writeBatch(db)
    variants.forEach(v => {
      const vRef = doc(collection(db, COL, docRef.id, VARIANTS_COL))
      batch.set(vRef, v)
    })
    await batch.commit()
  }

  return docRef.id
}

export async function updateProduct(id, data, variants) {
  const { variants: _, ...productData } = data
  await updateDoc(doc(db, COL, id), {
    ...productData,
    updatedAt: serverTimestamp(),
  })

  if (variants) {
    const oldSnap = await getDocs(collection(db, COL, id, VARIANTS_COL))
    const batch = writeBatch(db)
    oldSnap.docs.forEach(d => batch.delete(d.ref))
    variants.forEach(v => {
      const vRef = doc(collection(db, COL, id, VARIANTS_COL))
      batch.set(vRef, v)
    })
    await batch.commit()
  }
}

export async function deleteProduct(id) {
  const varSnap = await getDocs(collection(db, COL, id, VARIANTS_COL))
  const batch = writeBatch(db)
  varSnap.docs.forEach(d => batch.delete(d.ref))
  batch.delete(doc(db, COL, id))
  await batch.commit()
}
