import { motion } from 'motion/react'
import { useState } from 'react'
import { ArrowRight, Users, Check } from 'lucide-react'
import type { Table, OrderType } from '@/types'

interface TableSelectorProps {
  orderType: OrderType
  onSelect: (table: Table) => void
  onCancel: () => void
}

const demoTables: Table[] = [
  { id: 't1', number: 1, name: 'طاولة 1', capacity: 4, areaId: '1', status: 'empty', qrCode: 'qr-1', position: { x: 0, y: 0 }, shape: 'circle', isActive: true },
  { id: 't2', number: 2, name: 'طاولة 2', capacity: 2, areaId: '1', status: 'empty', qrCode: 'qr-2', position: { x: 0, y: 0 }, shape: 'square', isActive: true },
  { id: 't3', number: 3, name: 'طاولة 3', capacity: 6, areaId: '1', status: 'empty', qrCode: 'qr-3', position: { x: 0, y: 0 }, shape: 'rectangle', isActive: true },
  { id: 't4', number: 4, name: 'طاولة 4', capacity: 4, areaId: '1', status: 'empty', qrCode: 'qr-4', position: { x: 0, y: 0 }, shape: 'circle', isActive: true },
  { id: 't5', number: 5, name: 'طاولة 5', capacity: 8, areaId: '1', status: 'empty', qrCode: 'qr-5', position: { x: 0, y: 0 }, shape: 'rectangle', isActive: true },
  { id: 't6', number: 6, name: 'طاولة 6', capacity: 2, areaId: '1', status: 'empty', qrCode: 'qr-6', position: { x: 0, y: 0 }, shape: 'square', isActive: true },
  { id: 't7', number: 7, name: 'طاولة 7', capacity: 4, areaId: '2', status: 'empty', qrCode: 'qr-7', position: { x: 0, y: 0 }, shape: 'circle', isActive: true },
  { id: 't8', number: 8, name: 'طاولة 8', capacity: 4, areaId: '2', status: 'empty', qrCode: 'qr-8', position: { x: 0, y: 0 }, shape: 'square', isActive: true },
]

export function TableSelector({ orderType, onSelect, onCancel }: TableSelectorProps) {
  const [selectedTable, setSelectedTable] = useState<string | null>(null)

  const availableTables = demoTables.filter(t => t.status === 'empty')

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
          <button onClick={() => onSelect(availableTables[0])} className="px-6 py-2.5 rounded-xl bg-primary-500 text-white hover:bg-primary-600 transition-colors">
            متابعة
          </button>
        </div>
      </div>
    )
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
