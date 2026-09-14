import { motion } from 'motion/react'
import { UtensilsCrossed, Package, Truck, Car } from 'lucide-react'
import type { OrderType } from '@/types'

interface OrderTypeSelectorProps {
  value: OrderType
  onChange: (type: OrderType) => void
}

const types: { id: OrderType; label: string; icon: any; color: string }[] = [
  { id: 'dine-in', label: 'داخل المطعم', icon: UtensilsCrossed, color: '#FF6B35' },
  { id: 'takeaway', label: 'سفري', icon: Package, color: '#22C55E' },
  { id: 'delivery', label: 'توصيل', icon: Truck, color: '#3B82F6' },
  { id: 'drive-thru', label: 'سيارة', icon: Car, color: '#F59E0B' },
]

export function OrderTypeSelector({ value, onChange }: OrderTypeSelectorProps) {
  return (
    <div className="flex items-center gap-2 bg-surface-100 rounded-xl p-1">
      {types.map((type) => {
        const Icon = type.icon
        const isActive = value === type.id
        return (
          <motion.button
            key={type.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onChange(type.id)}
            className={`
              flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all
              ${isActive ? 'text-white shadow-md' : 'text-text-secondary hover:text-text-primary'}
            `}
            style={isActive ? { backgroundColor: type.color } : {}}
          >
            <Icon className="w-4 h-4" />
            <span className="hidden sm:inline">{type.label}</span>
          </motion.button>
        )
      })}
    </div>
  )
}
