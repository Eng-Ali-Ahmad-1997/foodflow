import { motion, AnimatePresence } from 'motion/react'
import { useCart } from '@/contexts/CartContext'
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from 'lucide-react'
import type { Cart } from '@/types'

interface OrderSummaryProps {
  cart: Cart
  step: string
  onProceed: () => void
  onCheckout: () => void
}

export function OrderSummary({ cart, step, onProceed }: OrderSummaryProps) {
  const { updateQuantity } = useCart()

  return (
    <div className="h-full bg-bg-card rounded-2xl border border-border flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center">
            <ShoppingBag className="w-5 h-5 text-primary-500" />
          </div>
          <div>
            <h2 className="font-heading font-bold text-text-primary">الطلب الحالي</h2>
            <p className="text-text-muted text-sm">{cart.itemCount} صنف</p>
          </div>
        </div>
      </div>

      {/* Items */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        <AnimatePresence mode="popLayout">
          {cart.items.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center h-40 text-text-muted"
            >
              <ShoppingBag className="w-12 h-12 mb-3 opacity-30" />
              <p className="text-sm">العربة فارغة</p>
              <p className="text-xs mt-1">اختر الأصناف من القائمة</p>
            </motion.div>
          ) : (
            cart.items.map((item: any) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20, height: 0 }}
                className="bg-surface-100 rounded-xl p-3"
              >
                <div className="flex items-start gap-3">
                  <img
                    src={item.image}
                    alt={item.nameAr}
                    className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-text-primary text-sm truncate">{item.nameAr}</h4>
                    {item.modifiers.length > 0 && (
                      <p className="text-text-muted text-xs mt-0.5">
                        {item.modifiers.map((m: any) => m.options.map((o: any) => o.name).join(', ')).join(' • ')}
                      </p>
                    )}
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-primary-400 font-bold text-sm">{item.totalPrice} ر.س</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-7 h-7 rounded-lg bg-surface-200 flex items-center justify-center hover:bg-error/20 hover:text-error transition-colors"
                        >
                          {item.quantity === 1 ? <Trash2 className="w-3.5 h-3.5" /> : <Minus className="w-3.5 h-3.5" />}
                        </button>
                        <motion.span
                          key={item.quantity}
                          initial={{ scale: 1.3 }}
                          animate={{ scale: 1 }}
                          className="w-8 text-center font-bold text-text-primary"
                        >
                          {item.quantity}
                        </motion.span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-7 h-7 rounded-lg bg-surface-200 flex items-center justify-center hover:bg-primary-500/20 hover:text-primary-400 transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

      {/* Totals */}
      {cart.items.length > 0 && (
        <div className="p-4 border-t border-border space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-text-secondary">المجموع الفرعي</span>
            <span className="text-text-primary">{cart.subtotal.toFixed(2)} ر.س</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-text-secondary">الضريبة (15%)</span>
            <span className="text-text-primary">{cart.tax.toFixed(2)} ر.س</span>
          </div>
          {cart.discount > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">الخصم</span>
              <span className="text-success">-{cart.discount.toFixed(2)} ر.س</span>
            </div>
          )}
          <div className="flex justify-between text-lg font-bold pt-2 border-t border-border">
            <span className="text-text-primary">الإجمالي</span>
            <motion.span
              key={cart.total}
              initial={{ scale: 1.1, color: '#FF6B35' }}
              animate={{ scale: 1, color: '#FFFFFF' }}
              className="text-white"
            >
              {cart.total.toFixed(2)} ر.س
            </motion.span>
          </div>

          {/* Action Button */}
          {step === 'items' && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onProceed}
              className="w-full bg-primary-500 hover:bg-primary-600 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors mt-3"
            >
              متابعة
              <ArrowLeft className="w-5 h-5" />
            </motion.button>
          )}
        </div>
      )}
    </div>
  )
}
