import { useState } from 'react'
import { motion } from 'motion/react'
import { Building2, Percent, Globe, Bell, Shield, LogOut } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'

export default function SettingsPage() {
  const { user, logout } = useAuth()
  const [branchName, setBranchName] = useState('فرع الرياض الرئيسي')
  const [taxRate, setTaxRate] = useState(15)
  const [currency, setCurrency] = useState('SAR')
  const [notifications, setNotifications] = useState(true)
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="font-heading font-bold text-2xl text-text-primary">الإعدادات</h1>
        <p className="text-text-muted text-sm mt-1">إدارة إعدادات الفرع والحساب</p>
      </div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-bg-card rounded-2xl border border-border p-5 space-y-4">
        <h2 className="font-heading font-bold text-text-primary flex items-center gap-2"><Building2 className="w-5 h-5 text-primary-500" />بيانات الفرع</h2>
        <div>
          <label className="text-text-secondary text-sm mb-1 block">اسم الفرع</label>
          <input value={branchName} onChange={(e) => setBranchName(e.target.value)} className="w-full bg-surface-100 border border-border rounded-xl px-4 py-2.5 text-text-primary outline-none focus:border-primary-500/50" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-text-secondary text-sm mb-1 flex items-center gap-1"><Percent className="w-3.5 h-3.5" />نسبة الضريبة (%)</label>
            <input type="number" value={taxRate} onChange={(e) => setTaxRate(Number(e.target.value))} className="w-full bg-surface-100 border border-border rounded-xl px-4 py-2.5 text-text-primary outline-none focus:border-primary-500/50" />
          </div>
          <div>
            <label className="text-text-secondary text-sm mb-1 flex items-center gap-1"><Globe className="w-3.5 h-3.5" />العملة</label>
            <select value={currency} onChange={(e) => setCurrency(e.target.value)} className="w-full bg-surface-100 border border-border rounded-xl px-4 py-2.5 text-text-primary outline-none focus:border-primary-500/50">
              <option value="SAR">ريال سعودي (SAR)</option>
              <option value="AED">درهم إماراتي (AED)</option>
              <option value="USD">دولار أمريكي (USD)</option>
            </select>
          </div>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="bg-bg-card rounded-2xl border border-border p-5 space-y-4">
        <h2 className="font-heading font-bold text-text-primary flex items-center gap-2"><Bell className="w-5 h-5 text-primary-500" />الإشعارات</h2>
        <label className="flex items-center justify-between cursor-pointer">
          <span className="text-text-secondary text-sm">تلقي إشعارات الطلبات والمخزون</span>
          <input type="checkbox" checked={notifications} onChange={(e) => setNotifications(e.target.checked)} className="w-5 h-5 accent-primary-500" />
        </label>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-bg-card rounded-2xl border border-border p-5 space-y-3">
        <h2 className="font-heading font-bold text-text-primary flex items-center gap-2"><Shield className="w-5 h-5 text-primary-500" />الحساب</h2>
        <div className="text-sm text-text-secondary">
          <p>{user?.name} · {user?.email}</p>
          <p className="text-text-muted mt-0.5">الدور: {user?.role}</p>
        </div>
        <button onClick={logout} className="flex items-center gap-2 text-error text-sm font-medium mt-2">
          <LogOut className="w-4 h-4" /> تسجيل الخروج
        </button>
      </motion.div>

      <button
        onClick={handleSave}
        className="bg-primary-500 hover:bg-primary-600 text-white font-medium px-6 py-3 rounded-xl transition-colors"
      >
        {saved ? 'تم الحفظ ✓' : 'حفظ التغييرات'}
      </button>
    </div>
  )
}
