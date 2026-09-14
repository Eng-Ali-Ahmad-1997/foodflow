import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { X, Plus, Minus } from 'lucide-react'
import type { MenuItem } from '@/types'

interface ModifierModalProps {
  item: MenuItem
  onClose: () => void
  onAdd: (item: MenuItem, modifiers: any[], notes: string) => void
}

export function ModifierModal({ item, onClose, onAdd }: ModifierModalProps) {
  const [quantity, setQuantity] = useState(1)
  const [notes, setNotes] = useState('')
  const [selectedModifiers, setSelectedModifiers] = useState<Record<string, string[]>>({})

  const handleAdd = () => {
    const modifiers = Object.entries(selectedModifiers).map(([modId, optionIds]) => ({
      modifierId: modId,
      modifierName: 'تعديل',
      options: optionIds.map(id => ({ optionId: id, name: id, price: 0 })),
    }))
    onAdd(item, modifiers, notes)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-bg-card rounded-3xl w-full max-w-lg overflow-hidden border border-border shadow-float"
      >
        {/* Image */}
        <div className="relative h-48">
          <img src={item.image} alt={item.nameAr} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-card to-transparent" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 bg-black/40 backdrop-blur rounded-full flex items-center justify-center text-white hover:bg-black/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <h2 className="font-heading font-bold text-2xl text-text-primary">{item.nameAr}</h2>
          <p className="text-text-muted mt-1">{item.descriptionAr}</p>
          <div className="flex items-center gap-4 mt-3">
            <span className="text-primary-400 font-bold text-2xl">{item.price} ر.س</span>
            <span className="text-text-muted text-sm">{item.prepTime} دقيقة تحضير</span>
          </div>

          {/* Quantity */}
          <div className="flex items-center justify-between mt-6 p-4 bg-surface-100 rounded-xl">
            <span className="text-text-secondary font-medium">الكمية</span>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 rounded-xl bg-surface-200 flex items-center justify-center hover:bg-primary-500/20 transition-colors"
              >
                <Minus className="w-5 h-5" />
              </button>
              <span className="w-12 text-center font-bold text-xl">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 rounded-xl bg-surface-200 flex items-center justify-center hover:bg-primary-500/20 transition-colors"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Notes */}
          <div className="mt-4">
            <label className="text-text-secondary text-sm font-medium">ملاحظات خاصة</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="مثال: بدون بصل، حار إضافي..."
              className="w-full mt-2 bg-surface-100 border border-border rounded-xl px-4 py-3 text-text-primary placeholder:text-text-muted outline-none focus:border-primary-500/50 resize-none h-20"
            />
          </div>

          {/* Add Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleAdd}
            className="w-full mt-6 bg-primary-500 hover:bg-primary-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-colors"
          >
            إضافة للطلب - {(item.price * quantity).toFixed(2)} ر.س
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  )
}
