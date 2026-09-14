import { useState } from 'react'
import { motion } from 'motion/react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { ChefHat, Eye, EyeOff, Lock, Mail } from 'lucide-react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      await login(email, password)
      navigate('/')
    } catch (err: any) {
      setError(err.message || 'حدث خطأ أثناء تسجيل الدخول')
    } finally {
      setIsLoading(false)
    }
  }

  const demoAccounts = [
    { role: 'مدير', email: 'manager@foodflow.app', password: 'manager123', color: '#FF6B35' },
    { role: 'كاشير', email: 'cashier@foodflow.app', password: 'cashier123', color: '#22C55E' },
    { role: 'طباخ', email: 'chef@foodflow.app', password: 'chef123', color: '#3B82F6' },
    { role: 'مالك', email: 'owner@foodflow.app', password: 'owner123', color: '#F59E0B' },
  ]

  const fillDemo = (email: string, password: string) => {
    setEmail(email)
    setPassword(password)
  }

  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center mb-8"
        >
          <div className="w-20 h-20 rounded-2xl bg-primary-500 mx-auto flex items-center justify-center shadow-glow mb-4">
            <ChefHat className="w-10 h-10 text-white" />
          </div>
          <h1 className="font-heading font-bold text-3xl text-text-primary">FoodFlow</h1>
          <p className="text-text-muted mt-2">نظام إدارة المطاعم والمقاهي</p>
        </motion.div>

        {/* Login Form */}
        <motion.form
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          onSubmit={handleSubmit}
          className="bg-bg-card rounded-3xl p-8 border border-border shadow-float"
        >
          <h2 className="font-heading font-bold text-xl text-text-primary mb-6 text-center">تسجيل الدخول</h2>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-error/10 border border-error/30 text-error rounded-xl p-3 mb-4 text-sm text-center"
            >
              {error}
            </motion.div>
          )}

          <div className="space-y-4">
            <div>
              <label className="text-text-secondary text-sm font-medium mb-2 block">البريد الإلكتروني</label>
              <div className="relative">
                <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@example.com"
                  className="w-full bg-surface-100 border border-border rounded-xl pr-10 pl-4 py-3 text-text-primary placeholder:text-text-muted outline-none focus:border-primary-500/50 transition-colors"
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-text-secondary text-sm font-medium mb-2 block">كلمة المرور</label>
              <div className="relative">
                <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-surface-100 border border-border rounded-xl pr-10 pl-12 py-3 text-text-primary placeholder:text-text-muted outline-none focus:border-primary-500/50 transition-colors"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={isLoading}
            className="w-full mt-6 bg-primary-500 hover:bg-primary-600 disabled:bg-primary-500/50 text-white font-bold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              'تسجيل الدخول'
            )}
          </motion.button>
        </motion.form>

        {/* Demo Accounts */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-6"
        >
          <p className="text-text-muted text-sm text-center mb-3">حسابات تجريبية</p>
          <div className="grid grid-cols-2 gap-2">
            {demoAccounts.map((account) => (
              <button
                key={account.email}
                onClick={() => fillDemo(account.email, account.password)}
                className="bg-bg-card border border-border rounded-xl p-3 hover:border-primary-500/30 transition-all text-right"
              >
                <span className="text-xs font-medium" style={{ color: account.color }}>{account.role}</span>
                <p className="text-text-muted text-xs mt-1 truncate">{account.email}</p>
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
