import { useState } from 'react'
import { motion } from 'motion/react'
import { useCart } from '@/contexts/CartContext'
import { ModifierModal } from './ModifierModal'
import type { MenuItem, Category } from '@/types'
import { Plus, Clock, Flame } from 'lucide-react'

// Demo data
const demoCategories: Category[] = [
  { id: '1', name: 'المقبلات', nameAr: 'المقبلات', icon: '🥗', color: '#22C55E', sortOrder: 1, isActive: true, itemCount: 8 },
  { id: '2', name: 'الأطباق الرئيسية', nameAr: 'الأطباق الرئيسية', icon: '🍖', color: '#FF6B35', sortOrder: 2, isActive: true, itemCount: 12 },
  { id: '3', name: 'البيتزا', nameAr: 'البيتزا', icon: '🍕', color: '#F59E0B', sortOrder: 3, isActive: true, itemCount: 6 },
  { id: '4', name: 'المشروبات', nameAr: 'المشروبات', icon: '🥤', color: '#3B82F6', sortOrder: 4, isActive: true, itemCount: 10 },
  { id: '5', name: 'الحلويات', nameAr: 'الحلويات', icon: '🍰', color: '#EC4899', sortOrder: 5, isActive: true, itemCount: 5 },
]

const demoItems: MenuItem[] = [
  {
    id: '1', name: 'حمص', nameAr: 'حمص', description: 'حمص كريمي مع زيت زيتون', descriptionAr: 'حمص كريمي مع زيت زيتون',
    price: 18, cost: 5, categoryId: '1',
    image: 'https://images.unsplash.com/photo-1637949385162-e416fb15b2ce?w=400&h=300&fit=crop',
    images: [],
    ingredients: [], modifiers: [], tags: ['vegetarian'], isAvailable: true, isPopular: true, isNew: false,
    prepTime: 5, calories: 180, allergens: [], options: [],
  },
  {
    id: '2', name: 'متبل', nameAr: 'متبل', description: 'باذنجان مشوي مع طحينة', descriptionAr: 'باذنجان مشوي مع طحينة',
    price: 20, cost: 6, categoryId: '1',
    image: 'https://images.unsplash.com/photo-1541529086526-db283c563270?w=400&h=300&fit=crop',
    images: [],
    ingredients: [], modifiers: [], tags: ['vegetarian'], isAvailable: true, isPopular: false, isNew: false,
    prepTime: 7, calories: 150, allergens: [], options: [],
  },
  {
    id: '3', name: 'كباب مشوي', nameAr: 'كباب مشوي', description: 'كباب لحم غنم مشوي على الفحم', descriptionAr: 'كباب لحم غنم مشوي على الفحم',
    price: 65, cost: 25, categoryId: '2',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop',
    images: [],
    ingredients: [], modifiers: [], tags: ['grilled', 'popular'], isAvailable: true, isPopular: true, isNew: false,
    prepTime: 15, calories: 450, allergens: [], options: [],
  },
  {
    id: '4', name: 'دجاج مشوي', nameAr: 'دجاج مشوي', description: 'نصف دجاجة مشوية مع بهارات خاصة', descriptionAr: 'نصف دجاجة مشوية مع بهارات خاصة',
    price: 55, cost: 20, categoryId: '2',
    image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&h=300&fit=crop',
    images: [],
    ingredients: [], modifiers: [], tags: ['grilled'], isAvailable: true, isPopular: true, isNew: false,
    prepTime: 20, calories: 380, allergens: [], options: [],
  },
  {
    id: '5', name: 'بيتزا مارغريتا', nameAr: 'بيتزا مارغريتا', description: 'صلصة طماطم، موزاريلا، ريحان', descriptionAr: 'صلصة طماطم، موزاريلا، ريحان',
    price: 45, cost: 12, categoryId: '3',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop',
    images: [],
    ingredients: [], modifiers: [], tags: ['vegetarian'], isAvailable: true, isPopular: false, isNew: false,
    prepTime: 12, calories: 320, allergens: ['gluten', 'dairy'], options: [],
  },
  {
    id: '6', name: 'بيتزا ببروني', nameAr: 'بيتزا ببروني', description: 'ببروني حار، موزاريلا، فلفل', descriptionAr: 'ببروني حار، موزاريلا، فلفل',
    price: 55, cost: 18, categoryId: '3',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop',
    images: [],
    ingredients: [], modifiers: [], tags: ['spicy'], isAvailable: true, isPopular: true, isNew: true,
    prepTime: 15, calories: 400, allergens: ['gluten', 'dairy'], options: [],
  },
  {
    id: '7', name: 'عصير برتقال طازج', nameAr: 'عصير برتقال طازج', description: 'عصير برتقال طبيعي 100%', descriptionAr: 'عصير برتقال طبيعي 100%',
    price: 15, cost: 4, categoryId: '4',
    image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=400&h=300&fit=crop',
    images: [],
    ingredients: [], modifiers: [], tags: ['fresh'], isAvailable: true, isPopular: false, isNew: false,
    prepTime: 3, calories: 120, allergens: [], options: [],
  },
  {
    id: '8', name: 'موهيتو', nameAr: 'موهيتو', description: 'نعناع، ليمون، سودا', descriptionAr: 'نعناع، ليمون، سودا',
    price: 22, cost: 6, categoryId: '4',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400&h=300&fit=crop',
    images: [],
    ingredients: [], modifiers: [], tags: ['refreshing'], isAvailable: true, isPopular: true, isNew: false,
    prepTime: 4, calories: 80, allergens: [], options: [],
  },
  {
    id: '9', name: 'كنافة', nameAr: 'كنافة', description: 'كنافة نابلسية بالجبن والقطر', descriptionAr: 'كنافة نابلسية بالجبن والقطر',
    price: 30, cost: 10, categoryId: '5',
    image: 'https://images.unsplash.com/photo-1579372786545-d24232daf58c?w=400&h=300&fit=crop',
    images: [],
    ingredients: [], modifiers: [], tags: ['sweet'], isAvailable: true, isPopular: true, isNew: false,
    prepTime: 10, calories: 350, allergens: ['dairy', 'gluten'], options: [],
  },
]

interface MenuGridProps {
  category: string
  searchQuery: string
  onAddToCart: (item: MenuItem) => void
}

export function MenuGrid({ category, searchQuery, onAddToCart }: MenuGridProps) {
  const { addItem } = useCart()
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null)

  const filteredItems = demoItems.filter(item => {
    const matchesCategory = category === 'all' || item.categoryId === category
    const matchesSearch = !searchQuery || 
      item.nameAr.includes(searchQuery) || 
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch && item.isAvailable
  })

  const handleAddItem = (item: MenuItem, modifiers: any[], notes: string) => {
    addItem(item, 1, modifiers, notes)
    setSelectedItem(null)
    onAddToCart(item)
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
            {/* Image */}
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={item.image}
                alt={item.nameAr}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-card via-transparent to-transparent" />

              {/* Badges */}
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

              {/* Quick Add Button */}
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

            {/* Content */}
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
      </div>

      {/* Modifier Modal */}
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

export { demoCategories }
