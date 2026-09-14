import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import type { Table, Area, TableStatus } from '@/types'
import { Circle, Square, RectangleHorizontal, Plus, Edit2, Trash2, QrCode, Users } from 'lucide-react'

// Demo data
const demoAreas: Area[] = [
  {
    id: '1', name: 'الصالة الرئيسية', color: '#FF6B35',
    tables: [
      { id: 't1', number: 1, name: 'طاولة 1', capacity: 4, areaId: '1', status: 'empty', qrCode: 'qr-1', position: { x: 10, y: 10 }, shape: 'circle', isActive: true },
      { id: 't2', number: 2, name: 'طاولة 2', capacity: 2, areaId: '1', status: 'occupied', qrCode: 'qr-2', position: { x: 30, y: 10 }, shape: 'square', isActive: true },
      { id: 't3', number: 3, name: 'طاولة 3', capacity: 6, areaId: '1', status: 'reserved', qrCode: 'qr-3', position: { x: 50, y: 10 }, shape: 'rectangle', isActive: true },
      { id: 't4', number: 4, name: 'طاولة 4', capacity: 4, areaId: '1', status: 'empty', qrCode: 'qr-4', position: { x: 70, y: 10 }, shape: 'circle', isActive: true },
      { id: 't5', number: 5, name: 'طاولة 5', capacity: 8, areaId: '1', status: 'occupied', qrCode: 'qr-5', position: { x: 10, y: 40 }, shape: 'rectangle', isActive: true },
      { id: 't6', number: 6, name: 'طاولة 6', capacity: 2, areaId: '1', status: 'cleaning', qrCode: 'qr-6', position: { x: 40, y: 40 }, shape: 'square', isActive: true },
    ],
    isActive: true
  },
  {
    id: '2', name: 'التراس الخارجي', color: '#22C55E',
    tables: [
      { id: 't7', number: 7, name: 'طاولة 7', capacity: 4, areaId: '2', status: 'empty', qrCode: 'qr-7', position: { x: 10, y: 10 }, shape: 'circle', isActive: true },
      { id: 't8', number: 8, name: 'طاولة 8', capacity: 4, areaId: '2', status: 'occupied', qrCode: 'qr-8', position: { x: 40, y: 10 }, shape: 'square', isActive: true },
      { id: 't9', number: 9, name: 'طاولة 9', capacity: 6, areaId: '2', status: 'reserved', qrCode: 'qr-9', position: { x: 70, y: 10 }, shape: 'rectangle', isActive: true },
    ],
    isActive: true
  },
  {
    id: '3', name: 'VIP', color: '#F59E0B',
    tables: [
      { id: 't10', number: 10, name: 'طاولة VIP 1', capacity: 10, areaId: '3', status: 'empty', qrCode: 'qr-10', position: { x: 10, y: 10 }, shape: 'rectangle', isActive: true },
      { id: 't11', number: 11, name: 'طاولة VIP 2', capacity: 12, areaId: '3', status: 'occupied', qrCode: 'qr-11', position: { x: 50, y: 10 }, shape: 'rectangle', isActive: true },
    ],
    isActive: true
  },
]

const statusConfig: Record<TableStatus, { label: string; color: string; bg: string; border: string }> = {
  empty: { label: 'فارغة', color: '#22C55E', bg: 'bg-success/10', border: 'border-success/30' },
  occupied: { label: 'مشغولة', color: '#EF4444', bg: 'bg-error/10', border: 'border-error/30' },
  reserved: { label: 'محجوزة', color: '#F59E0B', bg: 'bg-warning/10', border: 'border-warning/30' },
  cleaning: { label: 'تنظيف', color: '#3B82F6', bg: 'bg-info/10', border: 'border-info/30' },
}

export default function TablesPage() {
  const [selectedArea, setSelectedArea] = useState<string>('1')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [selectedTable, setSelectedTable] = useState<Table | null>(null)

  const currentArea = demoAreas.find(a => a.id === selectedArea)
  const tables = currentArea?.tables || []

  const stats = {
    empty: tables.filter(t => t.status === 'empty').length,
    occupied: tables.filter(t => t.status === 'occupied').length,
    reserved: tables.filter(t => t.status === 'reserved').length,
    cleaning: tables.filter(t => t.status === 'cleaning').length,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading font-bold text-2xl text-text-primary">إدارة الطاولات</h1>
          <p className="text-text-muted text-sm mt-1">تتبع حالة الطاولات وتوزيعها</p>
        </div>
        <button className="flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white px-4 py-2.5 rounded-xl font-medium transition-colors">
          <Plus className="w-5 h-5" />
          إضافة طاولة
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Object.entries(stats).map(([status, count]) => {
          const config = statusConfig[status as TableStatus]
          return (
            <motion.div
              key={status}
              whileHover={{ y: -2 }}
              className={`${config.bg} border ${config.border} rounded-2xl p-4`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-text-muted text-sm">{config.label}</p>
                  <p className="text-2xl font-bold mt-1" style={{ color: config.color }}>{count}</p>
                </div>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${config.color}20` }}>
                  <Circle className="w-5 h-5" style={{ color: config.color }} />
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Area Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {demoAreas.map((area) => (
          <button
            key={area.id}
            onClick={() => setSelectedArea(area.id)}
            className={`
              flex-shrink-0 px-5 py-2.5 rounded-xl text-sm font-medium transition-all
              ${selectedArea === area.id
                ? 'text-white shadow-glow'
                : 'bg-surface-100 text-text-secondary hover:bg-surface-200'
              }
            `}
            style={selectedArea === area.id ? { backgroundColor: area.color } : {}}
          >
            {area.name}
            <span className={`mr-2 px-2 py-0.5 rounded-full text-xs ${selectedArea === area.id ? 'bg-white/20' : 'bg-surface-200'}`}>
              {area.tables.length}
            </span>
          </button>
        ))}
      </div>

      {/* Tables Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        <AnimatePresence mode="popLayout">
          {tables.map((table, index) => {
            const config = statusConfig[table.status]
            return (
              <motion.div
                key={table.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                onClick={() => setSelectedTable(table)}
                className={`
                  relative bg-bg-card rounded-2xl p-4 border-2 cursor-pointer transition-all
                  ${selectedTable?.id === table.id ? 'border-primary-500 shadow-glow' : 'border-border hover:border-primary-500/30'}
                `}
              >
                {/* Status Indicator */}
                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                  <span className={`w-2.5 h-2.5 rounded-full`} style={{ backgroundColor: config.color }} />
                  <span className="text-xs" style={{ color: config.color }}>{config.label}</span>
                </div>

                {/* Table Shape */}
                <div className="flex justify-center my-4">
                  {table.shape === 'circle' && (
                    <div className={`w-16 h-16 rounded-full border-2 flex items-center justify-center`} style={{ borderColor: config.color, backgroundColor: `${config.color}15` }}>
                      <span className="font-heading font-bold text-xl" style={{ color: config.color }}>{table.number}</span>
                    </div>
                  )}
                  {table.shape === 'square' && (
                    <div className={`w-16 h-16 rounded-xl border-2 flex items-center justify-center`} style={{ borderColor: config.color, backgroundColor: `${config.color}15` }}>
                      <span className="font-heading font-bold text-xl" style={{ color: config.color }}>{table.number}</span>
                    </div>
                  )}
                  {table.shape === 'rectangle' && (
                    <div className={`w-20 h-12 rounded-xl border-2 flex items-center justify-center`} style={{ borderColor: config.color, backgroundColor: `${config.color}15` }}>
                      <span className="font-heading font-bold text-xl" style={{ color: config.color }}>{table.number}</span>
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="text-center">
                  <p className="font-medium text-text-primary text-sm">{table.name}</p>
                  <div className="flex items-center justify-center gap-1 mt-1 text-text-muted text-xs">
                    <Users className="w-3.5 h-3.5" />
                    {table.capacity} أشخاص
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-center gap-2 mt-3 pt-3 border-t border-border">
                  <button className="p-1.5 rounded-lg hover:bg-surface-200 transition-colors" title="QR Code">
                    <QrCode className="w-4 h-4 text-text-muted" />
                  </button>
                  <button className="p-1.5 rounded-lg hover:bg-surface-200 transition-colors" title="تعديل">
                    <Edit2 className="w-4 h-4 text-text-muted" />
                  </button>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </div>
  )
}
