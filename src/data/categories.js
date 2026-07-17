export const categories = [
  { id: 'c1', name: 'مشروبات ساخنة', nameEn: 'Hot Drinks', icon: '☕', color: '#F59E0B', active: true, order: 1 },
  { id: 'c2', name: 'مشروبات باردة', nameEn: 'Cold Drinks', icon: '🥤', color: '#3B82F6', active: true, order: 2 },
  { id: 'c3', name: 'العصائر الطبيعية', nameEn: 'Fresh Juice', icon: '🧃', color: '#22C55E', active: true, order: 3 },
  { id: 'c4', name: 'الحلويات', nameEn: 'Desserts', icon: '🍰', color: '#8B5CF6', active: true, order: 4 },
  { id: 'c5', name: 'الوجبات الخفيفة', nameEn: 'Snacks', icon: '🥪', color: '#F97316', active: true, order: 5 },
  { id: 'c6', name: 'الإضافات', nameEn: 'Add-ons', icon: '➕', color: '#10B981', active: true, order: 6 },
  { id: 'c7', name: 'وجبات رئيسية', nameEn: 'Breakfast', icon: '🍳', color: '#EF4444', active: false, order: 7 },
]

export const categoryById = (id) => categories.find((c) => c.id === id)
