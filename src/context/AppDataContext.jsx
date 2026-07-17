import { createContext, useContext, useState } from 'react'
import { categories as initialCategories } from '../data/categories'
import { products as initialProducts } from '../data/products'
import { tables as initialTables } from '../data/tables'
import { orders as initialOrders } from '../data/orders'
import { employees as initialEmployees } from '../data/employees'

const AppDataContext = createContext(null)

export function AppDataProvider({ children }) {
  const [categories, setCategories] = useState(initialCategories)
  const [products, setProducts] = useState(initialProducts)
  const [tables, setTables] = useState(initialTables)
  const [orders, setOrders] = useState(initialOrders)
  const [employees, setEmployees] = useState(initialEmployees)

  const addCategory = (cat) => setCategories((p) => [{ ...cat, id: `c${Date.now()}` }, ...p])
  const updateCategory = (id, patch) => setCategories((p) => p.map((c) => (c.id === id ? { ...c, ...patch } : c)))
  const deleteCategory = (id) => setCategories((p) => p.filter((c) => c.id !== id))

  const addProduct = (prod) => setProducts((p) => [{ ...prod, id: `p${Date.now()}`, sold: 0 }, ...p])
  const updateProduct = (id, patch) => setProducts((p) => p.map((x) => (x.id === id ? { ...x, ...patch } : x)))
  const deleteProduct = (id) => setProducts((p) => p.filter((x) => x.id !== id))

  const addTable = (tbl) => setTables((p) => [...p, { ...tbl, id: `t${Date.now()}`, status: 'available', total: 0 }])
  const updateTable = (id, patch) => setTables((p) => p.map((t) => (t.id === id ? { ...t, ...patch } : t)))
  const deleteTable = (id) => setTables((p) => p.filter((t) => t.id !== id))

  const addEmployee = (emp) => setEmployees((p) => [{ ...emp, id: `e${Date.now()}` }, ...p])
  const updateEmployee = (id, patch) => setEmployees((p) => p.map((e) => (e.id === id ? { ...e, ...patch } : e)))
  const deleteEmployee = (id) => setEmployees((p) => p.filter((e) => e.id !== id))

  return (
    <AppDataContext.Provider
      value={{
        categories, addCategory, updateCategory, deleteCategory,
        products, addProduct, updateProduct, deleteProduct,
        tables, addTable, updateTable, deleteTable, setTables,
        orders, setOrders,
        employees, addEmployee, updateEmployee, deleteEmployee,
      }}
    >
      {children}
    </AppDataContext.Provider>
  )
}

export const useAppData = () => useContext(AppDataContext)
