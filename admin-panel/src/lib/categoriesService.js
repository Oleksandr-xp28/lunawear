import {
  collection, doc, getDocs, getDoc,
  addDoc, updateDoc,
  serverTimestamp, writeBatch,
  query, where, documentId, getCountFromServer
} from 'firebase/firestore'
import { db } from './firebase'

const COL = 'categories'
const PRODUCTS_COL = 'products'
const MAX_LEVEL = 3
const IN_QUERY_LIMIT = 30

export function slugifyCategory(value = '') {
  const map = {
    а: 'a', б: 'b', в: 'v', г: 'h', ґ: 'g', д: 'd', е: 'e', є: 'ie',
    ж: 'zh', з: 'z', и: 'y', і: 'i', ї: 'i', й: 'i', к: 'k', л: 'l',
    м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u',
    ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'shch', ь: '',
    ю: 'iu', я: 'ia',
  }

  return String(value)
    .trim()
    .toLowerCase()
    .split('')
    .map(char => map[char] ?? char)
    .join('')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function sortCategories(a, b) {
  return (a.level ?? 0) - (b.level ?? 0)
    || (a.order ?? 0) - (b.order ?? 0)
    || String(a.name || '').localeCompare(String(b.name || ''), 'uk')
}

function chunk(values, size) {
  const chunks = []
  for (let i = 0; i < values.length; i += size) chunks.push(values.slice(i, i + size))
  return chunks
}

async function assertUniqueSlug(slug, currentId = null) {
  const snap = await getDocs(query(collection(db, COL), where('slug', '==', slug)))
  const duplicate = snap.docs.find(d => d.id !== currentId)
  if (duplicate) throw new Error('Категорія з таким slug вже існує')
}

function collectDescendantIds(all, rootId) {
  const ids = []
  const visit = (id) => {
    all.filter(c => c.parentId === id).forEach(child => {
      ids.push(child.id)
      visit(child.id)
    })
  }
  visit(rootId)
  return ids
}

function normalizeCategoryInput(data) {
  const name = String(data.name || '').trim()
  const slug = slugifyCategory(data.slug || data.name)
  const level = Number(data.level)
  const parentId = data.parentId || null

  if (!name) throw new Error('Назва обовʼязкова')
  if (!slug) throw new Error('Slug обовʼязковий')
  if (!Number.isInteger(level) || level < 1 || level > MAX_LEVEL) {
    throw new Error('Рівень категорії має бути від 1 до 3')
  }
  if (level === 1 && parentId) throw new Error('Категорія першого рівня не може мати батьківську категорію')
  if (level > 1 && !parentId) throw new Error('Оберіть батьківську категорію')

  return {
    name,
    slug,
    level,
    parentId,
    order: Number(data.order) || 0,
    isActive: data.isActive === true || data.isActive === 'true',
  }
}

function buildPath(data, parent) {
  if (data.level === 1) return { path: [], pathNames: [] }
  if (!parent) throw new Error('Батьківську категорію не знайдено')
  if (parent.level !== data.level - 1) {
    throw new Error('Батьківська категорія має бути на один рівень вище')
  }
  return {
    path: [...(parent.path || []), parent.id],
    pathNames: [...(parent.pathNames || []), parent.name],
  }
}

function buildCategoryPayload(data, all) {
  const parent = data.parentId ? all.find(c => c.id === data.parentId) : null
  return { ...data, ...buildPath(data, parent) }
}

function rebuildDescendantPayload(category, allById) {
  const parent = category.parentId ? allById.get(category.parentId) : null
  const path = parent ? [...(parent.path || []), parent.id] : []
  const pathNames = parent ? [...(parent.pathNames || []), parent.name] : []
  return { ...category, path, pathNames }
}

export async function fetchAllCategories() {
  const snap = await getDocs(collection(db, COL))
  return snap.docs
    .map(d => ({ id: d.id, ...d.data() }))
    .sort(sortCategories)
}

export async function fetchCategoryById(id) {
  const snap = await getDoc(doc(db, COL, id))
  return snap.exists() ? { id: snap.id, ...snap.data() } : null
}

export async function createCategory(data) {
  const all = await fetchAllCategories()
  const normalized = normalizeCategoryInput(data)
  await assertUniqueSlug(normalized.slug)
  const payload = buildCategoryPayload(normalized, all)

  const ref = await addDoc(collection(db, COL), {
    ...payload,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
  return ref.id
}

export async function updateCategory(id, data) {
  const all = await fetchAllCategories()
  const current = all.find(c => c.id === id)
  if (!current) throw new Error('Категорію не знайдено')

  const normalized = normalizeCategoryInput(data)
  await assertUniqueSlug(normalized.slug, id)

  const descendantIds = collectDescendantIds(all, id)
  if (normalized.parentId && descendantIds.includes(normalized.parentId)) {
    throw new Error('Не можна перемістити категорію всередину її підкатегорії')
  }
  if (descendantIds.length && normalized.level !== current.level) {
    throw new Error('Спочатку перемістіть або видаліть підкатегорії перед зміною рівня')
  }

  const payload = buildCategoryPayload(normalized, all)
  const batch = writeBatch(db)
  const updatedAt = serverTimestamp()
  batch.update(doc(db, COL, id), { ...payload, updatedAt })

  const allById = new Map(all.map(c => [c.id, { ...c }]))
  allById.set(id, { ...current, ...payload, id })

  descendantIds.forEach(descendantId => {
    const existing = allById.get(descendantId)
    const rebuilt = rebuildDescendantPayload(existing, allById)
    allById.set(descendantId, rebuilt)
    batch.update(doc(db, COL, descendantId), {
      path: rebuilt.path,
      pathNames: rebuilt.pathNames,
      updatedAt,
    })
  })

  await batch.commit()
}

export async function countProductsForCategories(categoryIds) {
  if (!categoryIds.length) return 0

  let count = 0
  for (const ids of chunk(categoryIds, IN_QUERY_LIMIT)) {
    const snap = await getCountFromServer(
      query(collection(db, PRODUCTS_COL), where('categoryId', 'in', ids))
    )
    count += snap.data().count
  }
  return count
}

export async function deleteCategory(id) {
  const all = await fetchAllCategories()
  const ids = [id, ...collectDescendantIds(all, id)]
  const productCount = await countProductsForCategories(ids)
  if (productCount > 0) {
    throw new Error(`Неможливо видалити: ${productCount} товар(ів) привʼязано до цієї категорії або її підкатегорій`)
  }

  const batch = writeBatch(db)
  ids.forEach(cid => batch.delete(doc(db, COL, cid)))
  await batch.commit()
}

export function buildCategoryTree(flat) {
  const map = {}
  flat.forEach(c => { map[c.id] = { ...c, children: [] } })
  const roots = []
  flat.forEach(c => {
    if (c.parentId && map[c.parentId]) {
      map[c.parentId].children.push(map[c.id])
    } else {
      roots.push(map[c.id])
    }
  })
  Object.values(map).forEach(node => node.children.sort(sortCategories))
  return roots.sort(sortCategories)
}

export function getCategoryPath(flat, categoryId) {
  const map = {}
  flat.forEach(c => { map[c.id] = c })
  const path = []
  let current = map[categoryId]
  while (current) {
    path.unshift(current)
    current = current.parentId ? map[current.parentId] : null
  }
  return path
}

export async function fetchCategoriesByIds(ids) {
  const result = []
  for (const group of chunk(ids, IN_QUERY_LIMIT)) {
    const snap = await getDocs(query(collection(db, COL), where(documentId(), 'in', group)))
    result.push(...snap.docs.map(d => ({ id: d.id, ...d.data() })))
  }
  return result.sort(sortCategories)
}
