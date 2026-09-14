import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { Crown, Gem, Award, Medal } from 'lucide-react'
import { apiGet } from '@/lib/api'

interface LoyaltyMember {
  id: string; name: string; phone: string; email?: string; points: number
  tier: 'bronze' | 'silver' | 'gold' | 'platinum'; totalSpent: number; totalOrders: number; lastVisit: string
}

const tierConfig: Record<string, { label: string; color: string; icon: any }> = {
  bronze: { label: 'برونزي', color: '#B45309', icon: Medal },
  silver: { label: 'فضي', color: '#9CA3AF', icon: Award },
  gold: { label: 'ذهبي', color: '#F59E0B', icon: Crown },
  platinum: { label: 'بلاتيني', color: '#8B5CF6', icon: Gem },
}

export default function LoyaltyPage() {
  const [members, setMembers] = useState<LoyaltyMember[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    apiGet<LoyaltyMember[]>('/loyalty').then(setMembers).finally(() => setIsLoading(false))
  }, [])

  const totalPoints = members.reduce((s, m) => s + m.points, 0)
  const totalSpent = members.reduce((s, m) => s + m.totalSpent, 0)

  if (isLoading) return <div className="flex items-center justify-center min-h-[60vh] text-text-muted">جاري تحميل برنامج الولاء...</div>

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading font-bold text-2xl text-text-primary">برنامج الولاء</h1>
        <p className="text-text-muted text-sm mt-1">{members.length} عضو · {totalPoints.toLocaleString()} نقطة موزعة</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-bg-card rounded-2xl border border-border p-4">
          <p className="text-text-muted text-xs">إجمالي الأعضاء</p>
          <p className="text-2xl font-bold text-text-primary mt-1">{members.length}</p>
        </div>
        <div className="bg-bg-card rounded-2xl border border-border p-4">
          <p className="text-text-muted text-xs">إجمالي الإنفاق</p>
          <p className="text-2xl font-bold text-text-primary mt-1">{totalSpent.toLocaleString()} ر.س</p>
        </div>
        <div className="bg-bg-card rounded-2xl border border-border p-4">
          <p className="text-text-muted text-xs">النقاط الموزعة</p>
          <p className="text-2xl font-bold text-primary-400 mt-1">{totalPoints.toLocaleString()}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {members.map((member, i) => {
          const tier = tierConfig[member.tier]!
          const Icon = tier.icon
          return (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-bg-card rounded-2xl border border-border p-4 flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${tier.color}20` }}>
                <Icon className="w-6 h-6" style={{ color: tier.color }} />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="font-heading font-bold text-text-primary">{member.name}</p>
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full" style={{ backgroundColor: `${tier.color}20`, color: tier.color }}>
                    {tier.label}
                  </span>
                </div>
                <p className="text-text-muted text-xs mt-0.5">{member.phone}</p>
                <div className="flex items-center gap-4 mt-2 text-xs text-text-secondary">
                  <span>{member.points} نقطة</span>
                  <span>{member.totalOrders} طلب</span>
                  <span>{member.totalSpent.toLocaleString()} ر.س</span>
                </div>
              </div>
            </motion.div>
          )
        })}
        {members.length === 0 && <div className="col-span-full text-center text-text-muted py-10">لا يوجد أعضاء</div>}
      </div>
    </div>
  )
}
