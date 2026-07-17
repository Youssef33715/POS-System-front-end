import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import {
  FiPlus, FiGrid, FiEdit2, FiTrash2, FiShoppingBag, FiMove, FiLink,
  FiMoreVertical,
} from 'react-icons/fi'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import MainLayout from '../components/layout/MainLayout'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Modal from '../components/ui/Modal'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import StatusBadge from '../components/ui/StatusBadge'
import { SearchInput } from '../components/ui/SearchInput'
import { Input, Select } from '../components/ui/Input'
import EmptyState from '../components/ui/EmptyState'
import { useLang } from '../context/LanguageContext'
import { useAppData } from '../context/AppDataContext'
import { formatCurrency } from '../utils/format'

const AREA_LABELS = {
  indoor: { ar: 'داخلي', en: 'Indoor' },
  outdoor: { ar: 'خارجي', en: 'Outdoor' },
  vip: { ar: 'VIP', en: 'VIP' },
  family: { ar: 'عائلي', en: 'Family' },
}

export default function Tables() {
  const { isRTL, t } = useLang()
  const { tables, addTable, updateTable, deleteTable } = useAppData()
  const navigate = useNavigate()

  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingTable, setEditingTable] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [menuOpenId, setMenuOpenId] = useState(null)

  const { register, handleSubmit, reset } = useForm()

  const filtered = useMemo(() => {
    return tables.filter((tb) => {
      const matchesQuery = query.trim() === '' || String(tb.number).includes(query) || tb.name.includes(query)
      const matchesStatus = statusFilter === 'all' || tb.status === statusFilter
      return matchesQuery && matchesStatus
    })
  }, [tables, query, statusFilter])

  const stats = useMemo(() => ({
    total: tables.length,
    available: tables.filter((t) => t.status === 'available').length,
    occupied: tables.filter((t) => t.status === 'occupied').length,
    reserved: tables.filter((t) => t.status === 'reserved').length,
  }), [tables])

  const openCreate = () => { setEditingTable(null); reset({ name: '', number: tables.length + 1, area: 'indoor', status: 'available' }); setModalOpen(true) }
  const openEdit = (tb) => { setEditingTable(tb); reset({ name: tb.name, number: tb.number, area: tb.area, status: tb.status }); setModalOpen(true); setMenuOpenId(null) }

  const onSubmit = (data) => {
    if (editingTable) {
      updateTable(editingTable.id, { ...data, number: Number(data.number) })
      toast.success(isRTL ? 'تم تحديث الطاولة' : 'Table updated')
    } else {
      addTable({ ...data, number: Number(data.number) })
      toast.success(isRTL ? 'تمت إضافة الطاولة' : 'Table added')
    }
    setModalOpen(false)
  }

  return (
    <MainLayout title={isRTL ? 'الطاولات' : 'Tables'} subtitle={isRTL ? 'عرض حالة جميع الطاولات في الكافيه' : 'View status of all cafe tables'}>
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 justify-between">
          <div className="flex flex-col sm:flex-row gap-3 flex-1">
            <SearchInput value={query} onChange={setQuery} placeholder={isRTL ? 'بحث عن طاولة...' : 'Search table...'} className="sm:max-w-xs" />
            <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="sm:w-48">
              <option value="all">{isRTL ? 'كل الحالات' : 'All statuses'}</option>
              <option value="available">{isRTL ? 'متاحة' : 'Available'}</option>
              <option value="occupied">{isRTL ? 'مشغولة' : 'Occupied'}</option>
              <option value="reserved">{isRTL ? 'محجوزة' : 'Reserved'}</option>
            </Select>
          </div>
          <Button icon={FiPlus} onClick={openCreate}>{isRTL ? 'إضافة طاولة جديدة' : 'Add New Table'}</Button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <Card className="flex items-center gap-3"><span className="h-10 w-10 rounded-lg bg-primary-600/15 text-primary-400 flex items-center justify-center text-lg"><FiGrid /></span><div><p className="text-xs text-txt-secondary">{isRTL ? 'إجمالي الطاولات' : 'Total Tables'}</p><p className="font-bold text-txt text-lg">{stats.total}</p></div></Card>
          <Card className="flex items-center gap-3"><span className="h-10 w-10 rounded-lg bg-success-bg text-success flex items-center justify-center text-lg">●</span><div><p className="text-xs text-txt-secondary">{isRTL ? 'متاحة' : 'Available'}</p><p className="font-bold text-txt text-lg">{stats.available}</p></div></Card>
          <Card className="flex items-center gap-3"><span className="h-10 w-10 rounded-lg bg-danger-bg text-danger flex items-center justify-center text-lg">●</span><div><p className="text-xs text-txt-secondary">{isRTL ? 'مشغولة' : 'Occupied'}</p><p className="font-bold text-txt text-lg">{stats.occupied}</p></div></Card>
          <Card className="flex items-center gap-3"><span className="h-10 w-10 rounded-lg bg-warning-bg text-warning flex items-center justify-center text-lg">●</span><div><p className="text-xs text-txt-secondary">{isRTL ? 'محجوزة' : 'Reserved'}</p><p className="font-bold text-txt text-lg">{stats.reserved}</p></div></Card>
        </div>

        {filtered.length === 0 ? (
          <EmptyState icon={FiGrid} title={isRTL ? 'لا توجد طاولات' : 'No tables'} message={isRTL ? 'أضف طاولتك الأولى للبدء' : 'Add your first table to get started'} action={<Button icon={FiPlus} onClick={openCreate}>{isRTL ? 'إضافة طاولة' : 'Add Table'}</Button>} />
        ) : (
          <div className="grid gap-4 [grid-template-columns:repeat(auto-fill,minmax(140px,1fr))]">
            <AnimatePresence>
              {filtered.map((tb) => (
                <motion.div
                  key={tb.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -4 }}
                  className={`relative card p-4 flex flex-col items-center gap-2 text-center transition-shadow ${
                    tb.status === 'occupied' ? 'hover:shadow-[0_0_0_1px_rgba(239,68,68,0.4),0_0_24px_-4px_rgba(239,68,68,0.35)]' :
                    tb.status === 'reserved' ? 'hover:shadow-[0_0_0_1px_rgba(245,158,11,0.4),0_0_24px_-4px_rgba(245,158,11,0.35)]' :
                    'hover:shadow-glow'
                  }`}
                >
                  <button
                    onClick={() => setMenuOpenId(menuOpenId === tb.id ? null : tb.id)}
                    className="absolute top-2 end-2 h-6 w-6 rounded-md text-txt-muted hover:bg-bg-hover flex items-center justify-center"
                  >
                    <FiMoreVertical size={14} />
                  </button>
                  <AnimatePresence>
                    {menuOpenId === tb.id && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        className="absolute top-8 end-2 z-20 w-40 bg-bg-card border border-border rounded-lg shadow-lift p-1"
                      >
                        <button onClick={() => { navigate('/pos'); setMenuOpenId(null) }} className="w-full flex items-center gap-2 px-3 py-2 text-xs text-txt-secondary hover:bg-bg-hover rounded-md"><FiShoppingBag size={13} />{isRTL ? 'فتح الطلب' : 'Open Order'}</button>
                        <button onClick={() => openEdit(tb)} className="w-full flex items-center gap-2 px-3 py-2 text-xs text-txt-secondary hover:bg-bg-hover rounded-md"><FiEdit2 size={13} />{t.common.edit}</button>
                        <button className="w-full flex items-center gap-2 px-3 py-2 text-xs text-txt-secondary hover:bg-bg-hover rounded-md"><FiMove size={13} />{isRTL ? 'نقل الطلب' : 'Move Order'}</button>
                        <button className="w-full flex items-center gap-2 px-3 py-2 text-xs text-txt-secondary hover:bg-bg-hover rounded-md"><FiLink size={13} />{isRTL ? 'دمج الطاولات' : 'Merge Tables'}</button>
                        <button onClick={() => { setDeleteTarget(tb); setMenuOpenId(null) }} className="w-full flex items-center gap-2 px-3 py-2 text-xs text-danger hover:bg-danger-bg rounded-md"><FiTrash2 size={13} />{t.common.delete}</button>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="text-3xl mt-2">🪑</div>
                  <p className="text-lg font-bold text-txt">{tb.number}</p>
                  <StatusBadge status={tb.status} isRTL={isRTL} />
                  {tb.status === 'occupied' && <p className="text-xs text-secondary-light font-semibold">{formatCurrency(tb.total)}</p>}
                  <button onClick={() => navigate('/pos')} className="text-[11px] text-primary-400 hover:text-primary-300 font-medium mt-1">
                    {isRTL ? 'فتح الطلب ←' : 'Open Order →'}
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingTable ? (isRTL ? 'تعديل الطاولة' : 'Edit Table') : (isRTL ? 'إضافة طاولة جديدة' : 'Add New Table')}
        size="sm"
        footer={
          <>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>{t.common.cancel}</Button>
            <Button onClick={handleSubmit(onSubmit)}>{t.common.save}</Button>
          </>
        }
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label={isRTL ? 'اسم الطاولة' : 'Table Name'} {...register('name', { required: true })} />
          <Input label={isRTL ? 'رقم الطاولة' : 'Table Number'} type="number" {...register('number', { required: true })} />
          <Select label={isRTL ? 'المنطقة' : 'Area'} {...register('area')}>
            {Object.entries(AREA_LABELS).map(([k, v]) => <option key={k} value={k}>{isRTL ? v.ar : v.en}</option>)}
          </Select>
          <Select label={t.common.status} {...register('status')}>
            <option value="available">{isRTL ? 'متاحة' : 'Available'}</option>
            <option value="occupied">{isRTL ? 'مشغولة' : 'Occupied'}</option>
            <option value="reserved">{isRTL ? 'محجوزة' : 'Reserved'}</option>
            <option value="disabled">{isRTL ? 'معطلة' : 'Disabled'}</option>
          </Select>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => { deleteTable(deleteTarget.id); toast.success(isRTL ? 'تم حذف الطاولة' : 'Table deleted') }}
        title={isRTL ? 'حذف الطاولة' : 'Delete Table'}
        message={isRTL ? `هل أنت متأكد من حذف طاولة رقم ${deleteTarget?.number}؟` : `Are you sure you want to delete table #${deleteTarget?.number}?`}
      />
    </MainLayout>
  )
}
