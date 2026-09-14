import { Router } from 'express'
import { inventoryItems } from '../data/store'

const router = Router()

router.get('/', (req, res) => {
  const data = inventoryItems.map(i => ({ ...i, isLow: i.currentStock <= i.reorderPoint }))
  res.json({ success: true, data })
})

router.post('/', (req, res) => {
  const item = { id: `inv-${Date.now()}`, ...req.body }
  inventoryItems.push(item)
  res.json({ success: true, data: item, message: 'Created' })
})

router.get('/:id', (req, res) => {
  const item = inventoryItems.find(i => i.id === req.params.id)
  if (!item) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Item not found' } })
  res.json({ success: true, data: item })
})

router.put('/:id', (req, res) => {
  const idx = inventoryItems.findIndex(i => i.id === req.params.id)
  if (idx === -1) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Item not found' } })
  inventoryItems[idx] = { ...inventoryItems[idx], ...req.body }
  const io = req.app.get('io')
  if (inventoryItems[idx].currentStock <= inventoryItems[idx].reorderPoint) {
    io?.emit('inventory:alert', { itemId: inventoryItems[idx].id, name: inventoryItems[idx].name, currentStock: inventoryItems[idx].currentStock })
  }
  res.json({ success: true, data: inventoryItems[idx], message: 'Updated' })
})

router.delete('/:id', (req, res) => {
  const idx = inventoryItems.findIndex(i => i.id === req.params.id)
  if (idx === -1) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Item not found' } })
  inventoryItems.splice(idx, 1)
  res.json({ success: true, message: 'Deleted' })
})

export { router as inventoryRouter }
