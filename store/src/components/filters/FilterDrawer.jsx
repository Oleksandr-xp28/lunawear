import { useState } from 'react'
import { X } from 'lucide-react'
import { clsx } from 'clsx'

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
const SORT_OPTIONS = [
  { value: 'createdAt', label: 'Новинки' },
  { value: 'price_asc', label: 'Ціна: від низької' },
  { value: 'price_desc', label: 'Ціна: від високої' },
]

export default function FilterDrawer({ open, onClose, onFilter, initialFilters = {} }) {
  const [sort, setSort] = useState(initialFilters.sort || 'createdAt')
  const [minPrice, setMinPrice] = useState(initialFilters.minPrice || '')
  const [maxPrice, setMaxPrice] = useState(initialFilters.maxPrice || '')
  const [sizes, setSizes] = useState(initialFilters.sizes || [])

  function toggleSize(s) {
    setSizes(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s])
  }

  function apply() {
    onFilter({ sort, minPrice: minPrice ? Number(minPrice) : null, maxPrice: maxPrice ? Number(maxPrice) : null, sizes })
    onClose()
  }

  function reset() {
    setSort('createdAt'); setMinPrice(''); setMaxPrice(''); setSizes([])
    onFilter({}); onClose()
  }

  if (!open) return null

  return (
    <>
      <div className="fixed inset-0 bg-black/30 z-40" onClick={onClose} />
      <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-2xl z-50 p-6 pb-8 shadow-2xl">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-[#3d2b1f] font-semibold text-lg">Фільтри</h3>
          <button onClick={onClose} className="text-[#a08070] hover:text-[#86654f]"><X size={22} /></button>
        </div>

        <div className="mb-5">
          <p className="text-xs font-medium text-[#a08070] uppercase tracking-wider mb-2">Сортування</p>
          <div className="flex flex-wrap gap-2">
            {SORT_OPTIONS.map(opt => (
              <button key={opt.value} onClick={() => setSort(opt.value)}
                className={clsx('px-3 py-1.5 text-sm rounded-full border transition-colors',
                  sort === opt.value ? 'bg-[#86654f] text-white border-[#86654f]' : 'text-[#86654f] border-[#f3daca] hover:border-[#86654f]'
                )}>
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-5">
          <p className="text-xs font-medium text-[#a08070] uppercase tracking-wider mb-2">Ціна (₴)</p>
          <div className="flex gap-3">
            <input type="number" placeholder="Від" value={minPrice} onChange={e => setMinPrice(e.target.value)}
              className="flex-1 border border-[#ead4c9] rounded-lg px-3 py-2 text-sm outline-none focus:border-[#86654f]" />
            <input type="number" placeholder="До" value={maxPrice} onChange={e => setMaxPrice(e.target.value)}
              className="flex-1 border border-[#ead4c9] rounded-lg px-3 py-2 text-sm outline-none focus:border-[#86654f]" />
          </div>
        </div>

        <div className="mb-6">
          <p className="text-xs font-medium text-[#a08070] uppercase tracking-wider mb-2">Розмір</p>
          <div className="flex flex-wrap gap-2">
            {SIZES.map(s => (
              <button key={s} onClick={() => toggleSize(s)}
                className={clsx('w-10 h-10 text-sm rounded-lg border-2 transition-colors',
                  sizes.includes(s) ? 'bg-[#86654f] text-white border-[#86654f]' : 'text-[#86654f] border-[#f3daca] hover:border-[#86654f]'
                )}>
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-3">
          <button onClick={reset} className="flex-1 py-3 rounded-full border border-[#86654f] text-[#86654f] font-medium">
            Скинути
          </button>
          <button onClick={apply} className="flex-1 py-3 rounded-full bg-[#86654f] text-white font-medium">
            Застосувати
          </button>
        </div>
      </div>
    </>
  )
}
