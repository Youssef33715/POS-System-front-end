import { useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import {
  FiEye, FiPrinter, FiCopy, FiXCircle, FiTrash2, FiDownload, FiInbox,
} from 'react-icons/fi'
import MainLayout from '../components/layout/MainLayout'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import StatusBadge from '../components/ui/StatusBadge'
import DataTable from '../components/ui/DataTable'
import Pagination from '../components/ui/Pagination'
import { SearchInput } from '../components/ui/SearchInput'
import { Select } from '../components/ui/Input'
import { useLang } from '../context/LanguageContext'
import { useAppData } from '../context/AppDataContext'
import { formatCurrency } from '../utils/format'

const PAYMENT_LABEL = { cash: { ar: 'كاش', en: 'Cash' }, card: { ar: 'فيزا', en: 'Card' }, wallet: { ar: 'محفظة إلكترونية', en: 'Wallet' } }

export default function Orders() {
  const { isRTL, t } = useLang()
  const { orders, setOrders } = useAppData()

  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [paymentFilter, setPaymentFilter] = useState('all')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [viewOrder, setViewOrder] = useState(null)
  const [cancelTarget, setCancelTarget] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      const q = query.trim().toLowerCase()
      const matchesQuery = !q || o.id.toLowerCase().includes(q) || String(o.tableNumber).includes(q) || o.cashier.includes(query)
      const matchesStatus = statusFilter === 'all' || o.status === statusFilter
      const matchesPayment = paymentFilter === 'all' || o.payment === paymentFilter
      return matchesQuery && matchesStatus && matchesPayment
    })
  }, [orders, query, statusFilter, paymentFilter])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize)

  const stats = useMemo(() => {
    const completed = orders.filter((o) => o.status === 'completed').length
    const pending = orders.filter((o) => o.status === 'open' || o.status === 'preparing').length
    const cancelled = orders.filter((o) => o.status === 'cancelled').length
    const revenue = orders.filter((o) => o.status === 'completed').reduce((s, o) => s + o.total, 0)
    return { total: orders.length, completed, pending, cancelled, revenue, avg: revenue / (completed || 1) }
  }, [orders])

  const columns = [
    { key: 'id', label: isRTL ? 'رقم الطلب' : 'Invoice', render: (r) => <span className="font-semibold text-txt">{r.id}</span> },
    { key: 'tableNumber', label: isRTL ? 'الطاولة' : 'Table' },
    { key: 'customer', label: isRTL ? 'العميل' : 'Customer' },
    { key: 'cashier', label: isRTL ? 'الكاشير' : 'Cashier' },
    { key: 'status', label: t.common.status, render: (r) => <StatusBadge status={r.status} isRTL={isRTL} /> },
    { key: 'payment', label: isRTL ? 'الدفع' : 'Payment', render: (r) => (isRTL ? PAYMENT_LABEL[r.payment].ar : PAYMENT_LABEL[r.payment].en) },
    { key: 'total', label: isRTL ? 'الإجمالي' : 'Total', render: (r) => formatCurrency(r.total) },
    { key: 'time', label: isRTL ? 'الوقت' : 'Time' },
    {
      key: 'actions', label: t.common.actions, render: (r) => (
        <div className="flex items-center gap-1.5">
          <button onClick={() => setViewOrder(r)} className="h-7 w-7 rounded-md bg-bg-hover text-info flex items-center justify-center"><FiEye size={13} /></button>
          <button onClick={() => toast.success(isRTL ? 'جاري الطباعة...' : 'Printing...')} className="h-7 w-7 rounded-md bg-bg-hover text-txt-secondary flex items-center justify-center"><FiPrinter size={13} /></button>
          <button onClick={() => toast.success(isRTL ? 'تم تكرار الطلب' : 'Order duplicated')} className="h-7 w-7 rounded-md bg-bg-hover text-secondary-light flex items-center justify-center"><FiCopy size={13} /></button>
          <button onClick={() => setDeleteTarget(r)} className="h-7 w-7 rounded-md bg-bg-hover text-danger flex items-center justify-center"><FiTrash2 size={13} /></button>
        </div>
      )
    },
  ]

  return (
    <MainLayout title={isRTL ? 'إدارة الطلبات' : 'Orders Management'} subtitle={isRTL ? `طلبات اليوم: ${orders.length}` : `Today's orders: ${orders.length}`}>
      <div className="space-y-5">
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          <Card><p className="text-xs text-txt-secondary">{isRTL ? 'إجمالي الطلبات' : 'Total Orders'}</p><p className="text-xl font-bold text-txt mt-1">{stats.total}</p></Card>
          <Card><p className="text-xs text-txt-secondary">{isRTL ? 'مكتملة' : 'Completed'}</p><p className="text-xl font-bold text-success mt-1">{stats.completed}</p></Card>
          <Card><p className="text-xs text-txt-secondary">{isRTL ? 'قيد الانتظار' : 'Pending'}</p><p className="text-xl font-bold text-warning mt-1">{stats.pending}</p></Card>
          <Card><p className="text-xs text-txt-secondary">{isRTL ? 'ملغاة' : 'Cancelled'}</p><p className="text-xl font-bold text-danger mt-1">{stats.cancelled}</p></Card>
          <Card><p className="text-xs text-txt-secondary">{isRTL ? 'إيرادات اليوم' : "Today's Revenue"}</p><p className="text-xl font-bold text-secondary-light mt-1">{formatCurrency(stats.revenue)}</p></Card>
          <Card><p className="text-xs text-txt-secondary">{isRTL ? 'متوسط الطلب' : 'Avg Order'}</p><p className="text-xl font-bold text-txt mt-1">{formatCurrency(stats.avg)}</p></Card>
        </div>

        <Card className="!p-4">
          <div className="flex flex-col lg:flex-row gap-3 mb-4">
            <SearchInput value={query} onChange={setQuery} placeholder={isRTL ? 'بحث برقم الطلب، الطاولة أو الكاشير' : 'Search by invoice, table, cashier'} className="flex-1" />
            <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="lg:w-48">
              <option value="all">{isRTL ? 'كل الحالات' : 'All statuses'}</option>
              <option value="open">{isRTL ? 'مفتوح' : 'Open'}</option>
              <option value="preparing">{isRTL ? 'قيد التحضير' : 'Preparing'}</option>
              <option value="ready">{isRTL ? 'جاهز' : 'Ready'}</option>
              <option value="completed">{isRTL ? 'مكتمل' : 'Completed'}</option>
              <option value="cancelled">{isRTL ? 'ملغي' : 'Cancelled'}</option>
            </Select>
            <Select value={paymentFilter} onChange={(e) => setPaymentFilter(e.target.value)} className="lg:w-48">
              <option value="all">{isRTL ? 'كل طرق الدفع' : 'All payments'}</option>
              <option value="cash">{isRTL ? 'كاش' : 'Cash'}</option>
              <option value="card">{isRTL ? 'بطاقة' : 'Card'}</option>
              <option value="wallet">{isRTL ? 'محفظة' : 'Wallet'}</option>
            </Select>
            <Button variant="dark" icon={FiDownload}>{t.common.export}</Button>
            <Button variant="dark" icon={FiPrinter}>{t.common.print}</Button>
          </div>

          <DataTable
            columns={columns}
            data={paged}
            emptyTitle={isRTL ? 'لا توجد طلبات بعد' : 'No orders yet'}
            emptyMessage={isRTL ? 'ستظهر الطلبات هنا فور إنشائها' : 'Orders will appear here once created'}
          />
          <Pagination page={page} totalPages={totalPages} onChange={setPage} pageSize={pageSize} onPageSizeChange={(s) => { setPageSize(s); setPage(1) }} totalItems={filtered.length} />
        </Card>
      </div>

      <Modal
        open={!!viewOrder}
        onClose={() => setViewOrder(null)}
        title={isRTL ? `تفاصيل الطلب ${viewOrder?.id || ''}` : `Order Details ${viewOrder?.id || ''}`}
        size="lg"
        footer={
          <>
            <Button variant="ghost" onClick={() => setViewOrder(null)}>{t.common.close}</Button>
            <Button variant="dark" icon={FiPrinter}>{t.common.print}</Button>
          </>
        }
      >
        {viewOrder && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
              <div><p className="text-txt-muted text-xs">{isRTL ? 'الطاولة' : 'Table'}</p><p className="text-txt font-medium">{viewOrder.tableNumber}</p></div>
              <div><p className="text-txt-muted text-xs">{isRTL ? 'الكاشير' : 'Cashier'}</p><p className="text-txt font-medium">{viewOrder.cashier}</p></div>
              <div><p className="text-txt-muted text-xs">{isRTL ? 'التاريخ' : 'Date'}</p><p className="text-txt font-medium">{viewOrder.date}</p></div>
              <div><p className="text-txt-muted text-xs">{isRTL ? 'الوقت' : 'Time'}</p><p className="text-txt font-medium">{viewOrder.time}</p></div>
            </div>
            <div className="border border-border rounded-lg overflow-hidden">
              {viewOrder.items.map((it, i) => (
                <div key={i} className="flex items-center justify-between px-4 py-3 border-b border-border/60 last:border-b-0 text-sm">
                  <div className="flex items-center gap-3"><span className="text-xl">{it.emoji}</span><span className="text-txt">{isRTL ? it.name : it.nameEn} x{it.qty}</span></div>
                  <span className="text-txt font-medium">{formatCurrency(it.price * it.qty)}</span>
                </div>
              ))}
            </div>
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-txt-secondary"><span>{isRTL ? 'الإجمالي الفرعي' : 'Subtotal'}</span><span className="text-txt">{formatCurrency(viewOrder.subtotal)}</span></div>
              <div className="flex justify-between text-txt-secondary"><span>{isRTL ? 'الخصم' : 'Discount'}</span><span className="text-txt">{formatCurrency(viewOrder.discount)}</span></div>
              <div className="flex justify-between text-txt-secondary"><span>{isRTL ? 'الضريبة' : 'Tax'}</span><span className="text-txt">{formatCurrency(viewOrder.tax)}</span></div>
              <div className="flex justify-between pt-2 border-t border-border font-semibold"><span className="text-txt">{isRTL ? 'الإجمالي الكلي' : 'Grand Total'}</span><span className="text-success text-lg">{formatCurrency(viewOrder.total)}</span></div>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => { setOrders((p) => p.filter((o) => o.id !== deleteTarget.id)); toast.success(isRTL ? 'تم حذف الطلب' : 'Order deleted') }}
        title={isRTL ? 'حذف الطلب' : 'Delete Order'}
        message={isRTL ? `هل أنت متأكد من حذف الطلب ${deleteTarget?.id}؟` : `Delete order ${deleteTarget?.id}?`}
      />
    </MainLayout>
  )
}
