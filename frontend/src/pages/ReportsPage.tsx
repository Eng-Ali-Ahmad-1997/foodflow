import { useState } from 'react'
import { motion } from 'motion/react'
import { 
  TrendingUp, TrendingDown, DollarSign, ShoppingBag, 
  Users, Clock, ArrowUpRight, ArrowDownRight, Calendar,
  BarChart3, PieChart, Activity
} from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart as RePieChart, Pie, Cell, AreaChart, Area
} from 'recharts'

// Demo data
const dailyStats = {
  totalRevenue: 12850,
  totalOrders: 156,
  avgOrderValue: 82.4,
  totalCustomers: 89,
  revenueChange: 12.5,
  ordersChange: 8.3,
  aovChange: -2.1,
  customersChange: 15.2,
}

const hourlySales = [
  { hour: '8ص', orders: 12, revenue: 980 },
  { hour: '9ص', orders: 18, revenue: 1450 },
  { hour: '10ص', orders: 25, revenue: 2100 },
  { hour: '11ص', orders: 32, revenue: 2800 },
  { hour: '12م', orders: 45, revenue: 3800 },
  { hour: '1م', orders: 38, revenue: 3200 },
  { hour: '2م', orders: 28, revenue: 2400 },
  { hour: '3م', orders: 22, revenue: 1900 },
  { hour: '4م', orders: 18, revenue: 1500 },
  { hour: '5م', orders: 24, revenue: 2100 },
  { hour: '6م', orders: 35, revenue: 3100 },
  { hour: '7م', orders: 42, revenue: 3800 },
  { hour: '8م', orders: 38, revenue: 3400 },
  { hour: '9م', orders: 28, revenue: 2500 },
  { hour: '10م', orders: 15, revenue: 1300 },
]

const topItems = [
  { name: 'كباب مشوي', quantity: 45, revenue: 2925, image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=100&h=100&fit=crop' },
  { name: 'بيتزا ببروني', quantity: 38, revenue: 2090, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=100&h=100&fit=crop' },
  { name: 'كنافة', quantity: 32, revenue: 960, image: 'https://images.unsplash.com/photo-1579372786545-d24232daf58c?w=100&h=100&fit=crop' },
  { name: 'دجاج مشوي', quantity: 28, revenue: 1540, image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=100&h=100&fit=crop' },
  { name: 'موهيتو', quantity: 25, revenue: 550, image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=100&h=100&fit=crop' },
]

const orderTypes = [
  { name: 'داخل المطعم', value: 65, color: '#FF6B35' },
  { name: 'سفري', value: 20, color: '#22C55E' },
  { name: 'توصيل', value: 10, color: '#3B82F6' },
  { name: 'سيارة', value: 5, color: '#F59E0B' },
]

const weeklyRevenue = [
  { day: 'السبت', revenue: 11200 },
  { day: 'الأحد', revenue: 12850 },
  { day: 'الإثنين', revenue: 10500 },
  { day: 'الثلاثاء', revenue: 13200 },
  { day: 'الأربعاء', revenue: 11800 },
  { day: 'الخميس', revenue: 14500 },
  { day: 'الجمعة', revenue: 16800 },
]

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-bg-card border border-border rounded-xl p-3 shadow-float">
        <p className="text-text-muted text-sm mb-1">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-text-primary font-medium" style={{ color: entry.color }}>
            {entry.name}: {entry.value.toLocaleString()} ر.س
          </p>
        ))}
      </div>
    )
  }
  return null
}

export default function ReportsPage() {
  const [dateRange, setDateRange] = useState('today')

  const statCards = [
    { 
      title: 'إجمالي الإيرادات', 
      value: dailyStats.totalRevenue, 
      change: dailyStats.revenueChange,
      icon: DollarSign,
      format: (v: number) => `${v.toLocaleString()} ر.س`
    },
    { 
      title: 'عدد الطلبات', 
      value: dailyStats.totalOrders, 
      change: dailyStats.ordersChange,
      icon: ShoppingBag,
      format: (v: number) => v.toString()
    },
    { 
      title: 'متوسط قيمة الطلب', 
      value: dailyStats.avgOrderValue, 
      change: dailyStats.aovChange,
      icon: TrendingUp,
      format: (v: number) => `${v.toFixed(1)} ر.س`
    },
    { 
      title: 'العملاء', 
      value: dailyStats.totalCustomers, 
      change: dailyStats.customersChange,
      icon: Users,
      format: (v: number) => v.toString()
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading font-bold text-2xl text-text-primary">التقارير والإحصائيات</h1>
          <p className="text-text-muted text-sm mt-1">تحليل أداء المطعم اليومي</p>
        </div>
        <div className="flex items-center gap-2 bg-surface-100 rounded-xl p-1">
          {[
            { id: 'today', label: 'اليوم' },
            { id: 'week', label: 'الأسبوع' },
            { id: 'month', label: 'الشهر' },
          ].map((range) => (
            <button
              key={range.id}
              onClick={() => setDateRange(range.id)}
              className={`
                px-4 py-2 rounded-lg text-sm font-medium transition-all
                ${dateRange === range.id
                  ? 'bg-primary-500 text-white'
                  : 'text-text-secondary hover:text-text-primary'
                }
              `}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, index) => {
          const Icon = stat.icon
          const isPositive = stat.change >= 0
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -2 }}
              className="bg-bg-card rounded-2xl p-5 border border-border"
            >
              <div className="flex items-start justify-between">
                <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-primary-500" />
                </div>
                <div className={`flex items-center gap-1 text-sm font-medium ${isPositive ? 'text-success' : 'text-error'}`}>
                  {isPositive ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                  {Math.abs(stat.change)}%
                </div>
              </div>
              <div className="mt-4">
                <p className="text-text-muted text-sm">{stat.title}</p>
                <p className="text-2xl font-bold text-text-primary mt-1">{stat.format(stat.value)}</p>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 bg-bg-card rounded-2xl p-6 border border-border"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-heading font-bold text-text-primary">الإيرادات اليومية</h3>
              <p className="text-text-muted text-sm">حسب الساعة</p>
            </div>
            <BarChart3 className="w-5 h-5 text-text-muted" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={hourlySales}>
              <defs>
                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FF6B35" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#FF6B35" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="hour" stroke="#7A7A9A" fontSize={12} />
              <YAxis stroke="#7A7A9A" fontSize={12} />
              <Tooltip content={<CustomTooltip />} />
              <Area 
                type="monotone" 
                dataKey="revenue" 
                stroke="#FF6B35" 
                strokeWidth={2}
                fill="url(#revenueGradient)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Order Types */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-bg-card rounded-2xl p-6 border border-border"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-heading font-bold text-text-primary">أنواع الطلبات</h3>
              <p className="text-text-muted text-sm">توزيع الطلبات</p>
            </div>
            <PieChart className="w-5 h-5 text-text-muted" />
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <RePieChart>
              <Pie
                data={orderTypes}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {orderTypes.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </RePieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-4">
            {orderTypes.map((type) => (
              <div key={type.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: type.color }} />
                  <span className="text-text-secondary text-sm">{type.name}</span>
                </div>
                <span className="text-text-primary font-medium text-sm">{type.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Revenue */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-bg-card rounded-2xl p-6 border border-border"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-heading font-bold text-text-primary">إيرادات الأسبوع</h3>
              <p className="text-text-muted text-sm">المقارنة اليومية</p>
            </div>
            <Activity className="w-5 h-5 text-text-muted" />
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={weeklyRevenue}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="day" stroke="#7A7A9A" fontSize={12} />
              <YAxis stroke="#7A7A9A" fontSize={12} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="revenue" fill="#FF6B35" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Top Items */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-bg-card rounded-2xl p-6 border border-border"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-heading font-bold text-text-primary">الأكثر مبيعاً</h3>
              <p className="text-text-muted text-sm">أفضل 5 أصناف</p>
            </div>
            <TrendingUp className="w-5 h-5 text-text-muted" />
          </div>
          <div className="space-y-4">
            {topItems.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                className="flex items-center gap-4"
              >
                <span className="w-6 h-6 rounded-lg bg-primary-500/10 text-primary-400 flex items-center justify-center text-xs font-bold">
                  {index + 1}
                </span>
                <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover" />
                <div className="flex-1">
                  <p className="font-medium text-text-primary text-sm">{item.name}</p>
                  <p className="text-text-muted text-xs">{item.quantity} طلب</p>
                </div>
                <span className="font-bold text-primary-400">{item.revenue.toLocaleString()} ر.س</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
