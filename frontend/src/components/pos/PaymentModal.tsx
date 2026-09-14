import { useState } from 'react'
import { motion } from 'motion/react'
import { CreditCard, Banknote, Wallet, Gift, ArrowRight, Check, Receipt } from 'lucide-react'
import type { Cart, Table, OrderType, PaymentMethod, Order } from '@/types'
import { apiPost } from '@/lib/api'
import { useAuth } from '@/contexts/AuthContext'

interface PaymentModalProps {
  cart: Cart
  table: Table | null
  orderType: OrderType
  onComplete: () => void
  onCancel: () => void
}

export function PaymentModal({ cart, table, orderType, onComplete, onCancel }: PaymentModalProps) {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cash')
  const [isProcessing, setIsProcessing] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null)
  const [error, setError] = useState<string | null>(null)
  const { user } = useAuth()

  const methods: { id: PaymentMethod; label: string; icon: any; color: string }[] = [
    { id: 'cash', label: 'نقدي', icon: Banknote, color: '#22C55E' },
    { id: 'card', label: 'بطاقة', icon: CreditCard, color: '#3B82F6' },
    { id: 'wallet', label: 'محفظة', icon: Wallet, color: '#F59E0B' },
    { id: 'loyalty', label: 'نقاط', icon: Gift, color: '#EC4899' },
  ]

  const handlePayment = async () => {
    setIsProcessing(true)
    setError(null)
    try {
      const orderPayload = {
        type: orderType,
        tableId: table?.id || undefined,
        tableNumber: table?.number || undefined,
        items: cart.items.map((item) => ({
          id: item.id,
          menuItemId: item.menuItemId,
          name: item.name,
          nameAr: item.nameAr,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          totalPrice: item.totalPrice,
          modifiers: item.modifiers,
          notes: item.notes,
          status: 'pending',
          prepTime: item.prepTime,
        })),
        subtotal: cart.subtotal,
        tax: cart.tax,
        discount: cart.discount,
        serviceCharge: 0,
        total: cart.total,
        paymentMethod,
        paymentStatus: 'paid',
        status: 'pending',
        notes: '',
        source: 'pos',
        cashierId: user?.id,
        cashierName: user?.name,
      }
      const order = await apiPost<Order>('/orders', orderPayload)
      setCreatedOrder(order)
      setIsProcessing(false)
      setShowSuccess(true)
      setTimeout(() => {
        onComplete()
      }, 2000)
    } catch (err: any) {
      setIsProcessing(false)
      setError(err?.response?.data?.error?.message || err?.message || 'تعذر إنشاء الطلب')
    }
  }

  if (showSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center h-96"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
          className="w-24 h-24 rounded-full bg-success/20 flex items-center justify-center mb-6"
        >
          <Check className="w-12 h-12 text-success" />
        </motion.div>
        <h2 className="font-heading font-bold text-2xl text-text-primary">تم الدفع بنجاح!</h2>
        <p className="text-text-muted mt-2">رقم الطلب: #{createdOrder?.orderNumber}</p>
        <div className="mt-4 p-4 bg-surface-100 rounded-xl">
          <p className="text-text-primary font-bold text-xl text-center">{cart.total.toFixed(2)} ر.س</p>
        </div>
      </motion.div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-heading font-bold text-lg text-text-primary">الدفع</h3>
        <button onClick={onCancel} className="text-text-muted hover:text-text-primary transition-colors flex items-center gap-1 text-sm">
          <ArrowRight className="w-4 h-4" />
          رجوع
        </button>
      </div>

      {/* Order Summary */}
      <div className="bg-surface-100 rounded-2xl p-4 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-text-secondary">المجموع الفرعي</span>
          <span className="text-text-primary">{cart.subtotal.toFixed(2)} ر.س</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-text-secondary">الضريبة (15%)</span>
          <span className="text-text-primary">{cart.tax.toFixed(2)} ر.س</span>
        </div>
        <div className="flex justify-between text-lg font-bold pt-2 border-t border-border">
          <span className="text-text-primary">الإجمالي</span>
          <span className="text-primary-400">{cart.total.toFixed(2)} ر.س</span>
        </div>
      </div>

      {/* Payment Methods */}
      <div>
        <label className="text-text-secondary text-sm font-medium mb-3 block">طريقة الدفع</label>
        <div className="grid grid-cols-2 gap-3">
          {methods.map((method) => {
            const Icon = method.icon
            const isActive = paymentMethod === method.id
            return (
              <motion.button
                key={method.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setPaymentMethod(method.id)}
                className={`
                  flex items-center gap-3 p-4 rounded-xl border-2 transition-all text-right
                  ${isActive
                    ? 'border-primary-500 bg-primary-500/10'
                    : 'border-border bg-bg-card hover:border-primary-500/30'
                  }
                `}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${method.color}15` }}>
                  <Icon className="w-5 h-5" style={{ color: method.color }} />
                </div>
                <span className="font-medium text-text-primary">{method.label}</span>
                {isActive && <Check className="w-5 h-5 text-primary-500 mr-auto" />}
              </motion.button>
            )
          })}
        </div>
      </div>

      {error && (
        <div className="bg-error/10 text-error text-sm rounded-xl p-3">{error}</div>
      )}

      {/* Pay Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handlePayment}
        disabled={isProcessing || cart.items.length === 0}
        className="w-full bg-primary-500 hover:bg-primary-600 disabled:bg-primary-500/50 text-white font-bold py-4 rounded-xl transition-colors flex items-center justify-center gap-2"
      >
        {isProcessing ? (
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          <>
            <Receipt className="w-5 h-5" />
            تأكيد الدفع - {cart.total.toFixed(2)} ر.س
          </>
        )}
      </motion.button>
    </div>
  )
}
