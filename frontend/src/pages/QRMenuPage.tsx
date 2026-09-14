import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { Clock } from 'lucide-react'
import { apiGet } from '@/lib/api'
import type { MenuItem, Category } from '@/types'

export default function QRMenuPage() {
  const { tableId } = useParams()
  const [items, setItems] = useState<MenuItem[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    Promise.all([apiGet<MenuItem[]>('/menu'), apiGet<Category[]>('/menu/categories')])
      .then(([m, c]) => { setItems(m); setCategories(c) })
      .finally(() => setIsLoading(false))
  }, [])

  if (isLoading) return <div className="min-h-screen flex items-center justify-center bg-bg-primary text-text-muted">جاري تحميل القائمة...</div>

  return (
    <div className="min-h-screen bg-bg-primary p-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center py-6">
          <h1 className="font-heading font-bold text-3xl text-text-primary">قائمة FoodFlow</h1>
          {tableId && <p className="text-text-muted text-sm mt-1">طاولة رقم {tableId}</p>}
        </div>

        {categories.map((cat) => {
          const catItems = items.filter((i) => i.categoryId === cat.id)
          if (catItems.length === 0) return null
          return (
            <div key={cat.id} className="mb-6">
              <h2 className="font-heading font-bold text-lg text-text-primary flex items-center gap-2 mb-3">
                <span>{cat.icon}</span>{cat.nameAr}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {catItems.map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03 }}
                    className="bg-bg-card rounded-2xl border border-border overflow-hidden flex"
                  >
                    <img src={item.image} alt={item.nameAr} className="w-24 h-24 object-cover" />
                    <div className="p-3 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-medium text-text-primary text-sm">{item.nameAr}</h3>
                        <span className="font-bold text-primary-400 text-sm whitespace-nowrap">{item.price} ر.س</span>
                      </div>
                      <p className="text-text-muted text-xs mt-1 line-clamp-2">{item.descriptionAr}</p>
                      <span className="flex items-center gap-1 text-text-muted text-xs mt-1">
                        <Clock className="w-3 h-3" /> {item.prepTime} دقيقة
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
