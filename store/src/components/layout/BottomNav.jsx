import { Link, useLocation } from 'react-router-dom'
import { Heart, Home, ShoppingBag } from 'lucide-react'
import { clsx } from 'clsx'
import { useCart } from '../../context/CartContext'
import { LeoraIcon } from '../ui/index'

const tabs = [
  { to: '/', icon: Home, label: 'Головна' },
  { to: '/cart', icon: ShoppingBag, label: 'Кошик' },
  { to: '/obrane', icon: Heart, label: 'Обране' },
  { to: '/account', icon: LeoraIcon, label: 'Акаунт' },
]

export default function BottomNav() {
  const { pathname } = useLocation()
  const { count } = useCart()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 h-[90px] border-t border-[#f3daca] bg-white md:hidden">
      <div className="flex h-full">
        {tabs.map(({ to, icon: Icon, label }) => {
          const isActive = to === '/' ? pathname === '/' : pathname.startsWith(to)
          return (
            <Link
              key={to}
              to={to}
              aria-label={label}
              className={clsx(
                'flex flex-1 items-center justify-center transition-colors',
                isActive ? 'text-[#86654f]' : 'text-[#a08070]'
              )}
            >
              <div className="relative">
                <Icon size={26} />
                {to === '/cart' && count > 0 && (
                  <span className="absolute -right-1.5 -top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#86654f] text-[9px] font-bold text-white">
                    {count > 9 ? '9+' : count}
                  </span>
                )}
              </div>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
