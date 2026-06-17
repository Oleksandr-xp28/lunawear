import { Pencil, Trash2, Package } from 'lucide-react'
import { Badge, EmptyState } from '../ui'

export default function ProductsTable({ products, onEdit, onDelete }) {
  if (!products.length) {
    return (
      <EmptyState
        icon={Package}
        title="Товарів не знайдено"
        description="Додайте перший товар, натиснувши кнопку вище"
      />
    )
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
      {products.map(p => (
        <div
          key={p.id}
          className="group relative border border-[var(--border)] bg-[var(--surface)] flex flex-col hover:border-[var(--accent)] transition-colors"
        >
          {/* Image */}
          <div className="relative aspect-square overflow-hidden bg-[var(--bg)]">
            {p.mainImageUrl ? (
              <img
                src={p.mainImageUrl}
                alt={p.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-[var(--text-muted)]">
                <Package size={28} />
              </div>
            )}

            {/* Status badge */}
            {!p.isActive && (
              <div className="absolute top-1.5 left-1.5">
                <Badge color="default">Прихований</Badge>
              </div>
            )}

            {/* Sale badge */}
            {p.salePrice && (
              <div className="absolute top-1.5 right-1.5">
                <Badge color="red">Sale</Badge>
              </div>
            )}

            {/* Action buttons */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
              <button
                onClick={() => onEdit(p)}
                className="p-2 bg-[var(--bg)] text-[var(--text)] hover:text-[var(--accent)] transition-colors"
                title="Редагувати"
              >
                <Pencil size={14} />
              </button>
              <button
                onClick={() => onDelete(p)}
                className="p-2 bg-[var(--bg)] text-[var(--text)] hover:text-[var(--danger)] transition-colors"
                title="Видалити"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>

          {/* Info */}
          <div className="p-2 flex flex-col gap-1">
            <p className="text-xs font-medium text-[var(--text)] leading-tight line-clamp-2">{p.name}</p>
            <div className="flex items-baseline gap-1.5 mt-auto pt-1">
              {p.salePrice ? (
                <>
                  <span className="text-xs font-semibold text-[var(--accent)]">{p.salePrice} ₴</span>
                  <span className="text-[10px] text-[var(--text-muted)] line-through">{p.basePrice} ₴</span>
                </>
              ) : (
                <span className="text-xs font-semibold text-[var(--text)]">{p.basePrice} ₴</span>
              )}
            </div>

            {/* Color dots */}
            {(p.availableColors || []).length > 0 && (
              <div className="flex gap-1 flex-wrap">
                {(p.availableColors || []).slice(0, 6).map((c, i) => (
                  <div
                    key={i}
                    title={c.name}
                    className="w-3 h-3 border border-[var(--border)]"
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
                {(p.availableColors || []).length > 6 && (
                  <span className="text-[10px] text-[var(--text-muted)]">+{p.availableColors.length - 6}</span>
                )}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
