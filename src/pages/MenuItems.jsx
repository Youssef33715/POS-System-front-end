import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import {
  FiPlus, FiGrid, FiList, FiEdit2, FiTrash2, FiEye, FiCopy, FiEyeOff,
  FiUploadCloud, FiImage,
} from 'react-icons/fi'
import { motion } from 'framer-motion'
import MainLayout from '../components/layout/MainLayout'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import DataTable from '../components/ui/DataTable'
import Pagination from '../components/ui/Pagination'
import Toggle from '../components/ui/Toggle'
import { SearchInput } from '../components/ui/SearchInput'
import { Input, Textarea, Select } from '../components/ui/Input'
import { useLang } from '../context/LanguageContext'
import { useAppData } from '../context/AppDataContext'
import { formatCurrency } from '../utils/format'

export default function MenuItems() {
  const { isRTL, t } = useLang()
  const { products, categories, addProduct, updateProduct, deleteProduct } = useAppData()

  const [view, setView] = useState('table')
  const [query, setQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [availFilter, setAvailFilter] = useState('all')
  const [page, setPage] = useState(1)
  const pageSize = 8
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)

  const { register, handleSubmit, reset, watch, setValue } = useForm()
  const available = watch('available')
  const featured = watch('featured')

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const q = query.trim()
      const matchesQuery = !q || p.name.includes(q) || p.nameEn.toLowerCase().includes(q.toLowerCase())
      const matchesCat = categoryFilter === 'all' || p.categoryId === categoryFilter
      const matchesAvail = availFilter === 'all' || (availFilter === 'available' ? p.available : !p.available)
      return matchesQuery && matchesCat && matchesAvail
    })
  }, [products, query, categoryFilter, availFilter])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize)

  const stats = useMemo(() => ({
    total: products.length,
    available: products.filter((p) => p.available).length,
    unavailable: products.filter((p) => !p.available).length,
    categories: categories.length,
  }), [products, categories])

  const openCreate = () => {
    setEditing(null)
    reset({ name: '', nameEn: '', desc: '', categoryId: categories[0]?.id, price: '', discountPrice: '', prepTime: '', calories: '', available: true, featured: false })
    setModalOpen(true)
  }
  const openEdit = (p) => {
    setEditing(p)
    reset({ ...p })
    setModalOpen(true)
  }

  const onSubmit = (data) => {
    const payload = { ...data, price: Number(data.price), discountPrice: data.discountPrice ? Number(data.discountPrice) : null, emoji: data.emoji || '🍽️' }
    if (editing) {
      updateProduct(editing.id, payload)
      toast.success(isRTL ? 'تم تحديث الصنف' : 'Product updated')
    } else {
      addProduct(payload)
      toast.success(isRTL ? 'تمت إضافة الصنف' : 'Product added')
    }
    setModalOpen(false)
  }

  const categoryName = (id) => {
    const c = categories.find((c) => c.id === id)
    return c ? (isRTL ? c.name : c.nameEn) : '-'
  }

  const columns = [
    { key: 'image', label: isRTL ? 'الصورة' : 'Image', render: (r) => <div className="h-10 w-10 rounded-lg bg-bg-hover flex items-center justify-center text-xl">{r.emoji}</div> },
    { key: 'name', label: isRTL ? 'اسم الصنف' : 'Name', render: (r) => <span className="font-medium text-txt">{isRTL ? r.name : r.nameEn}</span> },
    { key: 'category', label: isRTL ? 'القسم' : 'Category', render: (r) => categoryName(r.categoryId) },
    { key: 'price', label: isRTL ? 'السعر' : 'Price', render: (r) => formatCurrency(r.discountPrice ?? r.price) },
    { key: 'available', label: isRTL ? 'التوفر' : 'Availability', render: (r) => (
      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${r.available ? 'bg-success-bg text-success' : 'bg-danger-bg text-danger'}`}>
        {r.available ? (isRTL ? 'متوفر' : 'Available') : (isRTL ? 'غير متوفر' : 'Unavailable')}
      </span>
    ) },
    { key: 'actions', label: t.common.actions, render: (r) => (
      <div className="flex items-center gap-1.5">
        <button className="h-7 w-7 rounded-md bg-bg-hover text-info flex items-center justify-center"><FiEye size={13} /></button>
        <button onClick={() => openEdit(r)} className="h-7 w-7 rounded-md bg-bg-hover text-primary-400 flex items-center justify-center"><FiEdit2 size={13} /></button>
        <button onClick={() => { updateProduct(r.id, { available: !r.available }); toast.success(isRTL ? 'تم تحديث الحالة' : 'Status updated') }} className="h-7 w-7 rounded-md bg-bg-hover text-warning flex items-center justify-center"><FiEyeOff size={13} /></button>
        <button onClick={() => setDeleteTarget(r)} className="h-7 w-7 rounded-md bg-bg-hover text-danger flex items-center justify-center"><FiTrash2 size={13} /></button>
      </div>
    ) },
  ]

  return (
    <MainLayout title={isRTL ? 'الأصناف' : 'Menu Items'} subtitle={isRTL ? 'إضافة وتعديل وحذف الأصناف' : 'Add, edit and remove products'}>
      <div className="space-y-5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card><p className="text-xs text-txt-secondary">{isRTL ? 'إجمالي الأصناف' : 'Total Products'}</p><p className="text-xl font-bold text-txt mt-1">{stats.total}</p></Card>
          <Card><p className="text-xs text-txt-secondary">{isRTL ? 'متوفرة' : 'Available'}</p><p className="text-xl font-bold text-success mt-1">{stats.available}</p></Card>
          <Card><p className="text-xs text-txt-secondary">{isRTL ? 'غير متوفرة' : 'Unavailable'}</p><p className="text-xl font-bold text-danger mt-1">{stats.unavailable}</p></Card>
          <Card><p className="text-xs text-txt-secondary">{isRTL ? 'عدد الأقسام' : 'Categories'}</p><p className="text-xl font-bold text-txt mt-1">{stats.categories}</p></Card>
        </div>

        <Card className="!p-4">
          <div className="flex flex-col lg:flex-row gap-3 mb-4">
            <SearchInput value={query} onChange={setQuery} placeholder={isRTL ? 'ابحث عن صنف...' : 'Search product...'} className="flex-1" />
            <Select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="lg:w-48">
              <option value="all">{isRTL ? 'كل الأقسام' : 'All categories'}</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{isRTL ? c.name : c.nameEn}</option>)}
            </Select>
            <Select value={availFilter} onChange={(e) => setAvailFilter(e.target.value)} className="lg:w-48">
              <option value="all">{isRTL ? 'كل الحالات' : 'All'}</option>
              <option value="available">{isRTL ? 'متوفر' : 'Available'}</option>
              <option value="unavailable">{isRTL ? 'غير متوفر' : 'Unavailable'}</option>
            </Select>
            <div className="flex items-center gap-1 bg-bg-sidebar border border-border rounded-lg p-1">
              <button onClick={() => setView('table')} className={`h-9 w-9 rounded-md flex items-center justify-center transition-colors ${view === 'table' ? 'bg-primary-600 text-white' : 'text-txt-secondary'}`}><FiList size={15} /></button>
              <button onClick={() => setView('grid')} className={`h-9 w-9 rounded-md flex items-center justify-center transition-colors ${view === 'grid' ? 'bg-primary-600 text-white' : 'text-txt-secondary'}`}><FiGrid size={15} /></button>
            </div>
            <Button icon={FiPlus} onClick={openCreate}>{isRTL ? 'إضافة صنف' : 'Add Product'}</Button>
          </div>

          {view === 'table' ? (
            <>
              <DataTable columns={columns} data={paged} emptyTitle={isRTL ? 'لا توجد أصناف' : 'No products'} />
              <Pagination page={page} totalPages={totalPages} onChange={setPage} />
            </>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
              {paged.map((p) => (
                <motion.div key={p.id} whileHover={{ y: -4 }} className="card p-4 flex flex-col gap-2">
                  <div className="h-20 rounded-lg bg-bg-hover flex items-center justify-center text-4xl">{p.emoji}</div>
                  <p className="text-sm font-semibold text-txt truncate">{isRTL ? p.name : p.nameEn}</p>
                  <p className="text-xs text-txt-muted truncate">{categoryName(p.categoryId)}</p>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-secondary-light font-bold text-sm">{formatCurrency(p.discountPrice ?? p.price)}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${p.available ? 'bg-success-bg text-success' : 'bg-danger-bg text-danger'}`}>
                      {p.available ? (isRTL ? 'متوفر' : 'Available') : (isRTL ? 'غير متوفر' : 'Unavailable')}
                    </span>
                  </div>
                  <div className="flex gap-1.5 mt-2">
                    <button onClick={() => openEdit(p)} className="flex-1 h-8 rounded-md bg-bg-hover text-primary-400 flex items-center justify-center"><FiEdit2 size={13} /></button>
                    <button onClick={() => setDeleteTarget(p)} className="flex-1 h-8 rounded-md bg-bg-hover text-danger flex items-center justify-center"><FiTrash2 size={13} /></button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </Card>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? (isRTL ? 'تعديل الصنف' : 'Edit Product') : (isRTL ? 'إضافة صنف جديد' : 'Add Product')}
        size="lg"
        footer={<>
          <Button variant="ghost" onClick={() => setModalOpen(false)}>{t.common.cancel}</Button>
          <Button onClick={handleSubmit(onSubmit)}>{t.common.save}</Button>
        </>}
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="flex items-center gap-4 p-4 border border-dashed border-border rounded-lg">
            <div className="h-16 w-16 rounded-lg bg-bg-hover flex items-center justify-center text-3xl shrink-0">{watch('emoji') || '🍽️'}</div>
            <div className="flex-1">
              <p className="text-sm text-txt-secondary mb-1">{isRTL ? 'اختر رمزًا تعبيريًا كصورة أو ارفع صورة' : 'Pick an emoji as image or upload a photo'}</p>
              <div className="flex gap-2 flex-wrap">
                {['☕','🥤','🍰','🥪','🧃','🍹','🧇'].map((e) => (
                  <button type="button" key={e} onClick={() => setValue('emoji', e)} className="h-9 w-9 rounded-lg bg-bg-hover hover:bg-primary-600/20 flex items-center justify-center text-lg">{e}</button>
                ))}
                <button type="button" className="h-9 px-3 rounded-lg border border-border text-xs text-txt-secondary flex items-center gap-1.5"><FiUploadCloud size={13} />{isRTL ? 'رفع صورة' : 'Upload'}</button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label={isRTL ? 'اسم الصنف (عربي)' : 'Name (Arabic)'} {...register('name', { required: true })} />
            <Input label={isRTL ? 'اسم الصنف (إنجليزي)' : 'Name (English)'} {...register('nameEn', { required: true })} />
          </div>
          <Textarea label={isRTL ? 'الوصف' : 'Description'} {...register('desc')} />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Select label={isRTL ? 'القسم' : 'Category'} {...register('categoryId')}>
              {categories.map((c) => <option key={c.id} value={c.id}>{isRTL ? c.name : c.nameEn}</option>)}
            </Select>
            <Input label={isRTL ? 'السعر' : 'Price'} type="number" step="0.01" {...register('price', { required: true })} />
            <Input label={isRTL ? 'سعر الخصم' : 'Discount Price'} type="number" step="0.01" {...register('discountPrice')} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label={isRTL ? 'وقت التحضير (دقيقة)' : 'Prep Time (min)'} type="number" {...register('prepTime')} />
            <Input label={isRTL ? 'السعرات الحرارية (اختياري)' : 'Calories (optional)'} type="number" {...register('calories')} />
          </div>
          <div className="flex items-center gap-8 pt-1">
            <Toggle checked={!!available} onChange={(v) => setValue('available', v)} label={isRTL ? 'متوفر' : 'Available'} />
            <Toggle checked={!!featured} onChange={(v) => setValue('featured', v)} label={isRTL ? 'مميز' : 'Featured'} />
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => { deleteProduct(deleteTarget.id); toast.success(isRTL ? 'تم حذف الصنف' : 'Product deleted') }}
        title={isRTL ? 'حذف الصنف' : 'Delete Product'}
        message={isRTL ? `هل أنت متأكد من حذف "${deleteTarget?.name}"؟` : `Delete "${deleteTarget?.nameEn}"?`}
      />
    </MainLayout>
  )
}
