'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/authContext'
import { useStore } from '@/hooks/useStore'
import { BarChart3, Users, ShoppingCart, DollarSign, LogOut } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import ProductsModule from '@/components/modules/ProductsModule'
import CustomersModule from '@/components/modules/CustomersModule'
import SalesModule from '@/components/modules/SalesModule'

export default function Dashboard() {
  const router = useRouter()
  const { user, isLoaded: authLoaded, logout } = useAuth()
  const { products, customers, sales, isLoaded, getTotalSales, getTotalStockValue } = useStore()
  const [activeTab, setActiveTab] = useState('dashboard')

  // Redirect to login if not authenticated and set default tab based on role
  useEffect(() => {
    if (authLoaded && !user) {
      router.push('/login')
    } else if (user?.role === 'customer') {
      setActiveTab('products')
    }
  }, [authLoaded, user, router])

  if (!isLoaded || !authLoaded || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-lg text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  const totalProducts = products.reduce((sum, p) => sum + p.quantity, 0)
  const totalSalesAmount = getTotalSales()
  const totalStockValue = getTotalStockValue()
  const totalCustomers = customers.length

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Garment Shop Manager</h1>
              <p className="text-sm text-muted-foreground mt-1">
                {user.role === 'admin' ? 'Admin Panel' : 'Customer - View Products'}
              </p>
            </div>
            <div className="flex flex-col items-end gap-3">
              <div className="text-right">
                <p className="text-sm font-medium text-foreground">{user.name}</p>
                <p className="text-xs text-muted-foreground">{user.email}</p>
                <p className="text-xs text-muted-foreground capitalize">{user.role}</p>
              </div>
              <Button variant="outline" size="sm" onClick={handleLogout} className="gap-2">
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          {/* Tabs Navigation */}
          <TabsList className={`grid w-full ${user.role === 'admin' ? 'grid-cols-4' : 'grid-cols-1'}`}>
            {user.role === 'admin' && <TabsTrigger value="dashboard">Dashboard</TabsTrigger>}
            <TabsTrigger value="products">Products</TabsTrigger>
            {user.role === 'admin' && <TabsTrigger value="customers">Customers</TabsTrigger>}
            {user.role === 'admin' && <TabsTrigger value="sales">Sales</TabsTrigger>}
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Products</CardTitle>
                  <ShoppingCart className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{totalProducts}</div>
                  <p className="text-xs text-muted-foreground">units in stock</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Stock Value</CardTitle>
                  <BarChart3 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">Rs {totalStockValue.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">current inventory</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Sales</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">Rs {totalSalesAmount.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">{sales.length} transactions</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Customers</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{totalCustomers}</div>
                  <p className="text-xs text-muted-foreground">registered customers</p>
                </CardContent>
              </Card>
            </div>

            {/* Quick Summary */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Sales */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Sales</CardTitle>
                  <CardDescription>Last 5 sales transactions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {sales.slice(-5).reverse().map((sale) => {
                      const customer = customers.find((c) => c.id === sale.customerId)
                      return (
                        <div key={sale.id} className="flex justify-between items-center pb-2 border-b last:border-0">
                          <div>
                            <p className="font-medium text-sm">{customer?.name || 'Unknown'}</p>
                            <p className="text-xs text-muted-foreground">{sale.saleDate}</p>
                          </div>
                          <p className="font-semibold">Rs {sale.totalAmount.toLocaleString()}</p>
                        </div>
                      )
                    })}
                    {sales.length === 0 && <p className="text-sm text-muted-foreground">No sales yet</p>}
                  </div>
                </CardContent>
              </Card>

              {/* Low Stock Alert */}
              <Card>
                <CardHeader>
                  <CardTitle>Low Stock Alert</CardTitle>
                  <CardDescription>Products below 15 units</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {products
                      .filter((p) => p.quantity < 15)
                      .slice(0, 5)
                      .map((product) => (
                        <div key={product.id} className="flex justify-between items-center pb-2 border-b last:border-0">
                          <div>
                            <p className="font-medium text-sm">{product.name}</p>
                            <p className="text-xs text-muted-foreground">{product.size}</p>
                          </div>
                          <p className="font-semibold text-amber-600">{product.quantity} left</p>
                        </div>
                      ))}
                    {products.filter((p) => p.quantity < 15).length === 0 && (
                      <p className="text-sm text-muted-foreground">All stock levels are healthy</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Products Tab */}
          <TabsContent value="products">
            <ProductsModule />
          </TabsContent>

          {/* Customers Tab */}
          <TabsContent value="customers">
            <CustomersModule />
          </TabsContent>

          {/* Sales Tab */}
          <TabsContent value="sales">
            <SalesModule />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
