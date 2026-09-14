import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Zap, Clock, Star, RotateCcw, X } from 'lucide-react'

export function QuickActions() {
  const [showQuick, setShowQuick] = useState(false)

  const actions = [
    { icon: Zap, label: 'الأكثر طلباً', color: '#FF6B35' },
    { icon: Clock, label: 'طلب سريع', color: '#22C55E' },
    { icon: Star, label: 'المفضلة', color: '#F59E0B' },
    { icon: RotateCcw, label: 'إعادة الطلب', color: '#3B82F6' },
  ]

  return (
    <div className="relative">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setShowQuick(!showQuick)}
        className="w-11 h-11 rounded-xl bg-surface-100 border border-border flex items-center justify-center hover:bg-surface-200 transition-colors"
      >
        {showQuick ? <X className="w-5 h-5 text-text-secondary" /> : <Zap className="w-5 h-5 text-primary-500" />}
      </motion.button>

      <AnimatePresence>
        {showQuick && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            className="absolute left-0 top-14 w-48 bg-bg-card border border-border rounded-2xl shadow-float p-2 z-50"
          >
            {actions.map((action) => {
              const Icon = action.icon
              return (
                <button
                  key={action.label}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-surface-200 transition-colors text-right"
                >
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${action.color}15` }}>
                    <Icon className="w-4 h-4" style={{ color: action.color }} />
                  </div>
                  <span className="text-text-secondary text-sm">{action.label}</span>
                </button>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
