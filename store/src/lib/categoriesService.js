import { collection, getDocs, query, where } from 'firebase/firestore'
import { db } from './firebase'

const COL = 'categories'

function sortCategories(a, b) {
  return (a.level ?? 0) - (b.level ?? 0)
    || (a.order ?? 0) - (b.order ?? 0)
    || String(a.name || '').localeCompare(String(b.name || ''), 'uk')
}

export async function fetchAllCategories({ activeOnly = false } = {}) {
  const ref = collection(db, COL)
  const snap = await getDocs(activeOnly ? query(ref, where('isActive', '==', true)) : ref)
  return snap.docs
    .map(d => ({ id: d.id, ...d.data() }))
    .sort(sortCategories)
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

export function getCategoryWithDescendantIds(flat, categoryId) {
  const ids = [categoryId]
  const visit = (id) => {
    flat.filter(c => c.parentId === id).forEach(child => {
      ids.push(child.id)
      visit(child.id)
    })
  }
  visit(categoryId)
  return ids
}
