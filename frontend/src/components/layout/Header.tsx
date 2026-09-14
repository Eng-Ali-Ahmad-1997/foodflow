import { motion } from 'motion/react'
import { Menu, ShoppingCart, Bell, Search, QrCode } from 'lucide-react'
import { useNotifications } from '@/contexts/NotificationContext'
import { useAuth } from '@/contexts/AuthContext'

interface HeaderProps {
  onMenuClick: () => void
  onCartClick: () => void
  cartItemCount: number
}

export function Header({ onMenuClick, onCartClick, cartItemCount }: HeaderProps) {
  const { unreadCount } = useNotifications()
  const { user } = useAuth()

  return (
    <header className="h-[var(--spacing-header)] bg-bg-secondary/80 backdrop-blur-xl border-b border-border flex items-center px-4 lg:px-6 sticky top-0 z-30">
      <div className="flex items-center gap-4 flex-1">
        {/* Mobile Menu Button */}
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-xl hover:bg-surface-200 transition-colors"
          aria-label="فتح القائمة"
        >
          <Menu className="w-5 h-5 text-text-primary" />
        </button>

        {/* Search */}
        <div className="hidden md:flex items-center gap-2 bg-surface-100 rounded-xl px-4 py-2.5 flex-1 max-w-md border border-border">
          <Search className="w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="بحث سريع..."
            className="bg-transparent border-none outline-none text-sm text-text-primary placeholder:text-text-muted flex-1"
          />
          <kbd className="hidden lg:inline-flex items-center gap-1 px-2 py-0.5 rounded bg-surface-200 text-xs text-text-muted font-mono">
            Ctrl K
          </kbd>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* QR Scanner */}
        <button className="p-2.5 rounded-xl hover:bg-surface-200 transition-colors relative" aria-label="مسح QR">
          <QrCode className="w-5 h-5 text-text-secondary" />
        </button>

        {/* Cart */}
        <button
          onClick={onCartClick}
          className="p-2.5 rounded-xl hover:bg-surface-200 transition-colors relative"
          aria-label="عربة التسوق"
        >
          <ShoppingCart className="w-5 h-5 text-text-secondary" />
          {cartItemCount > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-1 -right-1 bg-primary-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center"
            >
              {cartItemCount}
            </motion.span>
          )}
        </button>

        {/* Notifications */}
        <button className="p-2.5 rounded-xl hover:bg-surface-200 transition-colors relative" aria-label="الإشعارات">
          <Bell className="w-5 h-5 text-text-secondary" />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-error rounded-full animate-pulse" />
          )}
        </button>

        {/* User Avatar (Desktop) */}
        <div className="hidden md:flex items-center gap-3 mr-2">
          <img
            src={user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default'}
            alt={user?.name}
            className="w-9 h-9 rounded-full border-2 border-primary-500/30"
          />
        </div>
      </div>
    </header>
  )
}
