import { createContext, useContext, useMemo, useState } from 'react'
import toast from 'react-hot-toast'

const OrderContext = createContext(null)

const TAX_RATE = 0.14

export function OrderProvider({ children }) {
  const [tableNumber, setTableNumber] = useState(5)
  const [customerName, setCustomerName] = useState('')
  const [items, setItems] = useState([])
  const [orderNote, setOrderNote] = useState('')
  const [discount, setDiscount] = useState(0)

  const addItem = (product) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === product.id)
      if (existing) {
        return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i))
      }
      return [...prev, { ...product, qty: 1, notes: '' }]
    })
    toast.success(`تمت إضافة ${product.name}`, { id: `add-${product.id}` })
  }

  const incrementItem = (id) => setItems((prev) => prev.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i)))
  const decrementItem = (id) =>
    setItems((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty - 1 } : i))
        .filter((i) => i.qty > 0)
    )
  const removeItem = (id) => setItems((prev) => prev.filter((i) => i.id !== id))
  const clearOrder = () => {
    setItems([])
    setCustomerName('')
    setOrderNote('')
    setDiscount(0)
  }

  const subtotal = useMemo(() => items.reduce((s, i) => s + (i.discountPrice ?? i.price) * i.qty, 0), [items])
  const tax = useMemo(() => Math.round(subtotal * TAX_RATE * 100) / 100, [subtotal])
  const total = useMemo(() => Math.max(subtotal + tax - discount, 0), [subtotal, tax, discount])

  return (
    <OrderContext.Provider
      value={{
        tableNumber, setTableNumber,
        customerName, setCustomerName,
        items, addItem, incrementItem, decrementItem, removeItem, clearOrder,
        orderNote, setOrderNote,
        discount, setDiscount,
        subtotal, tax, total,
      }}
    >
      {children}
    </OrderContext.Provider>
  )
}

export const useOrder = () => useContext(OrderContext)
