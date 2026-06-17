import { forwardRef } from 'react'
import { clsx } from 'clsx'
import { X, AlertTriangle } from 'lucide-react'

// ── Button ───────────────────────────────────────────────────
export function Button({ children, variant = 'primary', size = 'md', className, loading, ...props }) {
  const base = 'inline-flex items-center gap-2 font-medium transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed select-none'
  const variants = {
    primary: 'bg-[var(--accent)] text-[var(--bg)] hover:bg-[var(--accent-hover)] active:scale-[.98]',
    secondary: 'bg-[var(--surface)] text-[var(--text)] border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--accent)]',
    danger: 'bg-transparent text-[var(--danger)] border border-[var(--danger)] hover:bg-[var(--danger)] hover:text-white',
    ghost: 'bg-transparent text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--surface)]',
  }
  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  }
  return (
    <button
      className={clsx(base, variants[variant], sizes[size], className)}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading && (
        <span className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />
      )}
      {children}
    </button>
  )
}

// ── Input ────────────────────────────────────────────────────
export const Input = forwardRef(function Input({ label, error, className, ...props }, ref) {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-widest">{label}</label>}
      <input
        ref={ref}
        className={clsx(
          'bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] px-3 py-2 text-sm outline-none',
          'focus:border-[var(--accent)] transition-colors placeholder:text-[var(--text-muted)]',
          error && 'border-[var(--danger)]',
          className
        )}
        {...props}
      />
      {error && <span className="text-xs text-[var(--danger)]">{error}</span>}
    </div>
  )
})

// ── Textarea ─────────────────────────────────────────────────
export const Textarea = forwardRef(function Textarea({ label, error, className, ...props }, ref) {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-widest">{label}</label>}
      <textarea
        ref={ref}
        rows={4}
        className={clsx(
          'bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] px-3 py-2 text-sm outline-none resize-y',
          'focus:border-[var(--accent)] transition-colors placeholder:text-[var(--text-muted)]',
          error && 'border-[var(--danger)]',
          className
        )}
        {...props}
      />
      {error && <span className="text-xs text-[var(--danger)]">{error}</span>}
    </div>
  )
})

// ── Select ───────────────────────────────────────────────────
export const Select = forwardRef(function Select({ label, error, children, className, ...props }, ref) {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-widest">{label}</label>}
      <select
        ref={ref}
        className={clsx(
          'bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] px-3 py-2 text-sm outline-none',
          'focus:border-[var(--accent)] transition-colors',
          error && 'border-[var(--danger)]',
          className
        )}
        {...props}
      >
        {children}
      </select>
      {error && <span className="text-xs text-[var(--danger)]">{error}</span>}
    </div>
  )
})

// ── Badge ────────────────────────────────────────────────────
export function Badge({ children, color = 'default' }) {
  const colors = {
    default: 'bg-[var(--surface)] text-[var(--text-muted)] border-[var(--border)]',
    green: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    red: 'bg-red-500/10 text-red-400 border-red-500/20',
    yellow: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    accent: 'bg-[var(--accent)]/10 text-[var(--accent)] border-[var(--accent)]/20',
  }
  return (
    <span className={clsx('inline-flex items-center px-2 py-0.5 text-[10px] uppercase tracking-wider font-medium border', colors[color])}>
      {children}
    </span>
  )
}

// ── Modal ────────────────────────────────────────────────────
export function Modal({ open, onClose, title, children, size = 'md' }) {
  if (!open) return null
  const sizes = { sm: 'max-w-sm', md: 'max-w-xl', lg: 'max-w-3xl', xl: 'max-w-5xl' }
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 overflow-y-auto">
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className={clsx('relative w-full bg-[var(--bg)] border border-[var(--border)] shadow-2xl', sizes[size])}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border)]">
          <h2 className="font-display text-xl text-[var(--text)]">{title}</h2>
          <button onClick={onClose} className="text-[var(--text-muted)] hover:text-[var(--text)] transition-colors p-1">
            <X size={18} />
          </button>
        </div>
        <div className="px-6 py-5">{children}</div>
      </div>
    </div>
  )
}

// ── Confirm dialog ───────────────────────────────────────────
export function ConfirmDialog({ open, onConfirm, onCancel, title, message, loading }) {
  return (
    <Modal open={open} onClose={onCancel} title="" size="sm">
      <div className="flex flex-col items-center gap-4 text-center py-2">
        <div className="w-12 h-12 bg-[var(--danger)]/10 border border-[var(--danger)]/20 flex items-center justify-center">
          <AlertTriangle size={22} className="text-[var(--danger)]" />
        </div>
        <div>
          <p className="font-medium text-[var(--text)] mb-1">{title}</p>
          <p className="text-sm text-[var(--text-muted)]">{message}</p>
        </div>
        <div className="flex gap-3 w-full">
          <Button variant="secondary" className="flex-1" onClick={onCancel}>Скасувати</Button>
          <Button variant="danger" className="flex-1" onClick={onConfirm} loading={loading}>Видалити</Button>
        </div>
      </div>
    </Modal>
  )
}

// ── Spinner ──────────────────────────────────────────────────
export function Spinner({ size = 20 }) {
  return (
    <div
      style={{ width: size, height: size }}
      className="border-2 border-[var(--border)] border-t-[var(--accent)] rounded-full animate-spin"
    />
  )
}

// ── Empty state ──────────────────────────────────────────────
export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
      {Icon && (
        <div className="w-16 h-16 border border-[var(--border)] flex items-center justify-center text-[var(--text-muted)]">
          <Icon size={28} />
        </div>
      )}
      <div>
        <p className="font-medium text-[var(--text)] mb-1">{title}</p>
        {description && <p className="text-sm text-[var(--text-muted)]">{description}</p>}
      </div>
      {action}
    </div>
  )
}

// ── Toast ────────────────────────────────────────────────────
export function Toast({ toasts }) {
  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2 pointer-events-none">
      {toasts.map(t => (
        <div
          key={t.id}
          className={clsx(
            'px-4 py-3 text-sm font-medium border shadow-xl max-w-xs pointer-events-auto',
            'animate-slide-up',
            t.type === 'error'
              ? 'bg-[var(--danger)] text-white border-red-600'
              : 'bg-[var(--accent)] text-[var(--bg)] border-transparent'
          )}
        >
          {t.message}
        </div>
      ))}
    </div>
  )
}
