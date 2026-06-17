import { forwardRef } from 'react'

export function LeoraIcon({ size = 42, className }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={Math.round(size * 61 / 64)}
      viewBox="0 0 64 61"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M37.8852 5.85645C39.7753 4.58771 42.0959 3.65609 44.9037 3.38867L44.9506 3.38379H63.4985V21.4736L63.4818 21.5625C63.0267 24.0657 61.3519 26.2875 59.5815 28.002C58.396 29.1499 57.114 30.1183 56.0004 30.8477C62.1709 34.5776 63.6492 39.8044 63.4985 42.3838V58.8838H44.9154L44.8344 58.8701C41.8436 58.3717 39.3116 57.0518 37.2592 55.459L32.1742 60.1211L31.4682 60.7676L25.9135 55.2129C23.9226 56.6905 21.5041 57.8985 18.6742 58.3701L18.5932 58.3838H0.0101718V41.8838C-0.14054 39.3044 1.3379 34.0776 7.50822 30.3477C6.3947 29.6183 5.11259 28.6499 3.92716 27.502C2.15675 25.7875 0.481891 23.5657 0.0267734 21.0625L0.0101718 20.9736V2.88379H18.558L18.6049 2.88867C21.5729 3.17133 23.9955 4.19762 25.9418 5.57812L31.3227 0.646484L32.0287 0L37.8852 5.85645ZM31.6117 48.8477C30.7731 50.2732 29.5319 51.9632 27.9037 53.5293C27.7612 53.6664 27.615 53.8022 27.4662 53.9375L31.5287 58L35.7309 54.1465C35.6891 54.107 35.6461 54.069 35.6049 54.0293C33.7815 52.2754 32.4421 50.3672 31.6117 48.8477ZM45.0483 5.38379C37.3728 6.13896 33.8322 12.6818 32.9985 16.0088V21.9844L41.3832 30.3691L32.9985 38.7539V47.1641C33.6509 48.5565 34.9958 50.6682 36.9916 52.5879C39.0589 54.5763 41.776 56.3129 45.0912 56.8838H61.4985V42.3477L61.5014 42.3125C61.638 40.3996 60.4045 35.205 53.5512 31.7783L51.8197 30.9121L53.5277 30.001C54.7058 29.3726 56.5525 28.1509 58.1899 26.5654C59.8218 24.9851 61.132 23.1521 61.4985 21.2822V5.38379H45.0483ZM2.01017 4.88379V20.7822C2.37657 22.652 3.68693 24.4852 5.31877 26.0654C6.95602 27.6508 8.80278 28.8726 9.98088 29.501L11.6889 30.4121L9.95744 31.2783C3.10431 34.705 1.87066 39.8996 2.00724 41.8125L2.01017 41.8477V56.3838H18.4174C21.7326 55.8129 24.4497 54.0762 26.517 52.0879C28.5128 50.1682 29.8578 48.0565 30.5102 46.6641V39.2949L21.5844 30.3691L30.5102 21.4434V15.5088C29.6764 12.1818 26.1358 5.63896 18.4604 4.88379H2.01017ZM20.3774 34.2305L26.4838 40.1865L27.2426 40.9268L26.4594 41.6416L20.936 46.6807L20.3207 47.2412L19.6586 46.7393L15.7817 43.7998L10.3774 49.2227L9.66838 48.5176L8.95939 47.8115L14.6869 42.0645L14.644 35.9697C12.0336 36.0661 10.2071 37.1458 8.9467 38.4971C7.53881 40.0065 6.81894 41.876 6.58732 43.1357L6.6508 52.0391L17.7104 51.96C23.5846 51.1673 25.2008 47.0933 25.3256 45.3291L27.3207 45.4688C27.1395 48.0348 24.9208 53.0342 17.9154 53.9512L17.8539 53.959L4.66447 54.0527L4.58634 42.9639L4.60099 42.877C4.87084 41.2998 5.73793 39.0056 7.48478 37.1328C9.25579 35.2343 11.9124 33.7961 15.644 33.9746L20.0834 33.9434L20.3774 34.2305ZM47.9945 33.9092C51.7034 33.7304 54.3436 35.1704 56.102 37.0693C57.8357 38.942 58.6957 41.2359 58.9633 42.8115L58.9779 42.8994L58.8988 53.9863L45.7983 53.8936L45.7377 53.8857C38.776 52.968 36.5765 47.9651 36.3969 45.4043L38.392 45.2637C38.516 47.0332 40.1222 51.1036 45.9457 51.8945L56.9135 51.9727L56.976 43.0684C56.746 41.8073 56.0315 39.9369 54.6342 38.4277C53.3851 37.0788 51.5776 36.0023 48.9955 35.9043L48.9526 42.0029L54.6361 47.748L53.2143 49.1543L47.8559 43.7383L44.017 46.6709L43.35 47.1797L42.7328 46.6133L37.2514 41.5742L36.477 40.8613L37.227 40.125L43.2885 34.168L43.5834 33.8779L47.9945 33.9092ZM16.644 35.9678L16.686 41.9756L20.2055 44.6426L24.3285 40.8789L19.2758 35.9492L16.644 35.9678ZM39.3783 40.8135L43.4682 44.5732L46.9526 41.9121L46.9955 35.9014L44.3949 35.8838L39.3783 40.8135ZM24.4125 30.3691L30.5102 36.4668V24.2715L24.4125 30.3691ZM32.9985 35.9258L38.5551 30.3691L32.9985 24.8125V35.9258ZM58.9985 18.9717L58.9828 19.0576C58.7052 20.6308 57.833 22.9185 56.0912 24.7793C54.3248 26.6662 51.6812 28.0891 47.9828 27.8838H43.5844L36.5502 20.8496L37.3256 20.1436L42.8256 15.1436L43.4486 14.5781L44.1127 15.0947L47.9154 18.0518L53.2914 12.6768L54.7055 14.0908L48.9985 19.7979V25.8955C51.5696 25.8151 53.3774 24.7526 54.6313 23.4131C56.0344 21.9141 56.7601 20.049 56.9985 18.7891V9.88379H46.0688C40.2626 10.6332 38.6317 14.6901 38.4955 16.4609L36.5014 16.3066C36.6983 13.7495 38.9248 8.76031 45.8744 7.8916L45.936 7.88379H58.9985V18.9717ZM17.8324 7.8916C24.6404 8.76295 26.8049 13.7635 26.9955 16.3008L25.9985 16.375L25.0014 16.4502C24.8672 14.6646 23.2682 10.629 17.6313 9.88379H6.99845V18.7783C7.23103 20.0407 7.94066 21.9067 9.30998 23.4043C10.5273 24.7355 12.2742 25.7886 14.7543 25.875V19.7783L9.18595 14.0771L9.9008 13.3789L10.6166 12.6797L15.8393 18.0264L19.5219 15.0938L20.1957 14.5566L20.8266 15.1436L26.1918 20.1377L26.9418 20.8359L26.226 21.5693L20.3725 27.5625L20.0785 27.8633H15.7729C12.1474 28.0695 9.55866 26.6408 7.83341 24.7539C6.13294 22.8941 5.28329 20.6095 5.0131 19.042L4.99845 18.958V7.88379H17.7699L17.8324 7.8916ZM39.4467 20.918L44.4125 25.8838H46.9985V19.8721L43.5483 17.1895L39.4467 20.918ZM16.7543 19.8535V25.8633H19.2367L24.0805 20.9043L20.0951 17.1943L16.7543 19.8535ZM27.5092 6.85449C29.6651 8.85146 31.0671 11.2487 31.8588 13.2256C32.7181 11.263 34.1518 8.97314 36.2895 7.08887L31.9682 2.76758L27.5092 6.85449Z"
        fill="currentColor"
      />
    </svg>
  )
}
import { clsx } from 'clsx'
import { X, AlertTriangle } from 'lucide-react'

export function Button({ children, variant = 'primary', size = 'md', className, loading, ...props }) {
  const base = 'inline-flex items-center gap-2 font-medium transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed select-none'
  const variants = {
    primary: 'bg-[#86654f] text-white rounded-[100px] hover:bg-[#6b4f3d] active:scale-[.98]',
    secondary: 'border border-[#86654f] text-[#86654f] rounded-[100px] hover:bg-[#86654f] hover:text-white active:scale-[.98]',
    danger: 'text-red-500 border border-red-400 rounded-[100px] hover:bg-red-500 hover:text-white active:scale-[.98]',
    ghost: 'bg-transparent text-[#86654f] rounded-[100px] hover:bg-[#f3daca] active:scale-[.98]',
  }
  const sizes = { sm: 'px-3 py-1.5 text-xs', md: 'px-4 py-2 text-sm', lg: 'px-6 py-3 text-base' }
  return (
    <button className={clsx(base, variants[variant], sizes[size], className)} disabled={loading || props.disabled} {...props}>
      {loading && <span className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />}
      {children}
    </button>
  )
}

export const Input = forwardRef(function Input({ label, error, className, ...props }, ref) {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="text-xs font-medium text-[#a08070] uppercase tracking-widest">{label}</label>}
      <input
        ref={ref}
        className={clsx(
          'bg-white border border-[#ead4c9] text-[#3d2b1f] px-3 py-2 text-sm outline-none rounded-xl',
          'focus:border-[#86654f] transition-colors placeholder:text-[#a08070]',
          error && 'border-red-400', className
        )}
        {...props}
      />
      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  )
})

export const Textarea = forwardRef(function Textarea({ label, error, className, ...props }, ref) {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="text-xs font-medium text-[#a08070] uppercase tracking-widest">{label}</label>}
      <textarea
        ref={ref} rows={4}
        className={clsx(
          'bg-white border border-[#ead4c9] text-[#3d2b1f] px-3 py-2 text-sm outline-none resize-y rounded-xl',
          'focus:border-[#86654f] transition-colors placeholder:text-[#a08070]',
          error && 'border-red-400', className
        )}
        {...props}
      />
      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  )
})

export const Select = forwardRef(function Select({ label, error, children, className, ...props }, ref) {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="text-xs font-medium text-[#a08070] uppercase tracking-widest">{label}</label>}
      <select
        ref={ref}
        className={clsx(
          'bg-white border border-[#ead4c9] text-[#3d2b1f] px-3 py-2 text-sm outline-none rounded-xl',
          'focus:border-[#86654f] transition-colors',
          error && 'border-red-400', className
        )}
        {...props}
      >
        {children}
      </select>
      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  )
})

export function Badge({ children, color = 'default' }) {
  const colors = {
    default: 'bg-white text-[#a08070] border-[#9d8064]',
    green: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    red: 'bg-red-50 text-red-600 border-red-200',
    yellow: 'bg-yellow-50 text-yellow-700 border-yellow-200',
    accent: 'bg-[#f3daca] text-[#86654f] border-[#ead4c9]',
  }
  return (
    <span className={clsx('inline-flex items-center px-2 py-0.5 text-[10px] uppercase tracking-wider font-medium border rounded-full', colors[color])}>
      {children}
    </span>
  )
}

export function Modal({ open, onClose, title, children, size = 'md' }) {
  if (!open) return null
  const sizes = { sm: 'max-w-sm', md: 'max-w-xl', lg: 'max-w-3xl', xl: 'max-w-5xl' }
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 overflow-y-auto">
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className={clsx('relative w-full bg-white rounded-2xl border border-[#f3daca] shadow-2xl', sizes[size])}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#f3daca]">
          <h2 className="text-xl font-semibold text-[#3d2b1f]">{title}</h2>
          <button onClick={onClose} className="text-[#a08070] hover:text-[#3d2b1f] transition-colors p-1"><X size={18} /></button>
        </div>
        <div className="px-6 py-5">{children}</div>
      </div>
    </div>
  )
}

export function ConfirmDialog({ open, onConfirm, onCancel, title, message, loading }) {
  return (
    <Modal open={open} onClose={onCancel} title="" size="sm">
      <div className="flex flex-col items-center gap-4 text-center py-2">
        <div className="w-12 h-12 bg-red-50 border border-red-200 rounded-xl flex items-center justify-center">
          <AlertTriangle size={22} className="text-red-500" />
        </div>
        <div>
          <p className="font-medium text-[#3d2b1f] mb-1">{title}</p>
          <p className="text-sm text-[#a08070]">{message}</p>
        </div>
        <div className="flex gap-3 w-full">
          <Button variant="secondary" className="flex-1" onClick={onCancel}>Скасувати</Button>
          <Button variant="danger" className="flex-1" onClick={onConfirm} loading={loading}>Видалити</Button>
        </div>
      </div>
    </Modal>
  )
}

export function Spinner({ size = 20 }) {
  return (
    <div style={{ width: size, height: size }} className="border-2 border-[#f3daca] border-t-[#86654f] rounded-full animate-spin" />
  )
}

export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
      {Icon && (
        <div className="w-16 h-16 border border-[#ead4c9] rounded-2xl flex items-center justify-center text-[#a08070]">
          <Icon size={28} />
        </div>
      )}
      <div>
        <p className="font-medium text-[#3d2b1f] mb-1">{title}</p>
        {description && <p className="text-sm text-[#a08070]">{description}</p>}
      </div>
      {action}
    </div>
  )
}

export function Toast({ toasts }) {
  return (
    <div className="fixed bottom-24 left-0 right-0 flex flex-col items-center gap-2 z-[100] pointer-events-none px-4 md:bottom-6 md:left-auto md:right-6 md:items-end">
      {toasts.map(t => (
        <div
          key={t.id}
          className={clsx(
            'px-4 py-3 text-sm font-medium rounded-xl shadow-xl max-w-xs pointer-events-auto animate-slide-up',
            t.type === 'error' ? 'bg-red-500 text-white' : 'bg-[#86654f] text-white'
          )}
        >
          {t.message}
        </div>
      ))}
    </div>
  )
}

export function SizeBadge({ children, selected, onClick }) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        'px-4 py-2 text-sm border-2 rounded-lg transition-colors',
        selected ? 'bg-[#86654f] text-white border-[#86654f]' : 'bg-white text-[#86654f] border-[#f3daca] hover:border-[#86654f]'
      )}
    >
      {children}
    </button>
  )
}
