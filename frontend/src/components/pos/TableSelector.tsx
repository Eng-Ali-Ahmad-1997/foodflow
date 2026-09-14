import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { ArrowRight, Users, Check } from 'lucide-react'
import { apiGet } from '@/lib/api'
import type { Table, OrderType } from '@/types'

interface TableSelectorProps {
  orderType: OrderType
  onSelect: (table: Table) => void
  onCancel: () => void
}

export function TableSelector({ orderType, onSelect, onCancel }: TableSelectorProps) {
  const [selectedTable, setSelectedTable] = useState<string | null>(null)
  const [tables, setTables] = useState<Table[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    apiGet<Table[]>('/tables').then(setTables).finally(() => setIsLoading(false))
  }, [])

  const availableTables = tables.filter(t => t.status === 'empty')

  const handleConfirm = () => {
    const table = availableTables.find(t => t.id === selectedTable)
    if (table) onSelect(table)
  }

  if (orderType !== 'dine-in') {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <div className="w-20 h-20 rounded-2xl bg-primary-500/10 flex items-center justify-center mb-4">
          <Check className="w-10 h-10 text-primary-500" />
        </div>
        <h3 className="font-heading font-bold text-xl text-text-primary">لا حاجة لاختيار طاولة</h3>
        <p className="text-text-muted mt-2">طلب {orderType === 'takeaway' ? 'سفري' : orderType === 'delivery' ? 'توصيل' : 'سيارة'}</p>
        <div className="flex gap-3 mt-6">
          <button onClick={onCancel} className="px-6 py-2.5 rounded-xl border border-border text-text-secondary hover:bg-surface-100 transition-colors">
            رجوع
          </button>
          <button
            onClick={() => onSelect({ id: '', number: 0, name: '', capacity: 0, areaId: '', status: 'empty', qrCode: '', position: { x: 0, y: 0 }, shape: 'circle', isActive: true } as Table)}
            className="px-6 py-2.5 rounded-xl bg-primary-500 text-white hover:bg-primary-600 transition-colors"
          >
            متابعة
          </button>
        </div>
      </div>
    )
  }

  if (isLoading) {
    return <div className="flex items-center justify-center h-40 text-text-muted">جاري تحميل الطاولات...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-heading font-bold text-lg text-text-primary">اختر طاولة</h3>
        <button onClick={onCancel} className="text-text-muted hover:text-text-primary transition-colors flex items-center gap-1 text-sm">
          <ArrowRight className="w-4 h-4" />
          رجوع
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {availableTables.map((table) => (
          <motion.button
            key={table.id}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelectedTable(table.id)}
            className={`
              relative p-4 rounded-2xl border-2 transition-all text-right
              ${selectedTable === table.id
                ? 'border-primary-500 bg-primary-500/10 shadow-glow'
                : 'border-border bg-bg-card hover:border-primary-500/30'
              }
            `}
          >
            {selectedTable === table.id && (
              <div className="absolute top-2 left-2 w-6 h-6 rounded-full bg-primary-500 flex items-center justify-center">
                <Check className="w-4 h-4 text-white" />
              </div>
            )}
            <div className="text-3xl font-heading font-bold text-text-primary">{table.number}</div>
            <div className="text-text-muted text-sm mt-1">{table.name}</div>
            <div className="flex items-center gap-1 mt-2 text-text-muted text-xs">
              <Users className="w-3.5 h-3.5" />
              {table.capacity} أشخاص
            </div>
          </motion.button>
        ))}
        {availableTables.length === 0 && (
          <div className="col-span-full text-center text-text-muted py-10">لا توجد طاولات متاحة حالياً</div>
        )}
      </div>

      {selectedTable && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-end"
        >
          <button
            onClick={handleConfirm}
            className="bg-primary-500 hover:bg-primary-600 text-white font-bold px-8 py-3 rounded-xl transition-colors"
          >
            تأكيد الطاولة
          </button>
        </motion.div>
      )}
    </div>
  )
}
