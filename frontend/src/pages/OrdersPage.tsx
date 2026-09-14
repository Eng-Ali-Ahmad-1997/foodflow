import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { Clock, CheckCircle2, ChefHat, Utensils, XCircle } from 'lucide-react'
import { apiGet, apiPut } from '@/lib/api'
import { useSocket } from '@/contexts/SocketContext'
import type { Order, OrderStatus } from '@/types'

const statusConfig: Record<string, { label: string; color: string; icon: any }> = {
  pending: { label: 'قيد الانتظار', color: '#F59E0B', icon: Clock },
  preparing: { label: 'قيد التحضير', color: '#3B82F6', icon: ChefHat },
  ready: { label: 'جاهز', color: '#22C55E', icon: CheckCircle2 },
  served: { label: 'تم التقديم', color: '#8B5CF6', icon: Utensils },
  cancelled: { label: 'ملغي', color: '#EF4444', icon: XCircle },
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [filter, setFilter] = useState<string>('all')
  const { on, off } = useSocket()

  const load = () => {
    apiGet<Order[]>('/orders').then(setOrders).finally(() => setIsLoading(false))
  }

  useEffect(() => {
    load()
    const handleNew = (order: Order) => setOrders((prev) => [order, ...prev])
    const handleUpdate = (order: Order) => setOrders((prev) => prev.map((o) => (o.id === order.id ? order : o)))
    on('order:new', handleNew)
    on('order:update', handleUpdate)
    return () => {
      off('order:new', handleNew)
      off('order:update', handleUpdate)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const advanceStatus = async (order: Order) => {
    const flow: OrderStatus[] = ['pending', 'preparing', 'ready', 'served']
    const idx = flow.indexOf(order.status as OrderStatus)
    const next = flow[idx + 1]
    if (!next) return
    const updated = await apiPut<Order>(`/orders/${order.id}`, { status: next })
    setOrders((prev) => prev.map((o) => (o.id === order.id ? updated : o)))
  }

  const filtered = filter === 'all' ? orders : orders.filter((o) => o.status === filter)

  if (isLoading) return <div className="flex items-center justify-center min-h-[60vh] text-text-muted">جاري تحميل الطلبات...</div>

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading font-bold text-2xl text-text-primary">الطلبات</h1>
        <p className="text-text-muted text-sm mt-1">{orders.length} طلب اليوم</p>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {['all', 'pending', 'preparing', 'ready', 'served'].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium ${filter === s ? 'bg-primary-500 text-white' : 'bg-surface-100 text-text-secondary'}`}
          >
            {s === 'all' ? 'الكل' : statusConfig[s]?.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((order, i) => {
          const config = statusConfig[order.status] || statusConfig.pending!
          const Icon = config.icon
          return (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-bg-card rounded-2xl border border-border p-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-heading font-bold text-text-primary">طلب #{order.orderNumber}</p>
                  <p className="text-text-muted text-xs mt-0.5">
                    {order.type === 'dine-in' ? `طاولة ${order.tableNumber ?? '-'}` : order.type}
                  </p>
                </div>
                <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium" style={{ backgroundColor: `${config.color}20`, color: config.color }}>
                  <Icon className="w-3.5 h-3.5" /> {config.label}
                </span>
              </div>

              <div className="mt-3 space-y-1">
                {order.items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-text-secondary">{item.quantity}× {item.nameAr}</span>
                    <span className="text-text-primary">{item.totalPrice.toFixed(2)} ر.س</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                <span className="font-bold text-primary-400">{order.total.toFixed(2)} ر.س</span>
                {order.status !== 'served' && order.status !== 'cancelled' && (
                  <button
                    onClick={() => advanceStatus(order)}
                    className="text-xs font-medium bg-surface-100 hover:bg-surface-200 px-3 py-1.5 rounded-lg text-text-primary transition-colors"
                  >
                    الانتقال للحالة التالية
                  </button>
                )}
              </div>
            </motion.div>
          )
        })}
        {filtered.length === 0 && <div className="col-span-full text-center text-text-muted py-10">لا توجد طلبات</div>}
      </div>
    </div>
  )
}
