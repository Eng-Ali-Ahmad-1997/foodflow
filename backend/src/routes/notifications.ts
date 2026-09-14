import { Router } from 'express'

const router = Router()

// notifications routes
router.get('/', (req, res) => {
  res.json({ success: true, data: [], message: 'notifications endpoint' })
})

router.post('/', (req, res) => {
  res.json({ success: true, message: 'Created' })
})

router.get('/:id', (req, res) => {
  res.json({ success: true, data: { id: req.params.id } })
})

router.put('/:id', (req, res) => {
  res.json({ success: true, message: 'Updated' })
})

router.delete('/:id', (req, res) => {
  res.json({ success: true, message: 'Deleted' })
})

export { router as notificationRouter }
