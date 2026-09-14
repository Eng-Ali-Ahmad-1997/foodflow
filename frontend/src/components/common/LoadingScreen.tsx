import { motion } from 'motion/react'
import { ChefHat } from 'lucide-react'

export function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-bg-primary flex flex-col items-center justify-center z-50">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center gap-6"
      >
        <div className="relative">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="w-20 h-20 rounded-2xl bg-primary-500/10 border-2 border-primary-500/30 flex items-center justify-center"
          >
            <ChefHat className="w-10 h-10 text-primary-500" />
          </motion.div>
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute inset-0 rounded-2xl bg-primary-500/20 blur-xl"
          />
        </div>
        <div className="text-center">
          <h2 className="font-heading font-bold text-2xl text-text-primary mb-2">FoodFlow</h2>
          <p className="text-text-muted text-sm">جاري التحميل...</p>
        </div>
        <div className="w-48 h-1 bg-surface-200 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="h-full bg-primary-500 rounded-full"
          />
        </div>
      </motion.div>
    </div>
  )
}
