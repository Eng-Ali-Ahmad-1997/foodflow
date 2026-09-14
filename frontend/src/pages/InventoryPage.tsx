import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { AlertTriangle, Package, TrendingDown } from 'lucide-react'
import { apiGet } from '@/lib/api'

interface InventoryRow {
  id: string; name: string; nameAr: string; sku: string; category: string; unit: string
  currentStock: number; minStock: number; maxStock: number; reorderPoint: number
  costPerUnit: number; location: string; lastRestocked: string; isLow: boolean
}

export default function InventoryPage() {
  const [items, setItems] = useState<InventoryRow[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    apiGet<InventoryRow[]>('/inventory').then(setItems).finally(() => setIsLoading(false))
  }, [])

  const lowStockCount = items.filter((i) => i.isLow).length
  const totalValue = items.reduce((s, i) => s + i.currentStock * i.costPerUnit, 0)

  if (isLoading) return <div className="flex items-center justify-center min-h-[60vh] text-text-muted">جاري تحميل المخزون...</div>

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading font-bold text-2xl text-text-primary">إدارة المخزون</h1>
        <p className="text-text-muted text-sm mt-1">{items.length} صنف · قيمة المخزون {totalValue.toLocaleString()} ر.س</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-bg-card rounded-2xl border border-border p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center"><Package className="w-5 h-5 text-primary-500" /></div>
          <div><p className="text-text-muted text-xs">إجمالي الأصناف</p><p className="text-xl font-bold text-text-primary">{items.length}</p></div>
        </div>
        <div className="bg-bg-card rounded-2xl border border-border p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-error/10 flex items-center justify-center"><AlertTriangle className="w-5 h-5 text-error" /></div>
          <div><p className="text-text-muted text-xs">مخزون منخفض</p><p className="text-xl font-bold text-error">{lowStockCount}</p></div>
        </div>
        <div className="bg-bg-card rounded-2xl border border-border p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center"><TrendingDown className="w-5 h-5 text-success" /></div>
          <div><p className="text-text-muted text-xs">قيمة المخزون</p><p className="text-xl font-bold text-text-primary">{totalValue.toLocaleString()} ر.س</p></div>
        </div>
      </div>

      <div className="bg-bg-card rounded-2xl border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-surface-100 text-text-muted text-xs">
            <tr>
              <th className="text-right p-3">الصنف</th>
              <th className="text-right p-3">SKU</th>
              <th className="text-right p-3">المخزون الحالي</th>
              <th className="text-right p-3">نقطة إعادة الطلب</th>
              <th className="text-right p-3">التكلفة/وحدة</th>
              <th className="text-right p-3">الموقع</th>
              <th className="text-right p-3">الحالة</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, i) => (
              <motion.tr key={item.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }} className="border-t border-border">
                <td className="p-3 text-text-primary font-medium">{item.nameAr}</td>
                <td className="p-3 text-text-muted">{item.sku}</td>
                <td className="p-3 text-text-primary">{item.currentStock} {item.unit}</td>
                <td className="p-3 text-text-muted">{item.reorderPoint} {item.unit}</td>
                <td className="p-3 text-text-primary">{item.costPerUnit} ر.س</td>
                <td className="p-3 text-text-muted">{item.location}</td>
                <td className="p-3">
                  <span className={`px-2 py-1 rounded-lg text-xs font-medium ${item.isLow ? 'bg-error/10 text-error' : 'bg-success/10 text-success'}`}>
                    {item.isLow ? 'منخفض' : 'متوفر'}
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
