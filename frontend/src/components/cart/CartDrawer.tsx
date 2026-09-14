import { motion, AnimatePresence } from 'motion/react'
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react'
import { useCart } from '@/contexts/CartContext'

interface CartDrawerProps {
  open: boolean
  onClose: () => void
}

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { cart, updateQuantity, removeItem } = useCart()

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-sm bg-bg-card z-50 flex flex-col border-l border-border"
          >
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h2 className="font-heading font-bold text-text-primary">السلة ({cart.itemCount})</h2>
              <button onClick={onClose} className="w-9 h-9 rounded-xl bg-surface-100 flex items-center justify-center">
                <X className="w-5 h-5 text-text-secondary" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {cart.items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-40 text-text-muted">
                  <ShoppingBag className="w-12 h-12 mb-3 opacity-30" />
                  <p className="text-sm">العربة فارغة</p>
                </div>
              ) : (
                cart.items.map((item) => (
                  <div key={item.id} className="bg-surface-100 rounded-xl p-3 flex gap-3">
                    <img src={item.image} alt={item.nameAr} className="w-14 h-14 rounded-lg object-cover" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-text-primary text-sm font-medium">{item.nameAr}</h4>
                        <button onClick={() => removeItem(item.id)} className="text-error"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-primary-400 text-sm font-bold">{item.totalPrice.toFixed(2)} ر.س</span>
                        <div className="flex items-center gap-2">
                          <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-6 h-6 rounded-lg bg-surface-200 flex items-center justify-center"><Minus className="w-3 h-3" /></button>
                          <span className="text-xs font-bold">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-6 h-6 rounded-lg bg-surface-200 flex items-center justify-center"><Plus className="w-3 h-3" /></button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.items.length > 0 && (
              <div className="p-4 border-t border-border">
                <div className="flex justify-between text-lg font-bold">
                  <span className="text-text-primary">الإجمالي</span>
                  <span className="text-primary-400">{cart.total.toFixed(2)} ر.س</span>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
