import { products } from './products'

const STATUSES = ['open', 'preparing', 'ready', 'completed', 'cancelled']
const PAYMENTS = ['cash', 'card', 'wallet']
const CASHIERS = ['أحمد محمد', 'سارة علي', 'محمد شعبان', 'رانيا أشرف']

function randomItems() {
  const count = Math.floor(Math.random() * 3) + 1
  const picked = []
  for (let i = 0; i < count; i++) {
    const p = products[Math.floor(Math.random() * products.length)]
    picked.push({ ...p, qty: Math.floor(Math.random() * 3) + 1, notes: '' })
  }
  return picked
}

export const orders = Array.from({ length: 42 }, (_, i) => {
  const id = 1052 - i
  const items = randomItems()
  const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0)
  const tax = Math.round(subtotal * 0.14)
  const status = STATUSES[Math.floor(Math.random() * STATUSES.length)]
  const hour = 9 + Math.floor(Math.random() * 12)
  const min = Math.floor(Math.random() * 60)
  return {
    id: `#${id}`,
    tableNumber: Math.floor(Math.random() * 24) + 1,
    customer: Math.random() > 0.6 ? 'زائر' : '-',
    cashier: CASHIERS[Math.floor(Math.random() * CASHIERS.length)],
    status,
    payment: PAYMENTS[Math.floor(Math.random() * PAYMENTS.length)],
    items,
    subtotal,
    discount: Math.random() > 0.7 ? 10 : 0,
    tax,
    service: 0,
    total: subtotal + tax - (Math.random() > 0.7 ? 10 : 0),
    date: '2026-07-16',
    time: `${String(hour).padStart(2, '0')}:${String(min).padStart(2, '0')}`,
    notes: Math.random() > 0.6 ? 'بدون سكر' : '',
  }
})
