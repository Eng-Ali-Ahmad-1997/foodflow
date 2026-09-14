import { useEffect, useState } from 'react'
import { Clock } from 'lucide-react'
import { apiGet } from '@/lib/api'
import type { Order } from '@/types'

export function RecentOrders() {
  const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => {
    apiGet<Order[]>('/orders').then((data) => setOrders(data.slice(0, 5))).catch(() => setOrders([]))
  }, [])

  if (orders.length === 0) return null

  return (
    <div className="mt-3 pt-3 border-t border-border">
      <h3 className="text-text-muted text-xs font-medium mb-2 flex items-center gap-1">
        <Clock className="w-3.5 h-3.5" /> آخر الطلبات
      </h3>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {orders.map((order) => (
          <div key={order.id} className="flex-shrink-0 bg-surface-100 rounded-xl px-3 py-2 text-xs">
            <span className="text-text-primary font-medium">#{order.orderNumber}</span>
            <span className="text-text-muted mr-2">{order.total.toFixed(2)} ر.س</span>
          </div>
        ))}
      </div>
    </div>
  )
}
