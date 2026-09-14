import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { Search, Star, Sparkles, Clock } from 'lucide-react'
import { apiGet } from '@/lib/api'
import type { MenuItem, Category } from '@/types'

export default function MenuPage() {
  const [items, setItems] = useState<MenuItem[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [search, setSearch] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true
    Promise.all([apiGet<MenuItem[]>('/menu'), apiGet<Category[]>('/menu/categories')])
      .then(([menuData, catData]) => {
        if (!mounted) return
        setItems(menuData)
        setCategories(catData)
      })
      .catch((err) => mounted && setError(err.message))
      .finally(() => mounted && setIsLoading(false))
    return () => { mounted = false }
  }, [])

  const filtered = items.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.categoryId === selectedCategory
    const matchesSearch = !search || item.nameAr.includes(search) || item.name.toLowerCase().includes(search.toLowerCase())
    return matchesCategory && matchesSearch
  })

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-[60vh] text-text-muted">جاري تحميل القائمة...</div>
  }

  if (error) {
    return <div className="flex items-center justify-center min-h-[60vh] text-error">تعذر تحميل القائمة: {error}</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading font-bold text-2xl text-text-primary">القائمة</h1>
          <p className="text-text-muted text-sm mt-1">{items.length} صنف في {categories.length} تصنيفات</p>
        </div>
        <div className="relative">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ابحث..."
            className="bg-surface-100 border border-border rounded-xl pr-9 pl-4 py-2.5 text-sm text-text-primary outline-none focus:border-primary-500/50"
          />
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium ${selectedCategory === 'all' ? 'bg-primary-500 text-white' : 'bg-surface-100 text-text-secondary'}`}
        >
          الكل
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium ${selectedCategory === cat.id ? 'text-white' : 'bg-surface-100 text-text-secondary'}`}
            style={selectedCategory === cat.id ? { backgroundColor: cat.color } : {}}
          >
            <span>{cat.icon}</span>{cat.nameAr}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            className="bg-bg-card rounded-2xl overflow-hidden border border-border"
          >
            <div className="relative aspect-[4/3]">
              <img src={item.image} alt={item.nameAr} className="w-full h-full object-cover" loading="lazy" />
              <div className="absolute top-2 right-2 flex gap-1">
                {item.isPopular && (
                  <span className="bg-primary-500/90 text-white text-xs font-bold px-2 py-1 rounded-lg flex items-center gap-1">
                    <Star className="w-3 h-3" /> شائع
                  </span>
                )}
                {item.isNew && <span className="bg-success/90 text-white text-xs font-bold px-2 py-1 rounded-lg flex items-center gap-1"><Sparkles className="w-3 h-3" />جديد</span>}
                {!item.isAvailable && <span className="bg-error/90 text-white text-xs font-bold px-2 py-1 rounded-lg">نفذ</span>}
              </div>
            </div>
            <div className="p-3">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-heading font-bold text-text-primary text-sm truncate">{item.nameAr}</h3>
                <span className="font-bold text-primary-400 text-sm whitespace-nowrap">{item.price} ر.س</span>
              </div>
              <p className="text-text-muted text-xs mt-1 line-clamp-1">{item.descriptionAr}</p>
              <span className="flex items-center gap-1 text-text-muted text-xs mt-2">
                <Clock className="w-3 h-3" /> {item.prepTime} دقيقة · تكلفة {item.cost} ر.س
              </span>
            </div>
          </motion.div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full text-center text-text-muted py-10">لا توجد أصناف مطابقة</div>
        )}
      </div>
    </div>
  )
}
