import { Router } from 'express'
import { tables } from '../data/store'

const router = Router()

router.get('/', (req, res) => {
  res.json({ success: true, data: tables })
})

router.post('/', (req, res) => {
  const table = { id: `t-${Date.now()}`, status: 'empty', ...req.body }
  tables.push(table)
  res.json({ success: true, data: table, message: 'Created' })
})

router.get('/:id', (req, res) => {
  const table = tables.find(t => t.id === req.params.id)
  if (!table) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Table not found' } })
  res.json({ success: true, data: table })
})

router.put('/:id', (req, res) => {
  const idx = tables.findIndex(t => t.id === req.params.id)
  if (idx === -1) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Table not found' } })
  tables[idx] = { ...tables[idx], ...req.body }
  const io = req.app.get('io')
  io?.emit('table:update', tables[idx])
  res.json({ success: true, data: tables[idx], message: 'Updated' })
})

router.delete('/:id', (req, res) => {
  const idx = tables.findIndex(t => t.id === req.params.id)
  if (idx === -1) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Table not found' } })
  tables.splice(idx, 1)
  res.json({ success: true, message: 'Deleted' })
})

export { router as tableRouter }
