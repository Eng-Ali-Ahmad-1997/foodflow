import { useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { useAuth } from '@/contexts/AuthContext'
import { useNotifications } from '@/contexts/NotificationContext'
import {
  LayoutDashboard, ShoppingCart, Table, UtensilsCrossed,
  ClipboardList, BarChart3, Package, Gift, Settings,
  LogOut, Bell, ChevronLeft, ChefHat
} from 'lucide-react'
import type { UserRole } from '@/types'

interface SidebarProps {
  onClose?: () => void
}

const menuItems: { path: string; label: string; icon: any; roles: UserRole[] }[] = [
  { path: '/dashboard', label: 'لوحة التحكم', icon: LayoutDashboard, roles: ['manager', 'owner'] },
  { path: '/pos', label: 'نقاط البيع', icon: ShoppingCart, roles: ['manager', 'cashier'] },
  { path: '/tables', label: 'الطاولات', icon: Table, roles: ['manager', 'cashier'] },
  { path: '/orders', label: 'الطلبات', icon: ClipboardList, roles: ['manager', 'cashier', 'chef'] },
  { path: '/menu', label: 'القائمة', icon: UtensilsCrossed, roles: ['manager'] },
  { path: '/inventory', label: 'المخزون', icon: Package, roles: ['manager'] },
  { path: '/reports', label: 'التقارير', icon: BarChart3, roles: ['manager', 'owner'] },
  { path: '/loyalty', label: 'الولاء', icon: Gift, roles: ['manager'] },
  { path: '/settings', label: 'الإعدادات', icon: Settings, roles: ['manager', 'owner'] },
]

export function Sidebar({ onClose }: SidebarProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout, hasRole } = useAuth()
  const { unreadCount } = useNotifications()

  const handleNavigate = (path: string) => {
    navigate(path)
    onClose?.()
  }

  const filteredItems = menuItems.filter(item => 
    item.roles.some(role => hasRole(role))
  )

  return (
    <div className="h-full bg-bg-secondary border-l border-border flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <motion.div 
          className="flex items-center gap-3"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="w-10 h-10 rounded-xl bg-primary-500 flex items-center justify-center shadow-glow">
            <ChefHat className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-heading font-bold text-xl text-text-primary">FoodFlow</h1>
            <p className="text-xs text-text-muted">نظام إدارة المطاعم</p>
          </div>
        </motion.div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {filteredItems.map((item, index) => {
          const isActive = location.pathname === item.path
          const Icon = item.icon

          return (
            <motion.button
              key={item.path}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              onClick={() => handleNavigate(item.path)}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200
                ${isActive 
                  ? 'bg-primary-500/10 text-primary-400 border border-primary-500/20' 
                  : 'text-text-secondary hover:bg-surface-200 hover:text-text-primary'
                }
              `}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-primary-400' : ''}`} />
              <span className="flex-1 text-right">{item.label}</span>
              {isActive && (
                <motion.div
                  layoutId="activeIndicator"
                  className="w-1.5 h-1.5 rounded-full bg-primary-500"
                />
              )}
            </motion.button>
          )
        })}
      </nav>

      {/* User Section */}
      <div className="p-4 border-t border-border space-y-3">
        {/* Notifications */}
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-text-secondary hover:bg-surface-200 transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="flex-1 text-right">الإشعارات</span>
          {unreadCount > 0 && (
            <span className="bg-error text-white text-xs font-bold px-2 py-0.5 rounded-full min-w-[20px] text-center">
              {unreadCount}
            </span>
          )}
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-3 px-4 py-3">
          <img 
            src={user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default'} 
            alt={user?.name}
            className="w-10 h-10 rounded-full border-2 border-primary-500/30"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-text-primary truncate">{user?.name}</p>
            <p className="text-xs text-text-muted">
              {user?.role === 'manager' ? 'مدير' : user?.role === 'cashier' ? 'كاشير' : user?.role === 'chef' ? 'طباخ' : 'مالك'}
            </p>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-error hover:bg-error/10 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="flex-1 text-right">تسجيل الخروج</span>
          <ChevronLeft className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
