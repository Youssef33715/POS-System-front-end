import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { FiPlus, FiEdit2, FiTrash2, FiEyeOff, FiEye, FiFolder } from 'react-icons/fi'
import { motion } from 'framer-motion'
import MainLayout from '../components/layout/MainLayout'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import Toggle from '../components/ui/Toggle'
import { SearchInput } from '../components/ui/SearchInput'
import { Input, Textarea } from '../components/ui/Input'
import EmptyState from '../components/ui/EmptyState'
import { useLang } from '../context/LanguageContext'
import { useAppData } from '../context/AppDataContext'

const ICONS = ['☕', '🥤', '🧃', '🍰', '🥪', '➕', '🍳', '🍹', '🥐']
const COLORS = ['#8B5CF6', '#F97316', '#22C55E', '#3B82F6', '#F59E0B', '#EF4444']

export default function Categories() {
  const { isRTL, t } = useLang()
  const { categories, products, addCategory, updateCategory, deleteCategory } = useAppData()

  const [query, setQuery] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)

  const { register, handleSubmit, reset, watch, setValue } = useForm()
  const visible = watch('active')
  const selectedIcon = watch('icon')
  const selectedColor = watch('color')

  const list = useMemo(() => {
    const base = query.trim() ? categories.filter((c) => c.name.includes(query) || c.nameEn.toLowerCase().includes(query.toLowerCase())) : categories
    return base
  }, [categories, query])

  const productCount = (id) => products.filter((p) => p.categoryId === id).length

  const stats = {
    total: categories.length,
    visible: categories.filter((c) => c.active).length,
    hidden: categories.filter((c) => !c.active).length,
  }

  const openCreate = () => {
    setEditing(null)
    reset({ name: '', nameEn: '', description: '', icon: '☕', color: COLORS[0], active: true, order: categories.length + 1 })
    setModalOpen(true)
  }
  const openEdit = (c) => { setEditing(c); reset({ ...c }); setModalOpen(true) }

  const onSubmit = (data) => {
    if (editing) {
      updateCategory(editing.id, data)
      toast.success(isRTL ? 'تم تحديث القسم' : 'Category updated')
    } else {
      addCategory(data)
      toast.success(isRTL ? 'تمت إضافة القسم' : 'Category added')
    }
    setModalOpen(false)
  }

  return (
    <MainLayout title={isRTL ? 'الأقسام' : 'Categories'} subtitle={isRTL ? 'إدارة أقسام القائمة' : 'Manage menu categories'}>
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 justify-between">
          <SearchInput value={query} onChange={setQuery} placeholder={isRTL ? 'البحث عن قسم...' : 'Search category...'} className="sm:max-w-xs" />
          <Button icon={FiPlus} onClick={openCreate}>{isRTL ? 'إضافة قسم جديد' : 'Add Category'}</Button>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <Card><p className="text-xs text-txt-secondary">{isRTL ? 'إجمالي الأقسام' : 'Total Categories'}</p><p className="text-xl font-bold text-txt mt-1">{stats.total}</p></Card>
          <Card><p className="text-xs text-txt-secondary">{isRTL ? 'ظاهرة' : 'Visible'}</p><p className="text-xl font-bold text-success mt-1">{stats.visible}</p></Card>
          <Card><p className="text-xs text-txt-secondary">{isRTL ? 'مخفية' : 'Hidden'}</p><p className="text-xl font-bold text-danger mt-1">{stats.hidden}</p></Card>
        </div>

        {list.length === 0 ? (
          <EmptyState icon={FiFolder} title={isRTL ? 'لا توجد أقسام' : 'No categories'} message={isRTL ? 'أضف أول قسم لمنتجاتك' : 'Add your first product category'} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {list.map((c, i) => (
              <motion.div key={c.id} layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}>
                <Card hover className="flex flex-col gap-3 relative">
                  <div className="flex items-start justify-between">
                    <div className="h-12 w-12 rounded-xl flex items-center justify-center text-2xl" style={{ background: `${c.color}22`, color: c.color }}>
                      {c.icon}
                    </div>
                    <span className={`text-[10px] px-2 py-1 rounded-full font-semibold ${c.active ? 'bg-success-bg text-success' : 'bg-bg-hover text-txt-muted'}`}>
                      {c.active ? (isRTL ? 'ظاهر' : 'Visible') : (isRTL ? 'مخفي' : 'Hidden')}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-txt">{isRTL ? c.name : c.nameEn}</p>
                    <p className="text-xs text-txt-muted mt-0.5">{productCount(c.id)} {isRTL ? 'صنف' : 'products'}</p>
                  </div>
                  <div className="flex gap-1.5 pt-2 border-t border-border">
                    <button onClick={() => openEdit(c)} className="flex-1 h-8 rounded-md bg-bg-hover text-primary-400 flex items-center justify-center text-xs gap-1"><FiEdit2 size={12} />{t.common.edit}</button>
                    <button onClick={() => updateCategory(c.id, { active: !c.active })} className="flex-1 h-8 rounded-md bg-bg-hover text-warning flex items-center justify-center text-xs gap-1">
                      {c.active ? <FiEyeOff size={12} /> : <FiEye size={12} />}
                    </button>
                    <button onClick={() => setDeleteTarget(c)} className="flex-1 h-8 rounded-md bg-bg-hover text-danger flex items-center justify-center text-xs gap-1"><FiTrash2 size={12} /></button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? (isRTL ? 'تعديل القسم' : 'Edit Category') : (isRTL ? 'إضافة قسم جديد' : 'Create Category')}
        size="md"
        footer={<>
          <Button variant="ghost" onClick={() => setModalOpen(false)}>{t.common.cancel}</Button>
          <Button onClick={handleSubmit(onSubmit)}>{t.common.save}</Button>
        </>}
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label={isRTL ? 'اسم القسم (عربي)' : 'Name (Arabic)'} {...register('name', { required: true })} />
            <Input label={isRTL ? 'اسم القسم (إنجليزي)' : 'Name (English)'} {...register('nameEn', { required: true })} />
          </div>
          <Textarea label={isRTL ? 'الوصف' : 'Description'} {...register('description')} />

          <div>
            <p className="text-sm font-medium text-txt-secondary mb-1.5">{isRTL ? 'الأيقونة' : 'Icon'}</p>
            <div className="flex flex-wrap gap-2">
              {ICONS.map((icon) => (
                <button type="button" key={icon} onClick={() => setValue('icon', icon)} className={`h-10 w-10 rounded-lg flex items-center justify-center text-lg border transition-colors ${selectedIcon === icon ? 'border-primary-500 bg-primary-600/20' : 'border-border bg-bg-sidebar'}`}>
                  {icon}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-txt-secondary mb-1.5">{isRTL ? 'لون الثيم' : 'Color Theme'}</p>
            <div className="flex flex-wrap gap-2">
              {COLORS.map((color) => (
                <button type="button" key={color} onClick={() => setValue('color', color)} className={`h-8 w-8 rounded-full border-2 transition-transform ${selectedColor === color ? 'scale-110 border-white' : 'border-transparent'}`} style={{ background: color }} />
              ))}
            </div>
          </div>

          <Input label={isRTL ? 'ترتيب العرض' : 'Display Order'} type="number" {...register('order')} />
          <Toggle checked={!!visible} onChange={(v) => setValue('active', v)} label={isRTL ? 'ظاهر' : 'Visible'} />
        </form>
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => { deleteCategory(deleteTarget.id); toast.success(isRTL ? 'تم حذف القسم' : 'Category deleted') }}
        title={isRTL ? 'حذف القسم' : 'Delete Category'}
        message={isRTL ? `هل أنت متأكد من حذف "${deleteTarget?.name}"؟` : `Delete "${deleteTarget?.nameEn}"?`}
      />
    </MainLayout>
  )
}
