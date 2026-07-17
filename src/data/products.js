// Using emoji-based "images" so the project has zero external asset dependencies.
export const products = [
  { id: 'p1', name: 'قهوة أمريكانو', nameEn: 'Americano', categoryId: 'c1', price: 30, discountPrice: null, emoji: '☕', desc: 'قهوة أمريكانو غنية ومحمصة بعناية', available: true, featured: true, sold: 45, prepTime: 4, calories: 15 },
  { id: 'p2', name: 'لاتيه', nameEn: 'Latte', categoryId: 'c1', price: 35, discountPrice: null, emoji: '🥛', desc: 'قهوة لاتيه بالحليب المخفوق الكريمي', available: true, featured: true, sold: 38, prepTime: 5, calories: 190 },
  { id: 'p3', name: 'كابتشينو', nameEn: 'Cappuccino', categoryId: 'c1', price: 35, discountPrice: null, emoji: '☕', desc: 'كابتشينو كلاسيكي برغوة كثيفة', available: true, featured: false, sold: 25, prepTime: 5, calories: 170 },
  { id: 'p4', name: 'موكا', nameEn: 'Mocha', categoryId: 'c1', price: 38, discountPrice: null, emoji: '🍫', desc: 'مزيج القهوة والشوكولاتة الفاخرة', available: true, featured: false, sold: 20, prepTime: 6, calories: 260 },
  { id: 'p5', name: 'شاي أخضر', nameEn: 'Green Tea', categoryId: 'c1', price: 20, discountPrice: null, emoji: '🍵', desc: 'شاي أخضر طبيعي منعش', available: true, featured: false, sold: 12, prepTime: 3, calories: 5 },
  { id: 'p6', name: 'أسبريسو', nameEn: 'Espresso', categoryId: 'c1', price: 25, discountPrice: null, emoji: '☕', desc: 'شوت أسبريسو مركّز وقوي', available: true, featured: false, sold: 18, prepTime: 2, calories: 5 },
  { id: 'p7', name: 'شيكولاتة ساخنة', nameEn: 'Hot Chocolate', categoryId: 'c1', price: 30, discountPrice: null, emoji: '🍫', desc: 'شيكولاتة ساخنة كريمية مع كريمة مخفوقة', available: true, featured: false, sold: 14, prepTime: 5, calories: 320 },
  { id: 'p8', name: 'عصير برتقال', nameEn: 'Orange Juice', categoryId: 'c3', price: 40, discountPrice: null, emoji: '🍊', desc: 'عصير برتقال طازج 100%', available: true, featured: false, sold: 28, prepTime: 3, calories: 110 },
  { id: 'p9', name: 'عصير ليمون بالنعناع', nameEn: 'Lemon Mint', categoryId: 'c3', price: 35, discountPrice: null, emoji: '🍋', desc: 'ليمون منعش بالنعناع الطازج', available: true, featured: false, sold: 22, prepTime: 3, calories: 90 },
  { id: 'p10', name: 'موهيتو', nameEn: 'Mojito', categoryId: 'c2', price: 45, discountPrice: 40, emoji: '🍹', desc: 'موهيتو بدون كحول منعش', available: true, featured: true, sold: 30, prepTime: 4, calories: 120 },
  { id: 'p11', name: 'مياه معدنية', nameEn: 'Mineral Water', categoryId: 'c2', price: 10, discountPrice: null, emoji: '💧', desc: 'مياه معدنية باردة', available: false, featured: false, sold: 60, prepTime: 1, calories: 0 },
  { id: 'p12', name: 'آيس كوفي', nameEn: 'Iced Coffee', categoryId: 'c2', price: 38, discountPrice: null, emoji: '🧊', desc: 'قهوة مثلجة منعشة', available: true, featured: false, sold: 33, prepTime: 4, calories: 140 },
  { id: 'p13', name: 'وافل', nameEn: 'Waffle', categoryId: 'c4', price: 70, discountPrice: null, emoji: '🧇', desc: 'وافل مقرمش مع آيس كريم وعسل', available: true, featured: true, sold: 30, prepTime: 10, calories: 480 },
  { id: 'p14', name: 'تشيز كيك', nameEn: 'Cheesecake', categoryId: 'c4', price: 60, discountPrice: null, emoji: '🍰', desc: 'تشيز كيك كلاسيك بصوص التوت', available: true, featured: false, sold: 20, prepTime: 2, calories: 400 },
  { id: 'p15', name: 'براونيز', nameEn: 'Brownies', categoryId: 'c4', price: 55, discountPrice: null, emoji: '🍫', desc: 'براونيز شوكولاتة غني بالمكسرات', available: true, featured: false, sold: 18, prepTime: 2, calories: 350 },
  { id: 'p16', name: 'بان كيك', nameEn: 'Pancake', categoryId: 'c4', price: 65, discountPrice: null, emoji: '🥞', desc: 'بان كيك طري مع شراب القيقب', available: true, featured: false, sold: 16, prepTime: 8, calories: 420 },
  { id: 'p17', name: 'كرواسون', nameEn: 'Croissant', categoryId: 'c7', price: 28, discountPrice: null, emoji: '🥐', desc: 'كرواسون فرنسي طازج بالزبدة', available: true, featured: false, sold: 24, prepTime: 3, calories: 230 },
  { id: 'p18', name: 'مافن', nameEn: 'Muffin', categoryId: 'c7', price: 32, discountPrice: null, emoji: '🧁', desc: 'مافن بقطع الشوكولاتة', available: true, featured: false, sold: 19, prepTime: 2, calories: 340 },
  { id: 'p19', name: 'ساندويتش دجاج', nameEn: 'Chicken Sandwich', categoryId: 'c5', price: 70, discountPrice: null, emoji: '🥪', desc: 'ساندويتش دجاج مشوي مع خضار طازجة', available: true, featured: false, sold: 27, prepTime: 12, calories: 520 },
  { id: 'p20', name: 'بطاطس مقلية', nameEn: 'French Fries', categoryId: 'c5', price: 35, discountPrice: null, emoji: '🍟', desc: 'بطاطس مقرمشة مقلية طازجة', available: true, featured: false, sold: 31, prepTime: 8, calories: 380 },
]

export const productById = (id) => products.find((p) => p.id === id)
export const productsByCategory = (categoryId) =>
  categoryId === 'all' ? products : products.filter((p) => p.categoryId === categoryId)
