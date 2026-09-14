import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { io, Socket } from 'socket.io-client'
import type { SocketEvents } from '@/types'

interface SocketContextType {
  socket: Socket | null
  isConnected: boolean
  emit: <K extends keyof SocketEvents>(event: K, data: SocketEvents[K]) => void
  on: <K extends keyof SocketEvents>(event: K, callback: (data: SocketEvents[K]) => void) => void
  off: <K extends keyof SocketEvents>(event: K, callback: (data: SocketEvents[K]) => void) => void
}

const SocketContext = createContext<SocketContextType | undefined>(undefined)

export function SocketProvider({ children }: { children: ReactNode }) {
  const [socket, setSocket] = useState<Socket | null>(null)
  const [isConnected, setIsConnected] = useState(false)

  useEffect(() => {
    const newSocket = io(import.meta.env.VITE_API_URL || 'http://localhost:5000', {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    })

    newSocket.on('connect', () => {
      setIsConnected(true)
      console.log('Socket connected:', newSocket.id)
    })

    newSocket.on('disconnect', () => {
      setIsConnected(false)
      console.log('Socket disconnected')
    })

    newSocket.on('connect_error', (error) => {
      console.error('Socket connection error:', error)
      setIsConnected(false)
    })

    setSocket(newSocket)

    return () => {
      newSocket.close()
    }
  }, [])

  const emit = <K extends keyof SocketEvents>(event: K, data: SocketEvents[K]) => {
    socket?.emit(event, data)
  }

  const on = <K extends keyof SocketEvents>(event: K, callback: (data: SocketEvents[K]) => void) => {
    socket?.on(event, callback as any)
  }

  const off = <K extends keyof SocketEvents>(event: K, callback: (data: SocketEvents[K]) => void) => {
    socket?.off(event, callback as any)
  }

  return (
    <SocketContext.Provider value={{ socket, isConnected, emit, on, off }}>
      {children}
    </SocketContext.Provider>
  )
}

export function useSocket() {
  const context = useContext(SocketContext)
  if (!context) {
    throw new Error('useSocket must be used within SocketProvider')
  }
  return context
}
