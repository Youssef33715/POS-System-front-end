import { useMemo, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  FiDollarSign, FiShoppingBag, FiGrid, FiCheckCircle, FiTrendingUp,
  FiPrinter, FiPlus, FiTag, FiSettings, FiArrowRight,
} from 'react-icons/fi'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell } from 'recharts'
import MainLayout from '../components/layout/MainLayout'
import StatCard from '../components/ui/StatCard'
import Card from '../components/ui/Card'
import StatusBadge from '../components/ui/StatusBadge'
import { SkeletonCard, SkeletonChart } from '../components/ui/Skeletons'
import { useLang } from '../context/LanguageContext'
import { useAppData } from '../context/AppDataContext'
import { formatCurrency } from '../utils/format'

const salesTrend = [
  { day: 'مايو 08', value: 12500 },
  { day: 'مايو 09', value: 20800 },
  { day: 'مايو 10', value: 14200 },
  { day: 'مايو 11', value: 17600 },
  { day: 'مايو 12', value: 25900 },
  { day: 'مايو 13', value: 19200 },
  { day: 'مايو 14', value: 27400 },
]

const bestCategories = [
  { name: 'قهوة أمريكانو', value: 45, color: '#F59E0B' },
  { name: 'لاتيه', value: 38, color: '#3B82F6' },
  { name: 'وافل', value: 30, color: '#EF4444' },
  { name: 'كابتشينو', value: 25, color: '#22C55E' },
  { name: 'أصناف أخرى', value: 60, color: '#8B5CF6' },
]

const quickActions = [
  { icon: FiPlus, label: 'إضافة طلب', to: '/pos', color: 'from-primary-600 to-primary-800' },
  { icon: FiPrinter, label: 'طباعة تقرير', to: '/reports', color: 'from-info to-blue-700' },
  { icon: FiShoppingBag, label: 'فتح نقطة البيع', to: '/pos', color: 'from-secondary-dark to-secondary' },
  { icon: FiTag, label: 'إدارة الأصناف', to: '/menu', color: 'from-success to-emerald-700' },
  { icon: FiGrid, label: 'إدارة الطاولات', to: '/tables', color: 'from-warning to-amber-600' },
  { icon: FiSettings, label: 'الإعدادات', to: '/settings', color: 'from-txt-muted to-slate-600' },
]

export default function Dashboard() {
  const { isRTL, t } = useLang()
  const { orders, tables, products } = useAppData()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const id = setTimeout(() => setLoading(false), 500)
    return () => clearTimeout(id)
  }, [])

  const stats = useMemo(() => {
    const todayOrders = orders.slice(0, 32)
    const totalSales = todayOrders.reduce((s, o) => s + o.total, 0)
    const occupied = tables.filter((tb) => tb.status === 'occupied').length
    const available = tables.filter((tb) => tb.status === 'available').length
    return {
      totalSales, count: todayOrders.length, occupied, available,
      avg: totalSales / (todayOrders.length || 1),
    }
  }, [orders, tables])

  const recentOrders = orders.slice(0, 5)
  const bestProducts = [...products].sort((a, b) => b.sold - a.sold).slice(0, 4)

  return (
    <MainLayout title={t.nav.dashboard} subtitle={isRTL ? 'مرحبًا بك في نظام إدارة كوفي هاوس' : 'Welcome to your Coffee House management system'}>
      <div className="space-y-6">
        {/* Stat cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
          ) : (
            <>
              <StatCard icon={FiDollarSign} color="green" label={isRTL ? 'إجمالي المبيعات اليوم' : "Today's Sales"} value={formatCurrency(stats.totalSales)} trend="12%" />
              <StatCard icon={FiShoppingBag} color="blue" label={isRTL ? 'عدد الطلبات اليوم' : "Today's Orders"} value={stats.count} trend="8%" />
              <StatCard icon={FiGrid} color="orange" label={isRTL ? 'الطاولات المشغولة' : 'Occupied Tables'} value={`${stats.occupied}`} sub={isRTL ? `من أصل ${tables.length} طاولة` : `out of ${tables.length} tables`} />
              <StatCard icon={FiTrendingUp} color="purple" label={isRTL ? 'متوسط الطلب' : 'Avg. Order Value'} value={formatCurrency(stats.avg)} trend="5%" />
            </>
          )}
        </div>

        {/* Chart + best categories */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <Card className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold font-display text-txt">{isRTL ? 'المبيعات' : 'Sales'}</h3>
              <select className="input-base w-auto text-xs py-1.5">
                <option>{isRTL ? 'الأيام السبعة الأخيرة' : 'Last 7 days'}</option>
              </select>
            </div>
            {loading ? <SkeletonChart /> : (
              <ResponsiveContainer width="100%" height={260}>
                <AreaChart data={salesTrend}>
                  <defs>
                    <linearGradient id="salesFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#F97316" stopOpacity={0.45} />
                      <stop offset="100%" stopColor="#F97316" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="#1F2937" vertical={false} />
                  <XAxis dataKey="day" stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: '#111827', border: '1px solid #1F2937', borderRadius: 10, fontSize: 12 }} />
                  <Area type="monotone" dataKey="value" stroke="#F97316" strokeWidth={2.5} fill="url(#salesFill)" />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </Card>

          <Card>
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold font-display text-txt">{isRTL ? 'أكثر الأصناف مبيعًا' : 'Best Selling Categories'}</h3>
            </div>
            {loading ? <SkeletonChart /> : (
              <div className="relative">
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie data={bestCategories} dataKey="value" innerRadius={55} outerRadius={82} paddingAngle={3}>
                      {bestCategories.map((c, i) => <Cell key={i} fill={c.color} stroke="none" />)}
                    </Pie>
                    <Tooltip contentStyle={{ background: '#111827', border: '1px solid #1F2937', borderRadius: 10, fontSize: 12 }} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <p className="text-xl font-bold text-txt">198</p>
                  <p className="text-[11px] text-txt-muted">{isRTL ? 'إجمالي الطلبات' : 'Total items'}</p>
                </div>
              </div>
            )}
            <div className="mt-3 space-y-1.5">
              {bestCategories.map((c) => (
                <div key={c.name} className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2 text-txt-secondary"><span className="h-2 w-2 rounded-full" style={{ background: c.color }} />{c.name}</span>
                  <span className="text-txt font-medium">{c.value}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Recent orders + best products */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <Card className="lg:col-span-2 !p-0 overflow-hidden">
            <div className="flex items-center justify-between px-5 pt-5 pb-2">
              <h3 className="font-semibold font-display text-txt">{isRTL ? 'آخر الطلبات' : 'Recent Orders'}</h3>
              <Link to="/orders" className="text-xs text-primary-400 hover:text-primary-300 flex items-center gap-1">
                {isRTL ? 'عرض الكل' : 'View all'} <FiArrowRight className={isRTL ? 'rotate-180' : ''} size={12} />
              </Link>
            </div>
            <div className="overflow-x-auto px-5 pb-5">
              <table className="w-full min-w-[600px]">
                <thead>
                  <tr className="text-start text-xs text-txt-muted border-b border-border">
                    <th className="py-2 px-2 text-start font-medium">{isRTL ? 'رقم الطلب' : 'Invoice'}</th>
                    <th className="py-2 px-2 text-start font-medium">{isRTL ? 'الطاولة' : 'Table'}</th>
                    <th className="py-2 px-2 text-start font-medium">{isRTL ? 'الوقت' : 'Time'}</th>
                    <th className="py-2 px-2 text-start font-medium">{isRTL ? 'الإجمالي' : 'Total'}</th>
                    <th className="py-2 px-2 text-start font-medium">{t.common.status}</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((o) => (
                    <tr key={o.id} className="border-b border-border/60 hover:bg-bg-hover/60 transition-colors">
                      <td className="py-3 px-2 text-sm text-txt font-medium">{o.id}</td>
                      <td className="py-3 px-2 text-sm text-txt-secondary">{o.tableNumber}</td>
                      <td className="py-3 px-2 text-sm text-txt-secondary">{o.time}</td>
                      <td className="py-3 px-2 text-sm text-txt">{formatCurrency(o.total)}</td>
                      <td className="py-3 px-2"><StatusBadge status={o.status} isRTL={isRTL} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <Card>
            <h3 className="font-semibold font-display text-txt mb-4">{isRTL ? 'الأكثر مبيعًا' : 'Best Selling Products'}</h3>
            <div className="space-y-4">
              {bestProducts.map((p) => (
                <div key={p.id} className="flex items-center gap-3">
                  <div className="h-11 w-11 rounded-xl bg-bg-hover flex items-center justify-center text-2xl shrink-0">{p.emoji}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm text-txt font-medium truncate">{isRTL ? p.name : p.nameEn}</p>
                      <p className="text-xs text-txt-muted shrink-0">{p.sold} {isRTL ? 'مباع' : 'sold'}</p>
                    </div>
                    <div className="h-1.5 rounded-full bg-bg-hover mt-1.5 overflow-hidden">
                      <div className="h-full rounded-full bg-gradient-to-r from-primary-600 to-secondary" style={{ width: `${Math.min(p.sold * 2, 100)}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Quick actions */}
        <div>
          <h3 className="font-semibold font-display text-txt mb-3">{isRTL ? 'إجراءات سريعة' : 'Quick Actions'}</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {quickActions.map((a) => (
              <Link key={a.label} to={a.to}>
                <Card hover className="flex flex-col items-center text-center gap-3 py-6 cursor-pointer h-full">
                  <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${a.color} flex items-center justify-center text-white text-xl`}>
                    <a.icon />
                  </div>
                  <p className="text-xs font-medium text-txt-secondary">{a.label}</p>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
