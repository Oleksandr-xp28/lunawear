import { NavLink } from 'react-router-dom'
import { LayoutGrid, Tag, Package, BarChart2, LogOut, Layers } from 'lucide-react'
import { signOut } from 'firebase/auth'
import { auth } from '../../lib/firebase'

const navItems = [
  { to: '/', icon: BarChart2, label: 'Dashboard' },
  { to: '/categories', icon: Tag, label: 'Категорії' },
  { to: '/products', icon: Package, label: 'Товари' },
]

export default function Sidebar() {
  return (
    <aside className="w-[220px] shrink-0 bg-[var(--bg)] border-r border-[var(--border)] flex flex-col min-h-screen sticky top-0">
      {/* Logo */}
      <div className="px-6 py-7 border-b border-[var(--border)]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-[var(--accent)] flex items-center justify-center">
            <Layers size={16} className="text-[var(--bg)]" strokeWidth={2.5} />
          </div>
          <div>
            <span className="font-display text-xl text-[var(--text)] leading-none block">ARCH</span>
            <span className="text-[10px] text-[var(--text-muted)] uppercase tracking-widest">Admin</span>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-0.5">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 text-sm transition-all duration-150 ${
                isActive
                  ? 'bg-[var(--accent)] text-[var(--bg)] font-medium'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--surface)]'
              }`
            }
          >
            <Icon size={16} strokeWidth={isActive => isActive ? 2.5 : 1.5} />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Sign out */}
      <div className="px-3 pb-5">
        <button
          onClick={() => signOut(auth)}
          className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-[var(--text-muted)] hover:text-[var(--danger)] hover:bg-[var(--surface)] transition-all"
        >
          <LogOut size={16} />
          Вийти
        </button>
      </div>
    </aside>
  )
}
