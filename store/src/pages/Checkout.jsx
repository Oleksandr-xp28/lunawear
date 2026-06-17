import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { createOrder } from '../lib/ordersService'
import { useToast } from '../hooks/useToast'
import { Spinner } from '../components/ui'

export default function Checkout() {
  const { items, total, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const showToast = useToast()

  const [form, setForm] = useState({ name: '', phone: '', city: '', address: '', comment: '' })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (user?.displayName) setForm(prev => ({ ...prev, name: prev.name || user.displayName }))
  }, [user])
  const [success, setSuccess] = useState(false)

  function handleChange(e) { setForm(prev => ({ ...prev, [e.target.name]: e.target.value })) }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.name || !form.phone || !form.city || !form.address) {
      showToast("Заповніть всі обов'язкові поля", 'error'); return
    }
    if (items.length === 0) { showToast('Кошик порожній', 'error'); return }
    setLoading(true)
    try {
      await createOrder({
        userId: user?.uid || null,
        userEmail: user?.email || null,
        items: items.map(i => ({ productId: i.productId, name: i.name, size: i.size, color: i.color, quantity: i.quantity, price: i.price, image: i.image })),
        total,
        shippingAddress: { name: form.name, phone: form.phone, city: form.city, address: form.address, comment: form.comment },
      })
      clearCart()
      setSuccess(true)
    } catch {
      showToast('Помилка при оформленні замовлення', 'error')
    } finally { setLoading(false) }
  }

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center py-24 px-4 text-center">
        <CheckCircle size={56} className="text-[#86654f] mb-4" />
        <h2 className="text-[#86654f] font-extrabold text-2xl mb-2">Замовлення прийнято!</h2>
        <p className="text-[#a08070] text-sm mb-6">Ми зв'яжемося з вами найближчим часом.</p>
        <button onClick={() => navigate('/')} className="px-8 py-3 bg-[#86654f] text-white rounded-full hover:bg-[#6b4f3d] transition-colors">
          На головну
        </button>
      </div>
    )
  }

  const ic = "w-full border border-[#ead4c9] rounded-xl px-4 py-3 text-sm text-[#3d2b1f] bg-white outline-none focus:border-[#86654f] placeholder:text-[#a08070]"

  return (
    <div className="max-w-[640px] mx-auto px-4 py-4">
      <h1 className="text-[#86654f] text-2xl font-extrabold mb-5">Оформлення замовлення</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs text-[#a08070] font-medium uppercase tracking-wider mb-1.5">Ім'я та прізвище *</label>
          <input name="name" value={form.name} onChange={handleChange} placeholder="Ваше ім'я" className={ic} />
        </div>
        <div>
          <label className="block text-xs text-[#a08070] font-medium uppercase tracking-wider mb-1.5">Телефон *</label>
          <input name="phone" value={form.phone} onChange={handleChange} placeholder="+380..." type="tel" className={ic} />
        </div>
        <div>
          <label className="block text-xs text-[#a08070] font-medium uppercase tracking-wider mb-1.5">Місто *</label>
          <input name="city" value={form.city} onChange={handleChange} placeholder="Ваше місто" className={ic} />
        </div>
        <div>
          <label className="block text-xs text-[#a08070] font-medium uppercase tracking-wider mb-1.5">Адреса доставки *</label>
          <input name="address" value={form.address} onChange={handleChange} placeholder="Вулиця, будинок, квартира" className={ic} />
        </div>
        <div>
          <label className="block text-xs text-[#a08070] font-medium uppercase tracking-wider mb-1.5">Коментар</label>
          <textarea name="comment" value={form.comment} onChange={handleChange} placeholder="Додаткова інформація" rows={3} className={ic + ' resize-none'} />
        </div>
        <div className="bg-white rounded-[10px] p-4 border border-[#f3daca]">
          <p className="text-[#a08070] text-xs font-medium uppercase tracking-wider mb-3">Ваше замовлення</p>
          {items.map(item => (
            <div key={`${item.productId}-${item.variantId}-${item.size}`} className="flex justify-between text-sm text-[#3d2b1f] mb-1">
              <span className="truncate flex-1 mr-4">{item.name} × {item.quantity}{item.size ? ` (${item.size})` : ''}</span>
              <span className="shrink-0 font-medium">{(item.price * item.quantity).toLocaleString('uk-UA')} ₴</span>
            </div>
          ))}
          <div className="border-t border-[#f3daca] mt-3 pt-3 flex justify-between font-extrabold text-[#86654f]">
            <span>Разом</span><span>{total.toLocaleString('uk-UA')} ₴</span>
          </div>
        </div>
        <button type="submit" disabled={loading} className="w-full h-[56px] bg-[#86654f] text-white font-medium rounded-[100px] hover:bg-[#6b4f3d] disabled:opacity-50 flex items-center justify-center gap-2 transition-colors">
          {loading ? <Spinner size={20} /> : 'Підтвердити замовлення'}
        </button>
      </form>
    </div>
  )
}
