import { Router } from 'express'
import { categories, menuItems } from '../data/store'

const router = Router()

router.get('/categories', (req, res) => {
  res.json({ success: true, data: categories })
})

router.get('/', (req, res) => {
  res.json({ success: true, data: menuItems })
})

router.post('/', (req, res) => {
  const item = { id: `item-${Date.now()}`, isAvailable: true, isPopular: false, isNew: true, ...req.body }
  menuItems.push(item)
  res.json({ success: true, data: item, message: 'Created' })
})

router.get('/:id', (req, res) => {
  const item = menuItems.find(i => i.id === req.params.id)
  if (!item) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Item not found' } })
  res.json({ success: true, data: item })
})

router.put('/:id', (req, res) => {
  const idx = menuItems.findIndex(i => i.id === req.params.id)
  if (idx === -1) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Item not found' } })
  menuItems[idx] = { ...menuItems[idx], ...req.body }
  res.json({ success: true, data: menuItems[idx], message: 'Updated' })
})

router.delete('/:id', (req, res) => {
  const idx = menuItems.findIndex(i => i.id === req.params.id)
  if (idx === -1) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Item not found' } })
  menuItems.splice(idx, 1)
  res.json({ success: true, message: 'Deleted' })
})

export { router as menuRouter }
