import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

const router = Router()

// Demo users (in production, use database)
const users = [
  { id: '1', email: 'manager@foodflow.app', password: 'manager123', name: 'أحمد المدير', role: 'manager' },
  { id: '2', email: 'cashier@foodflow.app', password: 'cashier123', name: 'فاطمة الكاشير', role: 'cashier' },
  { id: '3', email: 'chef@foodflow.app', password: 'chef123', name: 'محمد الطباخ', role: 'chef' },
  { id: '4', email: 'owner@foodflow.app', password: 'owner123', name: 'المالك', role: 'owner' },
]

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    const user = users.find(u => u.email === email)

    if (!user || user.password !== password) {
      return res.status(401).json({
        success: false,
        error: { code: 'INVALID_CREDENTIALS', message: 'بيانات الدخول غير صحيحة' }
      })
    }

    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'foodflow-secret-key',
      { expiresIn: '24h' }
    )

    res.json({
      success: true,
      data: {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
        token,
      }
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: { code: 'SERVER_ERROR', message: 'حدث خطأ في الخادم' }
    })
  }
})

router.post('/register', async (req, res) => {
  // Registration logic here
  res.json({ success: true, message: 'تم إنشاء الحساب بنجاح' })
})

router.get('/me', (req, res) => {
  // Get current user logic
  res.json({ success: true, data: { user: null } })
})

export { router as authRouter }
