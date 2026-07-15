'use client'

import { useState, useEffect } from 'react'
import { getStore, saveStore, generateId, type Product, type Customer, type Sale, type SaleDetail } from '@/lib/store'

export const useStore = () => {
  const [products, setProducts] = useState<Product[]>([])
  const [customers, setCustomers] = useState<Customer[]>([])
  const [sales, setSales] = useState<Sale[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  // Initialize from localStorage
  useEffect(() => {
    const data = getStore()
    setProducts(data.products)
    setCustomers(data.customers)
    setSales(data.sales)
    setIsLoaded(true)
  }, [])

  // Save to localStorage when data changes
  useEffect(() => {
    if (isLoaded) {
      saveStore({ products, customers, sales })
    }
  }, [products, customers, sales, isLoaded])

  // Product operations
  const addProduct = (product: Omit<Product, 'id'>) => {
    const newProduct: Product = { ...product, id: generateId() }
    setProducts([...products, newProduct])
    return newProduct
  }

  const updateProduct = (id: string, product: Omit<Product, 'id'>) => {
    setProducts(products.map((p) => (p.id === id ? { ...product, id } : p)))
  }

  const deleteProduct = (id: string) => {
    setProducts(products.filter((p) => p.id !== id))
  }

  const searchProducts = (query: string) => {
    if (!query) return products
    const lower = query.toLowerCase()
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(lower) ||
        p.category.toLowerCase().includes(lower) ||
        p.size.toLowerCase().includes(lower)
    )
  }

  // Customer operations
  const addCustomer = (customer: Omit<Customer, 'id'>) => {
    const newCustomer: Customer = { ...customer, id: generateId() }
    setCustomers([...customers, newCustomer])
    return newCustomer
  }

  const updateCustomer = (id: string, customer: Omit<Customer, 'id'>) => {
    setCustomers(customers.map((c) => (c.id === id ? { ...customer, id } : c)))
  }

  const deleteCustomer = (id: string) => {
    setCustomers(customers.filter((c) => c.id !== id))
  }

  const searchCustomers = (query: string) => {
    if (!query) return customers
    const lower = query.toLowerCase()
    return customers.filter(
      (c) =>
        c.name.toLowerCase().includes(lower) ||
        c.phone.includes(query) ||
        c.address.toLowerCase().includes(lower)
    )
  }

  // Sale operations
  const addSale = (customerId: string, items: { productId: string; quantity: number }[]) => {
    let totalAmount = 0
    const saleItems: SaleDetail[] = []

    // Create sale items and calculate total
    items.forEach((item) => {
      const product = products.find((p) => p.id === item.productId)
      if (product) {
        const itemTotal = product.price * item.quantity
        totalAmount += itemTotal
        saleItems.push({
          id: generateId(),
          saleId: '',
          productId: item.productId,
          quantity: item.quantity,
          unitPrice: product.price,
        })
      }
    })

    const newSale: Sale = {
      id: generateId(),
      customerId,
      saleDate: new Date().toISOString().split('T')[0],
      totalAmount,
      items: saleItems.map((item) => ({ ...item, saleId: '' })),
    }

    // Update sale items with correct saleId
    newSale.items = newSale.items.map((item) => ({ ...item, saleId: newSale.id }))

    // Update product quantities
    items.forEach((item) => {
      setProducts(
        products.map((p) =>
          p.id === item.productId ? { ...p, quantity: p.quantity - item.quantity } : p
        )
      )
    })

    setSales([...sales, newSale])
    return newSale
  }

  const getSaleDetails = (saleId: string) => {
    const sale = sales.find((s) => s.id === saleId)
    if (!sale) return null

    const customer = customers.find((c) => c.id === sale.customerId)
    return { sale, customer }
  }

  const getTotalSales = () => {
    return sales.reduce((sum, sale) => sum + sale.totalAmount, 0)
  }

  const getTotalStockValue = () => {
    return products.reduce((sum, p) => sum + p.price * p.quantity, 0)
  }

  const getProductById = (id: string) => {
    return products.find((p) => p.id === id)
  }

  const getCustomerById = (id: string) => {
    return customers.find((c) => c.id === id)
  }

  return {
    // State
    products,
    customers,
    sales,
    isLoaded,

    // Product operations
    addProduct,
    updateProduct,
    deleteProduct,
    searchProducts,
    getProductById,

    // Customer operations
    addCustomer,
    updateCustomer,
    deleteCustomer,
    searchCustomers,
    getCustomerById,

    // Sale operations
    addSale,
    getSaleDetails,
    getTotalSales,
    getTotalStockValue,
  }
}
