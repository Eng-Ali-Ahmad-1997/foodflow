import { Router } from 'express'
import { loyaltyMembers } from '../data/store'

const router = Router()

router.get('/', (req, res) => {
  res.json({ success: true, data: loyaltyMembers })
})

router.post('/', (req, res) => {
  const member = { id: `mem-${Date.now()}`, points: 0, tier: 'bronze', totalSpent: 0, totalOrders: 0, lastVisit: new Date().toISOString(), ...req.body }
  loyaltyMembers.push(member)
  res.json({ success: true, data: member, message: 'Created' })
})

router.get('/:id', (req, res) => {
  const member = loyaltyMembers.find(m => m.id === req.params.id)
  if (!member) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Member not found' } })
  res.json({ success: true, data: member })
})

router.put('/:id', (req, res) => {
  const idx = loyaltyMembers.findIndex(m => m.id === req.params.id)
  if (idx === -1) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Member not found' } })
  loyaltyMembers[idx] = { ...loyaltyMembers[idx], ...req.body }
  res.json({ success: true, data: loyaltyMembers[idx], message: 'Updated' })
})

router.delete('/:id', (req, res) => {
  const idx = loyaltyMembers.findIndex(m => m.id === req.params.id)
  if (idx === -1) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Member not found' } })
  loyaltyMembers.splice(idx, 1)
  res.json({ success: true, message: 'Deleted' })
})

export { router as loyaltyRouter }
