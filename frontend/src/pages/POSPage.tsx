import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { useCart } from '@/contexts/CartContext'
import { useAuth } from '@/contexts/AuthContext'
import { MenuGrid } from '@/components/pos/MenuGrid'
import { CategoryFilter } from '@/components/pos/CategoryFilter'
import { QuickActions } from '@/components/pos/QuickActions'
import { OrderSummary } from '@/components/pos/OrderSummary'
import { PaymentModal } from '@/components/pos/PaymentModal'
import { TableSelector } from '@/components/pos/TableSelector'
import { OrderTypeSelector } from '@/components/pos/OrderTypeSelector'
import { RecentOrders } from '@/components/pos/RecentOrders'
import { AIRecommendations } from '@/components/pos/AIRecommendations'
import type { OrderType, Table, MenuItem } from '@/types'
import { ShoppingCart, ChevronLeft } from 'lucide-react'

type POSStep = 'items' | 'table' | 'payment';

export default function POSPage() {
  const [step, setStep] = useState<POSStep>('items')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [orderType, setOrderType] = useState<OrderType>('dine-in')
  const [selectedTable, setSelectedTable] = useState<Table | null>(null)
  const [showPayment, setShowPayment] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const { cart, clearCart } = useCart()
  const { user } = useAuth()

  const handleAddToCart = useCallback((item: MenuItem) => {
    // This will be handled by the item card component
    window.vibrate?.(10)
  }, [])

  const handleProceedToTable = () => {
    if (cart.items.length === 0) return
    setStep('table')
  }

  const handleTableSelected = (table: Table) => {
    setSelectedTable(table)
    setStep('payment')
  }

  const handlePaymentComplete = () => {
    clearCart()
    setStep('items')
    setSelectedTable(null)
    setShowPayment(false)
    // Show success toast
  }

  const handleCancel = () => {
    if (step === 'table') {
      setStep('items')
    } else if (step === 'payment') {
      setStep('table')
    }
  }

  return (
    <div className="h-[calc(100vh-var(--spacing-header)-2rem)] flex gap-6">
      {/* Left Panel - Menu & Items */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header Actions */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="font-heading font-bold text-2xl text-text-primary">نقاط البيع</h1>
            <p className="text-text-muted text-sm">أضف الطلبات واتمم الدفع بسرعة</p>
          </div>
          <OrderTypeSelector value={orderType} onChange={setOrderType} />
        </div>

        {/* Step Indicator */}
        <div className="flex items-center gap-2 mb-4">
          {[
            { id: 'items' as POSStep, label: 'اختيار الأصناف' },
            { id: 'table' as POSStep, label: 'اختيار الطاولة' },
            { id: 'payment' as POSStep, label: 'الدفع' },
          ].map((s, i) => (
            <div key={s.id} className="flex items-center gap-2">
              <div className={`
                flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all
                ${step === s.id 
                  ? 'bg-primary-500 text-white shadow-glow' 
                  : step === 'payment' && s.id === 'table' || step === 'table' && s.id === 'items'
                    ? 'bg-primary-500/20 text-primary-400'
                    : 'bg-surface-100 text-text-muted'
                }
              `}>
                <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold">
                  {i + 1}
                </span>
                {s.label}
              </div>
              {i < 2 && <ChevronLeft className="w-4 h-4 text-text-muted" />}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <AnimatePresence mode="wait">
          {step === 'items' && (
            <motion.div
              key="items"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-1 flex flex-col min-h-0"
            >
              {/* Search & Filter */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex-1 relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="ابحث عن صنف..."
                    className="w-full bg-surface-100 border border-border rounded-xl px-4 py-3 pr-10 text-text-primary placeholder:text-text-muted outline-none focus:border-primary-500/50 transition-colors"
                  />
                  <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <QuickActions />
              </div>

              <CategoryFilter
                selected={selectedCategory}
                onSelect={setSelectedCategory}
              />

              {/* Menu Grid */}
              <div className="flex-1 overflow-y-auto mt-4 -mx-2 px-2">
                <MenuGrid
                  category={selectedCategory}
                  searchQuery={searchQuery}
                  onAddToCart={handleAddToCart}
                />
              </div>

              {/* AI Recommendations */}
              <AIRecommendations />
            </motion.div>
          )}

          {step === 'table' && (
            <motion.div
              key="table"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-1"
            >
              <TableSelector
                orderType={orderType}
                onSelect={handleTableSelected}
                onCancel={handleCancel}
              />
            </motion.div>
          )}

          {step === 'payment' && (
            <motion.div
              key="payment"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-1"
            >
              <PaymentModal
                cart={cart}
                table={selectedTable}
                orderType={orderType}
                onComplete={handlePaymentComplete}
                onCancel={handleCancel}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Right Panel - Cart Summary */}
      <div className="w-[380px] flex-shrink-0 hidden xl:block">
        <OrderSummary
          cart={cart}
          step={step}
          onProceed={handleProceedToTable}
          onCheckout={() => setShowPayment(true)}
        />
      </div>

      {/* Mobile Cart Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="xl:hidden fixed bottom-6 left-6 z-40 bg-primary-500 text-white p-4 rounded-2xl shadow-glow"
        onClick={() => setShowPayment(true)}
      >
        <ShoppingCart className="w-6 h-6" />
        {cart.itemCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-error text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
            {cart.itemCount}
          </span>
        )}
      </motion.button>
    </div>
  )
}
