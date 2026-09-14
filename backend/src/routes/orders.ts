import { Router } from 'express'
import { orders, createOrder } from '../data/store'

const router = Router()

router.get('/', (req, res) => {
  const { status, type } = req.query
  let result = orders
  if (status) result = result.filter(o => o.status === status)
  if (type) result = result.filter(o => o.type === type)
  res.json({ success: true, data: result })
})

router.post('/', (req, res) => {
  const order = createOrder(req.body)
  const io = req.app.get('io')
  io?.emit('order:new', order)
  res.json({ success: true, data: order, message: 'Created' })
})

router.get('/:id', (req, res) => {
  const order = orders.find(o => o.id === req.params.id)
  if (!order) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Order not found' } })
  res.json({ success: true, data: order })
})

router.put('/:id', (req, res) => {
  const idx = orders.findIndex(o => o.id === req.params.id)
  if (idx === -1) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Order not found' } })
  orders[idx] = { ...orders[idx], ...req.body, updatedAt: new Date().toISOString() }
  const io = req.app.get('io')
  io?.emit('order:update', orders[idx])
  if (orders[idx].status === 'ready') io?.emit('order:ready', orders[idx])
  res.json({ success: true, data: orders[idx], message: 'Updated' })
})

router.delete('/:id', (req, res) => {
  const idx = orders.findIndex(o => o.id === req.params.id)
  if (idx === -1) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Order not found' } })
  orders.splice(idx, 1)
  res.json({ success: true, message: 'Deleted' })
})

export { router as orderRouter }
