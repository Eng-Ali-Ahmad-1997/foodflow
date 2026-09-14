import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { useCart } from '@/contexts/CartContext'
import { ModifierModal } from './ModifierModal'
import { apiGet } from '@/lib/api'
import type { MenuItem, SelectedModifier } from '@/types'
import { Plus, Clock, Flame } from 'lucide-react'

interface MenuGridProps {
  category: string
  searchQuery: string
  onAddToCart: (item: MenuItem) => void
}

export function MenuGrid({ category, searchQuery, onAddToCart }: MenuGridProps) {
  const { addItem } = useCart()
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null)
  const [items, setItems] = useState<MenuItem[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    apiGet<MenuItem[]>('/menu').then(setItems).finally(() => setIsLoading(false))
  }, [])

  const filteredItems = items.filter(item => {
    const matchesCategory = category === 'all' || item.categoryId === category
    const matchesSearch = !searchQuery ||
      item.nameAr.includes(searchQuery) ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch && item.isAvailable
  })

  const handleAddItem = (item: MenuItem, modifiers: SelectedModifier[], notes: string) => {
    addItem(item, 1, modifiers, notes)
    setSelectedItem(null)
    onAddToCart(item)
  }

  if (isLoading) {
    return <div className="flex items-center justify-center h-40 text-text-muted">جاري تحميل الأصناف...</div>
  }

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            whileTap={{ scale: 0.98 }}
            className="group relative bg-bg-card rounded-2xl overflow-hidden border border-border hover:border-primary-500/30 transition-all cursor-pointer"
            onClick={() => setSelectedItem(item)}
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={item.image}
                alt={item.nameAr}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-card via-transparent to-transparent" />

              <div className="absolute top-2 right-2 flex flex-col gap-1">
                {item.isPopular && (
                  <span className="bg-primary-500/90 text-white text-xs font-bold px-2 py-1 rounded-lg flex items-center gap-1">
                    <Flame className="w-3 h-3" />
                    الأكثر مبيعاً
                  </span>
                )}
                {item.isNew && (
                  <span className="bg-success/90 text-white text-xs font-bold px-2 py-1 rounded-lg">
                    جديد
                  </span>
                )}
              </div>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute bottom-2 left-2 w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={(e) => {
                  e.stopPropagation()
                  handleAddItem(item, [], '')
                }}
              >
                <Plus className="w-5 h-5 text-white" />
              </motion.button>
            </div>

            <div className="p-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <h3 className="font-heading font-bold text-text-primary text-sm truncate">{item.nameAr}</h3>
                  <p className="text-text-muted text-xs mt-0.5 line-clamp-1">{item.descriptionAr}</p>
                </div>
                <span className="font-bold text-primary-400 text-lg whitespace-nowrap">{item.price} ر.س</span>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <span className="flex items-center gap-1 text-text-muted text-xs">
                  <Clock className="w-3 h-3" />
                  {item.prepTime} دقيقة
                </span>
                {item.calories && (
                  <span className="text-text-muted text-xs">{item.calories} سعرة</span>
                )}
              </div>
            </div>
          </motion.div>
        ))}
        {filteredItems.length === 0 && (
          <div className="col-span-full text-center text-text-muted py-10">لا توجد أصناف مطابقة</div>
        )}
      </div>

      <AnimatePresence>
        {selectedItem && (
          <ModifierModal
            item={selectedItem}
            onClose={() => setSelectedItem(null)}
            onAdd={handleAddItem}
          />
        )}
      </AnimatePresence>
    </>
  )
}
