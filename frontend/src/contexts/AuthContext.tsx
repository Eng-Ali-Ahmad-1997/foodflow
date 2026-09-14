import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import type { User, UserRole, Permission } from '@/types'
import { api } from '@/lib/api'

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  hasPermission: (permission: Permission) => boolean
  hasRole: (role: UserRole | UserRole[]) => boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Permission sets kept client-side since the backend demo auth doesn't return them.
const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  manager: ['pos:access', 'pos:checkout', 'tables:manage', 'menu:manage', 'inventory:manage', 'reports:view', 'loyalty:manage', 'settings:manage', 'staff:manage'],
  cashier: ['pos:access', 'pos:checkout', 'tables:manage'],
  chef: ['pos:access'],
  owner: ['reports:view', 'settings:manage', 'pos:access'],
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('foodflow_user')
    return stored ? JSON.parse(stored) : null
  })
  const [isLoading, setIsLoading] = useState(false)

  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true)
    try {
      const res = await api.post('/auth/login', { email, password })
      if (!res.data.success) {
        throw new Error(res.data.error?.message || 'بيانات الدخول غير صحيحة')
      }
      const { user: apiUser, token } = res.data.data
      const fullUser: User = {
        id: apiUser.id,
        name: apiUser.name,
        email: apiUser.email,
        role: apiUser.role,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${apiUser.role}`,
        permissions: ROLE_PERMISSIONS[apiUser.role as UserRole] || [],
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      setUser(fullUser)
      localStorage.setItem('foodflow_user', JSON.stringify(fullUser))
      localStorage.setItem('foodflow_token', token)
    } catch (err: any) {
      const message = err?.response?.data?.error?.message || err.message || 'بيانات الدخول غير صحيحة'
      throw new Error(message)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    localStorage.removeItem('foodflow_user')
    localStorage.removeItem('foodflow_token')
  }, [])

  const hasPermission = useCallback((permission: Permission) => {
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
