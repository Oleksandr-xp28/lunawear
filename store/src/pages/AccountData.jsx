import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import { updateProfile } from 'firebase/auth'
import { auth } from '../lib/firebase'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../hooks/useToast'
import { Spinner } from '../components/ui'

export default function AccountData() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const showToast = useToast()
  const [name, setName] = useState(user?.displayName || '')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    if (!name.trim()) { showToast("Введіть ваше ім'я", 'error'); return }
    setLoading(true)
    try {
      await updateProfile(auth.currentUser, { displayName: name.trim() })
      showToast('Дані збережено')
    } catch { showToast('Помилка збереження', 'error') }
    finally { setLoading(false) }
  }

  return (
    <div className="max-w-[640px] mx-auto px-4 py-4">
      <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-[#a08070] hover:text-[#86654f] mb-5 text-sm">
        <ChevronLeft size={16} />Назад
      </button>
      <h1 className="text-[#86654f] text-2xl font-extrabold mb-5">Мої дані</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs text-[#a08070] font-medium uppercase tracking-wider mb-1.5">Ім'я</label>
          <input value={name} onChange={e => setName(e.target.value)} placeholder="Ваше ім'я"
            className="w-full border border-[#ead4c9] rounded-xl px-4 py-3 text-sm text-[#3d2b1f] bg-white outline-none focus:border-[#86654f] placeholder:text-[#a08070]" />
        </div>
        <div>
          <label className="block text-xs text-[#a08070] font-medium uppercase tracking-wider mb-1.5">Email</label>
          <input value={user?.email || ''} disabled
            className="w-full border border-[#ead4c9] rounded-xl px-4 py-3 text-sm text-[#a08070] bg-[#fdf8f5] cursor-not-allowed" />
          <p className="text-xs text-[#a08070] mt-1">Email не можна змінити</p>
        </div>
        <button type="submit" disabled={loading} className="w-full h-[56px] bg-[#86654f] text-white font-medium rounded-[100px] hover:bg-[#6b4f3d] disabled:opacity-50 flex items-center justify-center gap-2 transition-colors">
          {loading ? <Spinner size={20} /> : 'Зберегти'}
        </button>
      </form>
    </div>
  )
}
