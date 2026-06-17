import { collection, addDoc, getDocs, query, where, orderBy, serverTimestamp } from 'firebase/firestore'
import { db } from './firebase'

const COL = 'orders'

export async function createOrder({ userId, userEmail, items, total, shippingAddress }) {
  const ref = await addDoc(collection(db, COL), {
    userId: userId || null,
    userEmail,
    items,
    total,
    status: 'pending',
    shippingAddress,
    createdAt: serverTimestamp(),
  })
  return ref
}

export async function fetchOrdersByUser(uid) {
  const q = query(collection(db, COL), where('userId', '==', uid), orderBy('createdAt', 'desc'))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() }))
}
