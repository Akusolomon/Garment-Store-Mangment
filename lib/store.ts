// Mock data types
export interface Product {
  id: string
  name: string
  category: string
  size: string
  price: number
  quantity: number
}

export interface Customer {
  id: string
  name: string
  phone: string
  address: string
}

export interface SaleDetail {
  id: string
  saleId: string
  productId: string
  quantity: number
  unitPrice: number
}

export interface Sale {
  id: string
  customerId: string
  saleDate: string
  totalAmount: number
  items: SaleDetail[]
}

// Mock initial data
const INITIAL_PRODUCTS: Product[] = [
  { id: '1', name: 'Cotton T-Shirt', category: 'Tops', size: 'M', price: 500, quantity: 50 },
  { id: '2', name: 'Denim Jeans', category: 'Bottoms', size: '32', price: 1500, quantity: 30 },
  { id: '3', name: 'Casual Shirt', category: 'Tops', size: 'L', price: 800, quantity: 40 },
  { id: '4', name: 'Cargo Pants', category: 'Bottoms', size: '34', price: 1200, quantity: 25 },
  { id: '5', name: 'Summer Dress', category: 'Dresses', size: 'S', price: 1800, quantity: 20 },
  { id: '6', name: 'Polo Shirt', category: 'Tops', size: 'M', price: 900, quantity: 35 },
  { id: '7', name: 'Formal Pants', category: 'Bottoms', size: '36', price: 2000, quantity: 15 },
  { id: '8', name: 'Hoodie', category: 'Tops', size: 'L', price: 1100, quantity: 28 },
  { id: '9', name: 'Shorts', category: 'Bottoms', size: 'M', price: 600, quantity: 45 },
  { id: '10', name: 'Evening Gown', category: 'Dresses', size: 'M', price: 3500, quantity: 10 },
]

const INITIAL_CUSTOMERS: Customer[] = [
  { id: '1', name: 'Ahmed Hassan', phone: '03001234567', address: '123 Main St, Karachi' },
  { id: '2', name: 'Fatima Khan', phone: '03009876543', address: '456 Park Ave, Lahore' },
  { id: '3', name: 'Ali Raza', phone: '03005555555', address: '789 Market Rd, Islamabad' },
  { id: '4', name: 'Sara Ahmed', phone: '03002222222', address: '321 Shopping Center, Karachi' },
  { id: '5', name: 'Hassan Ali', phone: '03003333333', address: '654 Business Plaza, Lahore' },
]

const INITIAL_SALES: Sale[] = [
  {
    id: '1',
    customerId: '1',
    saleDate: '2024-07-10',
    totalAmount: 1500,
    items: [
      { id: '1', saleId: '1', productId: '1', quantity: 2, unitPrice: 500 },
      { id: '2', saleId: '1', productId: '2', quantity: 1, unitPrice: 1500 },
    ],
  },
  {
    id: '2',
    customerId: '2',
    saleDate: '2024-07-11',
    totalAmount: 1400,
    items: [
      { id: '3', saleId: '2', productId: '3', quantity: 1, unitPrice: 800 },
      { id: '4', saleId: '2', productId: '9', quantity: 1, unitPrice: 600 },
    ],
  },
  {
    id: '3',
    customerId: '3',
    saleDate: '2024-07-12',
    totalAmount: 5200,
    items: [
      { id: '5', saleId: '3', productId: '10', quantity: 1, unitPrice: 3500 },
      { id: '6', saleId: '3', productId: '3', quantity: 2, unitPrice: 800 },
    ],
  },
]

// Store operations
export const getStore = () => {
  if (typeof window === 'undefined') {
    return {
      products: INITIAL_PRODUCTS,
      customers: INITIAL_CUSTOMERS,
      sales: INITIAL_SALES,
    }
  }

  const stored = localStorage.getItem('garmentShopData')
  if (stored) {
    return JSON.parse(stored)
  }

  const initialStore = {
    products: INITIAL_PRODUCTS,
    customers: INITIAL_CUSTOMERS,
    sales: INITIAL_SALES,
  }

  localStorage.setItem('garmentShopData', JSON.stringify(initialStore))
  return initialStore
}

export const saveStore = (data: {
  products: Product[]
  customers: Customer[]
  sales: Sale[]
}) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('garmentShopData', JSON.stringify(data))
  }
}

export const generateId = () => {
  return Date.now().toString()
}
