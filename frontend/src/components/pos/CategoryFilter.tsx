import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { apiGet } from '@/lib/api'
import type { Category } from '@/types'

interface CategoryFilterProps {
  selected: string
  onSelect: (id: string) => void
}

export function CategoryFilter({ selected, onSelect }: CategoryFilterProps) {
  const [categories, setCategories] = useState<Category[]>([])

  useEffect(() => {
    apiGet<Category[]>('/menu/categories').then(setCategories).catch(() => setCategories([]))
  }, [])

  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => onSelect('all')}
        className={`
          flex-shrink-0 px-4 py-2.5 rounded-xl text-sm font-medium transition-all
          ${selected === 'all'
            ? 'bg-primary-500 text-white shadow-glow'
            : 'bg-surface-100 text-text-secondary hover:bg-surface-200'
          }
        `}
      >
        الكل
      </motion.button>
      {categories.map((cat) => (
        <motion.button
          key={cat.id}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelect(cat.id)}
          className={`
            flex-shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all
            ${selected === cat.id
              ? 'text-white shadow-glow'
              : 'bg-surface-100 text-text-secondary hover:bg-surface-200'
            }
          `}
          style={selected === cat.id ? { backgroundColor: cat.color } : {}}
        >
          <span>{cat.icon}</span>
          <span>{cat.nameAr}</span>
        </motion.button>
      ))}
    </div>
  )
}
