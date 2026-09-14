import { Router } from 'express'
import { notifications } from '../data/store'

const router = Router()

router.get('/', (req, res) => {
  res.json({ success: true, data: notifications })
})

router.post('/', (req, res) => {
  const notif = { id: `ntf-${Date.now()}`, read: false, createdAt: new Date().toISOString(), ...req.body }
  notifications.unshift(notif)
  const io = req.app.get('io')
  io?.emit('notification', notif)
  res.json({ success: true, data: notif, message: 'Created' })
})

router.get('/:id', (req, res) => {
  const notif = notifications.find(n => n.id === req.params.id)
  if (!notif) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Notification not found' } })
  res.json({ success: true, data: notif })
})

router.put('/:id', (req, res) => {
  const idx = notifications.findIndex(n => n.id === req.params.id)
  if (idx === -1) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Notification not found' } })
  notifications[idx] = { ...notifications[idx], ...req.body }
  res.json({ success: true, data: notifications[idx], message: 'Updated' })
})

router.delete('/:id', (req, res) => {
  const idx = notifications.findIndex(n => n.id === req.params.id)
  if (idx === -1) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Notification not found' } })
  notifications.splice(idx, 1)
  res.json({ success: true, message: 'Deleted' })
})

export { router as notificationRouter }
