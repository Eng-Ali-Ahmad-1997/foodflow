import { Router } from 'express'
import { dashboardSummary, orders, inventoryItems } from '../data/store'

const router = Router()

router.get('/dashboard', (req, res) => {
  res.json({ success: true, data: dashboardSummary() })
})

router.get('/', (req, res) => {
  res.json({ success: true, data: dashboardSummary() })
})

router.get('/sales', (req, res) => {
  const hourly = Array.from({ length: 12 }, (_, i) => {
    const hour = 9 + i
    const hourOrders = orders.filter(o => new Date(o.createdAt).getHours() === hour)
    return { hour, orders: hourOrders.length, revenue: hourOrders.reduce((s, o) => s + o.total, 0) }
  })
  res.json({ success: true, data: { hourly, orders } })
})

router.get('/inventory', (req, res) => {
  res.json({ success: true, data: inventoryItems })
})

router.get('/:id', (req, res) => {
  res.json({ success: true, data: dashboardSummary() })
})

export { router as reportRouter }
