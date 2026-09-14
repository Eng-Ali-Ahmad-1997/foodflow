import { motion } from 'motion/react'
import { Construction } from 'lucide-react'

export default function DashboardPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <motion.div
        initial={ scale: 0 }
        animate={ scale: 1 }
        transition={ type: 'spring', stiffness: 200 }
        className="w-24 h-24 rounded-3xl bg-primary-500/10 flex items-center justify-center mb-6"
      >
        <Construction className="w-12 h-12 text-primary-500" />
      </motion.div>
      <motion.h1
        initial={ opacity: 0, y: 20 }
        animate={ opacity: 1, y: 0 }
        transition={ delay: 0.2 }
        className="font-heading font-bold text-2xl text-text-primary"
      >
        لوحة التحكم
      </motion.h1>
      <motion.p
        initial={ opacity: 0, y: 20 }
        animate={ opacity: 1, y: 0 }
        transition={ delay: 0.3 }
        className="text-text-muted mt-2"
      >
        قيد التطوير - سيتم إضافة هذه الميزة قريباً
      </motion.p>
    </div>
  )
}
