import { useEffect, useState } from 'react'
import { Sparkles } from 'lucide-react'
import { apiGet } from '@/lib/api'
import { useCart } from '@/contexts/CartContext'
import type { MenuItem } from '@/types'

export function AIRecommendations() {
  const [items, setItems] = useState<MenuItem[]>([])
  const { addItem } = useCart()

  useEffect(() => {
    apiGet<MenuItem[]>('/menu')
      .then((data) => setItems(data.filter((i) => i.isPopular && i.isAvailable).slice(0, 4)))
      .catch(() => setItems([]))
  }, [])

  if (items.length === 0) return null

  return (
    <div className="mt-3 pt-3 border-t border-border">
      <h3 className="text-text-muted text-xs font-medium mb-2 flex items-center gap-1">
        <Sparkles className="w-3.5 h-3.5 text-primary-500" /> مقترحات شائعة
      </h3>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => addItem(item, 1, [], '')}
            className="flex-shrink-0 bg-surface-100 hover:bg-surface-200 rounded-xl px-3 py-2 text-xs text-text-primary transition-colors"
          >
            {item.nameAr} · {item.price} ر.س
          </button>
        ))}
      </div>
    </div>
  )
}
