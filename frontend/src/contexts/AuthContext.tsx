import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import type { User, UserRole } from '@/types'

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  hasPermission: (permission: string) => boolean
  hasRole: (role: UserRole | UserRole[]) => boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Demo users for testing
const DEMO_USERS: Record<string, { password: string; user: User }> = {
  'manager@foodflow.app': {
    password: 'manager123',
    user: {
      id: '1',
      name: 'أحمد المدير',
      email: 'manager@foodflow.app',
      role: 'manager',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=manager',
      permissions: [
        'pos:access', 'pos:checkout', 'tables:manage', 'menu:manage',
        'inventory:manage', 'reports:view', 'loyalty:manage', 'settings:manage', 'staff:manage'
      ],
      createdAt: new Date(),
      updatedAt: new Date(),
    }
  },
  'cashier@foodflow.app': {
    password: 'cashier123',
    user: {
      id: '2',
      name: 'فاطمة الكاشير',
      email: 'cashier@foodflow.app',
      role: 'cashier',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=cashier',
      permissions: ['pos:access', 'pos:checkout', 'tables:manage'],
      createdAt: new Date(),
      updatedAt: new Date(),
    }
  },
  'chef@foodflow.app': {
    password: 'chef123',
    user: {
      id: '3',
      name: 'محمد الطباخ',
      email: 'chef@foodflow.app',
      role: 'chef',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=chef',
      permissions: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    }
  },
  'owner@foodflow.app': {
    password: 'owner123',
    user: {
      id: '4',
      name: 'المالك',
      email: 'owner@foodflow.app',
      role: 'owner',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=owner',
      permissions: ['reports:view', 'settings:manage'],
      createdAt: new Date(),
      updatedAt: new Date(),
    }
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('foodflow_user')
    return stored ? JSON.parse(stored) : null
  })
  const [isLoading, setIsLoading] = useState(false)

  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800))

    const demoUser = DEMO_USERS[email]
    if (!demoUser || demoUser.password !== password) {
      setIsLoading(false)
      throw new Error('بيانات الدخول غير صحيحة')
    }

    setUser(demoUser.user)
    localStorage.setItem('foodflow_user', JSON.stringify(demoUser.user))
    setIsLoading(false)
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    localStorage.removeItem('foodflow_user')
  }, [])

  const hasPermission = useCallback((permission: string) => {
    return user?.permissions.includes(permission) ?? false
  }, [user])

  const hasRole = useCallback((role: UserRole | UserRole[]) => {
    if (!user) return false
    if (Array.isArray(role)) {
      return role.includes(user.role)
    }
    return user.role === role
  }, [user])

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      isLoading,
      login,
      logout,
      hasPermission,
      hasRole,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
