import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { DollarSign, ShoppingBag, Users, AlertTriangle, TableProperties, Clock } from 'lucide-react'
import { apiGet } from '@/lib/api'
import { useSocket } from '@/contexts/SocketContext'
import { useAuth } from '@/contexts/AuthContext'

interface DashboardSummary {
  todayOrders: number; revenue: number; avgOrder: number
  occupiedTables: number; totalTables: number
  topItems: { name: string; nameAr: string; quantity: number; revenue: number }[]
  lowStockCount: number; loyaltyMembers: number; pendingOrders: number
}

export default function DashboardPage() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const { on, off } = useSocket()
  const { user } = useAuth()

  const load = () => apiGet<DashboardSummary>('/reports/dashboard').then(setSummary).finally(() => setIsLoading(false))

  useEffect(() => {
    load()
    on('order:new', load)
    on('order:update', load)
    return () => {
      off('order:new', load)
      off('order:update', load)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (isLoading || !summary) return <div className="flex items-center justify-center min-h-[60vh] text-text-muted">جاري تحميل لوحة التحكم...</div>

  const cards = [
    { label: 'إيرادات اليوم', value: `${summary.revenue.toLocaleString()} ر.س`, icon: DollarSign, color: '#22C55E' },
    { label: 'عدد الطلبات', value: summary.todayOrders, icon: ShoppingBag, color: '#FF6B35' },
    { label: 'متوسط الطلب', value: `${summary.avgOrder.toFixed(2)} ر.س`, icon: Clock, color: '#3B82F6' },
    { label: 'الطاولات المشغولة', value: `${summary.occupiedTables}/${summary.totalTables}`, icon: TableProperties, color: '#F59E0B' },
    { label: 'مخزون منخفض', value: summary.lowStockCount, icon: AlertTriangle, color: '#EF4444' },
    { label: 'أعضاء الولاء', value: summary.loyaltyMembers, icon: Users, color: '#8B5CF6' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading font-bold text-2xl text-text-primary">أهلاً، {user?.name}</h1>
        <p className="text-text-muted text-sm mt-1">نظرة عامة على أداء المطعم اليوم</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {cards.map((card, i) => {
          const Icon = card.icon
          return (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-bg-card rounded-2xl border border-border p-4"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${card.color}20` }}>
                  <Icon className="w-5 h-5" style={{ color: card.color }} />
                </div>
              </div>
              <p className="text-text-muted text-xs mt-3">{card.label}</p>
              <p className="text-2xl font-bold text-text-primary mt-1">{card.value}</p>
            </motion.div>
          )
        })}
      </div>

      <div className="bg-bg-card rounded-2xl border border-border p-4">
        <h2 className="font-heading font-bold text-text-primary mb-3">الأصناف الأكثر مبيعاً</h2>
        <div className="space-y-2">
          {summary.topItems.map((item, i) => (
            <div key={item.name} className="flex items-center justify-between p-2 rounded-xl hover:bg-surface-100">
              <div className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-primary-500/10 text-primary-500 text-xs font-bold flex items-center justify-center">{i + 1}</span>
                <span className="text-text-primary text-sm">{item.nameAr}</span>
              </div>
              <div className="text-xs text-text-muted">{item.quantity} قطعة · {item.revenue.toFixed(2)} ر.س</div>
            </div>
          ))}
          {summary.topItems.length === 0 && <p className="text-text-muted text-sm">لا توجد بيانات مبيعات بعد</p>}
        </div>
      </div>
    </div>
  )
}
