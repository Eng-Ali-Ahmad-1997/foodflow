import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react'
import { useSocket } from './SocketContext'
import type { Notification } from '@/types'

interface NotificationContextType {
  notifications: Notification[]
  unreadCount: number
  addNotification: (notification: Omit<Notification, 'id' | 'createdAt'>) => void
  markAsRead: (id: string) => void
  markAllAsRead: () => void
  removeNotification: (id: string) => void
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined)

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const stored = localStorage.getItem('foodflow_notifications')
    return stored ? JSON.parse(stored) : []
  })

  const { on } = useSocket()

  useEffect(() => {
    const handleNotification = (data: any) => {
      addNotification({
        type: data.type,
        title: data.title,
        message: data.message,
        data: data.data,
        read: false,
      })
    }

    on('notification', handleNotification)
    return () => {
      // Cleanup handled by socket context
    }
  }, [on])

  const addNotification = useCallback((notification: Omit<Notification, 'id' | 'createdAt'>) => {
    const newNotification: Notification = {
      ...notification,
      id: `notif-${Date.now()}`,
      createdAt: new Date(),
    }
    setNotifications(prev => {
      const updated = [newNotification, ...prev].slice(0, 100) // Keep last 100
      localStorage.setItem('foodflow_notifications', JSON.stringify(updated))
      return updated
    })
  }, [])

  const markAsRead = useCallback((id: string) => {
    setNotifications(prev => {
      const updated = prev.map(n => n.id === id ? { ...n, read: true } : n)
      localStorage.setItem('foodflow_notifications', JSON.stringify(updated))
      return updated
    })
  }, [])

  const markAllAsRead = useCallback(() => {
    setNotifications(prev => {
      const updated = prev.map(n => ({ ...n, read: true }))
      localStorage.setItem('foodflow_notifications', JSON.stringify(updated))
      return updated
    })
  }, [])

  const removeNotification = useCallback((id: string) => {
    setNotifications(prev => {
      const updated = prev.filter(n => n.id !== id)
      localStorage.setItem('foodflow_notifications', JSON.stringify(updated))
      return updated
    })
  }, [])

  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <NotificationContext.Provider value={{
      notifications,
      unreadCount,
      addNotification,
      markAsRead,
      markAllAsRead,
      removeNotification,
    }}>
      {children}
    </NotificationContext.Provider>
  )
}

export function useNotifications() {
  const context = useContext(NotificationContext)
  if (!context) {
    throw new Error('useNotifications must be used within NotificationProvider')
  }
  return context
}
