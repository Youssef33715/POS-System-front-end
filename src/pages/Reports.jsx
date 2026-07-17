import { useMemo, useState } from 'react'
import {
  FiDollarSign, FiShoppingCart, FiTrendingUp, FiPercent, FiRefreshCw,
  FiAward, FiDownload, FiPrinter, FiFileText,
} from 'react-icons/fi'
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'
import MainLayout from '../components/layout/MainLayout'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import StatCard from '../components/ui/StatCard'
import { useLang } from '../context/LanguageContext'
import { useAppData } from '../context/AppDataContext'
import { formatCurrency } from '../utils/format'

const dailySales = Array.from({ length: 24 }, (_, h) => ({
  hour: `${h}`.padStart(2, '0'),
  value: Math.max(0, Math.round(2500 * Math.sin((h - 6) / 20) + Math.random() * 400)),
}))

const categoryRevenue = [
  { name: 'مشروبات ساخنة', value: 2850, color: '#F59E0B' },
  { name: 'مشروبات باردة', value: 2150, color: '#3B82F6' },
  { name: 'العصائر الطبيعية', value: 1650, color: '#22C55E' },
  { name: 'الحلويات', value: 1200, color: '#8B5CF6' },
  { name: 'الوجبات الخفيفة', value: 600, color: '#F97316' },
]

const paymentBreakdown = [
  { name: 'نقدي', value: 5500, color: '#22C55E' },
  { name: 'فيزا', value: 2300, color: '#3B82F6' },
  { name: 'محفظة إلكترونية', value: 650, color: '#8B5CF6' },
]

const weeklyRevenue = [
  { week: 'أسبوع 1', value: 42000 }, { week: 'أسبوع 2', value: 38500 },
  { week: 'أسبوع 3', value: 51200 }, { week: 'أسبوع 4', value: 47800 },
]

const RANGE_OPTIONS = ['today', 'yesterday', 'week', 'month', 'year', 'custom']

export default function Reports() {
  const { isRTL, t } = useLang()
  const { products, employees } = useAppData()
  const [range, setRange] = useState('today')

  const topProducts = useMemo(() => [...products].sort((a, b) => b.sold - a.sold).slice(0, 5), [products])
  const leastProducts = useMemo(() => [...products].sort((a, b) => a.sold - b.sold).slice(0, 5), [products])

  const RANGE_LABEL = {
    today: t.common.today, yesterday: t.common.yesterday, week: t.common.thisWeek,
    month: t.common.thisMonth, year: t.common.thisYear, custom: t.common.custom,
  }

  return (
    <MainLayout title={isRTL ? 'التقارير' : 'Reports & Analytics'} subtitle={isRTL ? 'تحليلات شاملة لأداء المبيعات' : 'Comprehensive sales performance analytics'}>
      <div className="space-y-5">
        <div className="flex flex-col lg:flex-row gap-3 justify-between">
          <div className="flex gap-1.5 bg-bg-card border border-border rounded-lg p-1 overflow-x-auto">
            {RANGE_OPTIONS.map((r) => (
              <button key={r} onClick={() => setRange(r)} className={`px-3.5 py-2 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${range === r ? 'bg-primary-600 text-white' : 'text-txt-secondary hover:bg-bg-hover'}`}>
                {RANGE_LABEL[r]}
              </button>
            ))}
          </div>
          <div className="flex gap-2 flex-wrap">
            <Button variant="dark" icon={FiFileText} size="sm">{isRTL ? 'تصدير PDF' : 'Export PDF'}</Button>
            <Button variant="dark" icon={FiDownload} size="sm">{isRTL ? 'تصدير Excel' : 'Export Excel'}</Button>
            <Button variant="dark" icon={FiPrinter} size="sm">{t.common.print}</Button>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard icon={FiDollarSign} color="green" label={isRTL ? 'إجمالي المبيعات' : 'Total Revenue'} value={formatCurrency(8450)} trend="8.7%" />
          <StatCard icon={FiTrendingUp} color="purple" label={isRTL ? 'صافي الأرباح' : 'Net Profit'} value={formatCurrency(7295)} trend="13.8%" />
          <StatCard icon={FiShoppingCart} color="blue" label={isRTL ? 'عدد الطلبات' : 'Orders Count'} value="126" trend="8.7%" />
          <StatCard icon={FiPercent} color="orange" label={isRTL ? 'متوسط الطلب' : 'Avg. Order Value'} value={formatCurrency(67.06)} trend="3.2%" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <Card className="lg:col-span-2">
            <h3 className="font-semibold font-display text-txt mb-4">{isRTL ? 'المبيعات على مدار اليوم' : 'Daily Sales'}</h3>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={dailySales}>
                <CartesianGrid stroke="#1F2937" vertical={false} />
                <XAxis dataKey="hour" stroke="#64748B" fontSize={11} tickLine={false} axisLine={false} interval={2} />
                <YAxis stroke="#64748B" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: '#111827', border: '1px solid #1F2937', borderRadius: 10, fontSize: 12 }} />
                <Line type="monotone" dataKey="value" stroke="#22C55E" strokeWidth={2.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          <Card>
            <h3 className="font-semibold font-display text-txt mb-2">{isRTL ? 'المبيعات حسب القسم' : 'Sales by Category'}</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={categoryRevenue} dataKey="value" innerRadius={50} outerRadius={78} paddingAngle={3}>
                  {categoryRevenue.map((c, i) => <Cell key={i} fill={c.color} />)}
                </Pie>
                <Tooltip contentStyle={{ background: '#111827', border: '1px solid #1F2937', borderRadius: 10, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-2 space-y-1.5">
              {categoryRevenue.map((c) => (
                <div key={c.name} className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2 text-txt-secondary"><span className="h-2 w-2 rounded-full" style={{ background: c.color }} />{c.name}</span>
                  <span className="text-txt font-medium">{formatCurrency(c.value)}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <Card>
            <h3 className="font-semibold font-display text-txt mb-4">{isRTL ? 'الإيرادات الأسبوعية' : 'Weekly Revenue'}</h3>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={weeklyRevenue}>
                <defs>
                  <linearGradient id="wkFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#1F2937" vertical={false} />
                <XAxis dataKey="week" stroke="#64748B" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748B" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: '#111827', border: '1px solid #1F2937', borderRadius: 10, fontSize: 12 }} />
                <Area type="monotone" dataKey="value" stroke="#8B5CF6" strokeWidth={2.5} fill="url(#wkFill)" />
              </AreaChart>
            </ResponsiveContainer>
          </Card>

          <Card>
            <h3 className="font-semibold font-display text-txt mb-2">{isRTL ? 'المبيعات حسب طريقة الدفع' : 'Sales by Payment Method'}</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={paymentBreakdown} dataKey="value" innerRadius={50} outerRadius={78} paddingAngle={3}>
                  {paymentBreakdown.map((c, i) => <Cell key={i} fill={c.color} />)}
                </Pie>
                <Tooltip contentStyle={{ background: '#111827', border: '1px solid #1F2937', borderRadius: 10, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </Card>

          <Card>
            <h3 className="font-semibold font-display text-txt mb-4">{isRTL ? 'أكثر الأصناف مبيعًا' : 'Top Products'}</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={topProducts.map((p) => ({ name: isRTL ? p.name : p.nameEn, value: p.sold }))} layout="vertical" margin={{ left: 10 }}>
                <CartesianGrid stroke="#1F2937" horizontal={false} />
                <XAxis type="number" stroke="#64748B" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis type="category" dataKey="name" stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} width={70} />
                <Tooltip contentStyle={{ background: '#111827', border: '1px solid #1F2937', borderRadius: 10, fontSize: 12 }} />
                <Bar dataKey="value" fill="#F97316" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <Card>
            <h3 className="font-semibold font-display text-txt mb-3 flex items-center gap-2"><FiAward className="text-warning" />{isRTL ? 'الأصناف الأكثر مبيعًا' : 'Top Selling Products'}</h3>
            <div className="space-y-2">
              {topProducts.map((p, i) => (
                <div key={p.id} className="flex items-center justify-between py-2 border-b border-border/60 last:border-b-0">
                  <span className="flex items-center gap-3 text-sm text-txt"><span className="text-txt-muted w-4">{i + 1}</span>{p.emoji} {isRTL ? p.name : p.nameEn}</span>
                  <span className="text-sm text-txt-secondary">{p.sold} {isRTL ? 'مباع' : 'sold'}</span>
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <h3 className="font-semibold font-display text-txt mb-3 flex items-center gap-2"><FiRefreshCw className="text-txt-muted" />{isRTL ? 'الأصناف الأقل مبيعًا' : 'Least Selling Products'}</h3>
            <div className="space-y-2">
              {leastProducts.map((p, i) => (
                <div key={p.id} className="flex items-center justify-between py-2 border-b border-border/60 last:border-b-0">
                  <span className="flex items-center gap-3 text-sm text-txt"><span className="text-txt-muted w-4">{i + 1}</span>{p.emoji} {isRTL ? p.name : p.nameEn}</span>
                  <span className="text-sm text-txt-secondary">{p.sold} {isRTL ? 'مباع' : 'sold'}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <Card>
          <h3 className="font-semibold font-display text-txt mb-3">{isRTL ? 'أفضل الموظفين' : 'Best Employees'}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {employees.slice(0, 4).map((e) => (
              <div key={e.id} className="flex items-center gap-3 p-3 rounded-lg bg-bg-sidebar border border-border">
                <div className="h-10 w-10 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0" style={{ background: e.avatarColor }}>{e.name[0]}</div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-txt truncate">{e.name}</p>
                  <p className="text-xs text-txt-muted">{e.roleLabel}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </MainLayout>
  )
}
