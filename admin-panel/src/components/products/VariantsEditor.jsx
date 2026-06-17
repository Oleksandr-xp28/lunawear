import { useState } from 'react'
import { Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react'
import { Button, Input, Badge } from '../ui'
import ImageDropzone from './ImageDropzone'
import { clsx } from 'clsx'

const PRESET_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
const PRESET_COLORS = [
  { code: 'black', name: 'Чорний', hex: '#111111' },
  { code: 'white', name: 'Білий', hex: '#F5F5F5' },
  { code: 'grey', name: 'Сірий', hex: '#9E9E9E' },
  { code: 'navy', name: 'Темно-синій', hex: '#1A237E' },
  { code: 'red', name: 'Червоний', hex: '#D32F2F' },
  { code: 'beige', name: 'Бежевий', hex: '#D7C4A3' },
]

function VariantBlock({ variant, index, onChange, onRemove }) {
  const [open, setOpen] = useState(true)

  function setSizes(size, stock) {
    const sizes = { ...variant.sizes, [size]: Number(stock) }
    onChange({ ...variant, sizes })
  }

  function addCustomSize(size) {
    if (size && !variant.sizes[size]) {
      onChange({ ...variant, sizes: { ...variant.sizes, [size]: 0 } })
    }
  }

  const totalStock = Object.values(variant.sizes || {}).reduce((a, b) => a + (Number(b) || 0), 0)

  return (
    <div className="border border-[var(--border)]">
      {/* Header */}
      <div
        className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-[var(--surface)] transition-colors"
        onClick={() => setOpen(o => !o)}
      >
        <div
          className="w-5 h-5 border border-[var(--border)] shrink-0"
          style={{ backgroundColor: variant.color?.hex || '#888' }}
        />
        <span className="text-sm font-medium text-[var(--text)] flex-1">
          {variant.color?.name || 'Новий колір'} · {totalStock} од.
        </span>
        <Badge color={totalStock > 0 ? 'green' : 'red'}>
          {totalStock > 0 ? 'В наявності' : 'Немає'}
        </Badge>
        <button
          type="button"
          onClick={e => { e.stopPropagation(); onRemove() }}
          className="text-[var(--text-muted)] hover:text-[var(--danger)] transition-colors p-1"
        >
          <Trash2 size={14} />
        </button>
        {open ? <ChevronUp size={16} className="text-[var(--text-muted)]" /> : <ChevronDown size={16} className="text-[var(--text-muted)]" />}
      </div>

      {open && (
        <div className="px-4 pb-4 border-t border-[var(--border)] flex flex-col gap-4 pt-4">
          {/* Color selector */}
          <div>
            <p className="text-xs text-[var(--text-muted)] uppercase tracking-widest mb-2">Колір</p>
            <div className="flex flex-wrap gap-2">
              {PRESET_COLORS.map(c => (
                <button
                  key={c.code}
                  type="button"
                  title={c.name}
                  onClick={() => onChange({ ...variant, color: c })}
                  className={clsx(
                    'w-7 h-7 border-2 transition-all',
                    variant.color?.code === c.code ? 'border-[var(--accent)] scale-110' : 'border-transparent hover:border-[var(--border)]'
                  )}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
              {/* Custom hex */}
              <div className="flex items-center gap-1.5">
                <input
                  type="color"
                  value={variant.color?.hex || '#888888'}
                  onChange={e => onChange({ ...variant, color: { code: 'custom', name: 'Custom', hex: e.target.value } })}
                  className="w-7 h-7 cursor-pointer border border-[var(--border)]"
                />
                <Input
                  placeholder="Назва"
                  value={variant.color?.name || ''}
                  onChange={e => onChange({ ...variant, color: { ...variant.color, name: e.target.value, code: e.target.value.toLowerCase().replace(/\s+/g, '-') } })}
                  className="w-28 py-1 text-xs"
                />
              </div>
            </div>
          </div>

          {/* SKU */}
          <Input
            label="SKU"
            placeholder="PROD-001-BLK"
            value={variant.sku || ''}
            onChange={e => onChange({ ...variant, sku: e.target.value })}
          />

          {/* Sizes & stock */}
          <div>
            <p className="text-xs text-[var(--text-muted)] uppercase tracking-widest mb-2">Розміри та кількість</p>
            <div className="grid grid-cols-3 gap-2 mb-2">
              {PRESET_SIZES.map(size => (
                <label key={size} className="flex flex-col gap-1">
                  <span className="text-xs text-[var(--text-muted)]">{size}</span>
                  <input
                    type="number"
                    min="0"
                    value={variant.sizes?.[size] ?? ''}
                    placeholder="0"
                    onChange={e => setSizes(size, e.target.value)}
                    className="bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] px-2 py-1.5 text-sm outline-none focus:border-[var(--accent)] transition-colors"
                  />
                </label>
              ))}
            </div>

            {/* Custom sizes already added */}
            {Object.keys(variant.sizes || {})
              .filter(s => !PRESET_SIZES.includes(s))
              .map(size => (
                <div key={size} className="flex items-center gap-2 mb-1">
                  <span className="text-xs text-[var(--text)] w-12">{size}</span>
                  <input
                    type="number"
                    min="0"
                    value={variant.sizes[size]}
                    onChange={e => setSizes(size, e.target.value)}
                    className="bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] px-2 py-1.5 text-sm outline-none focus:border-[var(--accent)] transition-colors w-24"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const s = { ...variant.sizes }
                      delete s[size]
                      onChange({ ...variant, sizes: s })
                    }}
                    className="text-[var(--text-muted)] hover:text-[var(--danger)]"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}

            {/* Add custom size */}
            <div className="flex gap-2 mt-2">
              <Input
                placeholder="Свій розмір (напр. 42)"
                className="text-xs py-1"
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    addCustomSize(e.target.value.trim())
                    e.target.value = ''
                  }
                }}
              />
            </div>
          </div>

          {/* Images */}
          <div>
            <p className="text-xs text-[var(--text-muted)] uppercase tracking-widest mb-2">Фото цього кольору</p>
            <ImageDropzone
              value={variant.images || []}
              onChange={images => onChange({ ...variant, images })}
              maxFiles={8}
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default function VariantsEditor({ value = [], onChange }) {
  function addVariant() {
    onChange([...value, { color: PRESET_COLORS[0], sku: '', sizes: {}, images: [] }])
  }

  function updateVariant(idx, updated) {
    const arr = [...value]
    arr[idx] = updated
    onChange(arr)
  }

  function removeVariant(idx) {
    onChange(value.filter((_, i) => i !== idx))
  }

  return (
    <div className="flex flex-col gap-3">
      {value.map((v, idx) => (
        <VariantBlock
          key={idx}
          variant={v}
          index={idx}
          onChange={u => updateVariant(idx, u)}
          onRemove={() => removeVariant(idx)}
        />
      ))}
      <Button type="button" variant="secondary" size="sm" onClick={addVariant}>
        <Plus size={14} />
        Додати варіант кольору
      </Button>
    </div>
  )
}
