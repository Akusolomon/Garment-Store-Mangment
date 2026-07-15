'use client'

import { useState } from 'react'
import { useStore } from '@/hooks/useStore'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Checkbox } from '@/components/ui/checkbox'
import { Plus, Eye, Printer, Trash2 } from 'lucide-react'

interface CartItem {
  productId: string
  quantity: number
  name: string
  price: number
}

export default function SalesModule() {
  const { products, customers, sales, addSale, getSaleDetails, getProductById, getCustomerById } = useStore()
  const [isNewSaleOpen, setIsNewSaleOpen] = useState(false)
  const [isViewOpen, setIsViewOpen] = useState(false)
  const [selectedSaleId, setSelectedSaleId] = useState<string | null>(null)

  // New Sale Form
  const [selectedCustomer, setSelectedCustomer] = useState('')
  const [cart, setCart] = useState<CartItem[]>([])
  const [selectedProductId, setSelectedProductId] = useState('')
  const [selectedQuantity, setSelectedQuantity] = useState('1')

  // Calculate total
  const calculateTotal = () => {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  }

  // Add to cart
  const handleAddToCart = () => {
    if (!selectedProductId || !selectedQuantity) {
      alert('Please select a product and quantity')
      return
    }

    const product = getProductById(selectedProductId)
    if (!product) return

    const quantity = parseInt(selectedQuantity)
    if (quantity <= 0 || quantity > product.quantity) {
      alert(`Invalid quantity. Available: ${product.quantity}`)
      return
    }

    const existingItem = cart.find((item) => item.productId === selectedProductId)
    if (existingItem) {
      if (existingItem.quantity + quantity > product.quantity) {
        alert(`Not enough stock. Available: ${product.quantity}`)
        return
      }
      setCart(
        cart.map((item) =>
          item.productId === selectedProductId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      )
    } else {
      setCart([
        ...cart,
        {
          productId: selectedProductId,
          quantity,
          name: product.name,
          price: product.price,
        },
      ])
    }

    setSelectedQuantity('1')
  }

  // Remove from cart
  const handleRemoveFromCart = (productId: string) => {
    setCart(cart.filter((item) => item.productId !== productId))
  }

  // Complete sale
  const handleCompleteSale = () => {
    if (!selectedCustomer) {
      alert('Please select a customer')
      return
    }

    if (cart.length === 0) {
      alert('Cart is empty')
      return
    }

    const items = cart.map((item) => ({
      productId: item.productId,
      quantity: item.quantity,
    }))

    addSale(selectedCustomer, items)
    alert('Sale recorded successfully!')

    // Reset form
    setSelectedCustomer('')
    setCart([])
    setSelectedProductId('')
    setSelectedQuantity('1')
    setIsNewSaleOpen(false)
  }

  // View sale details
  const handleViewSale = (saleId: string) => {
    setSelectedSaleId(saleId)
    setIsViewOpen(true)
  }

  // Print receipt
  const handlePrintReceipt = (saleId: string) => {
    const details = getSaleDetails(saleId)
    if (!details) return

    const { sale, customer } = details
    const printWindow = window.open('', '', 'width=800,height=600')
    if (!printWindow) return

    const itemsHtml = sale.items
      .map((item) => {
        const product = getProductById(item.productId)
        return `
      <tr>
        <td style="padding: 8px; border-bottom: 1px solid #ddd;">${product?.name}</td>
        <td style="padding: 8px; border-bottom: 1px solid #ddd; text-align: center;">${item.quantity}</td>
        <td style="padding: 8px; border-bottom: 1px solid #ddd; text-align: right;">Rs ${item.unitPrice}</td>
        <td style="padding: 8px; border-bottom: 1px solid #ddd; text-align: right;">Rs ${item.quantity * item.unitPrice}</td>
      </tr>
    `
      })
      .join('')

    const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Sales Receipt</title>
      <style>
        body { font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #000; padding-bottom: 10px; }
        .store-name { font-size: 24px; font-weight: bold; }
        .receipt-info { margin: 20px 0; font-size: 14px; }
        .label { font-weight: bold; }
        table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        th { text-align: left; padding: 10px; border-bottom: 2px solid #000; font-weight: bold; }
        td { padding: 8px; border-bottom: 1px solid #ddd; }
        .text-right { text-align: right; }
        .total-row { font-weight: bold; font-size: 16px; border-top: 2px solid #000; padding-top: 15px; }
        .footer { text-align: center; margin-top: 30px; font-size: 12px; color: #666; }
      </style>
    </head>
    <body>
      <div class="header">
        <div class="store-name">Garment Shop</div>
        <div>Sales Receipt</div>
      </div>

      <div class="receipt-info">
        <div><span class="label">Receipt #:</span> ${sale.id}</div>
        <div><span class="label">Date:</span> ${sale.saleDate}</div>
        <div><span class="label">Customer:</span> ${customer?.name}</div>
        <div><span class="label">Phone:</span> ${customer?.phone}</div>
        <div><span class="label">Address:</span> ${customer?.address}</div>
      </div>

      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th style="text-align: center;">Qty</th>
            <th style="text-align: right;">Price</th>
            <th style="text-align: right;">Total</th>
          </tr>
        </thead>
        <tbody>
          ${itemsHtml}
        </tbody>
      </table>

      <div class="total-row" style="text-align: right; padding: 15px 0; border-top: 2px solid #000;">
        <div>Total Amount: Rs ${sale.totalAmount.toLocaleString()}</div>
      </div>

      <div class="footer">
        <p>Thank you for your purchase!</p>
        <p>Please visit again.</p>
      </div>
    </body>
    </html>
    `

    printWindow.document.write(html)
    printWindow.document.close()
    printWindow.print()
  }

  return (
    <div className="space-y-6">
      {/* New Sale Button */}
      <div className="flex justify-end">
        <Dialog open={isNewSaleOpen} onOpenChange={setIsNewSaleOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              New Sale
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Sale</DialogTitle>
            </DialogHeader>

            <div className="space-y-6">
              {/* Customer Selection */}
              <div>
                <Label htmlFor="customer">Select Customer</Label>
                <Select value={selectedCustomer} onValueChange={setSelectedCustomer}>
                  <SelectTrigger id="customer">
                    <SelectValue placeholder="Choose a customer..." />
                  </SelectTrigger>
                  <SelectContent className="max-h-[200px]">
                    {customers.map((customer) => (
                      <SelectItem key={customer.id} value={customer.id}>
                        {customer.name} - {customer.phone}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Add Products to Cart */}
              <div className="border rounded-lg p-4 bg-muted/30">
                <h4 className="font-semibold mb-4">Add Products to Cart</h4>
                <div className="space-y-3">
                  <div>
                    <Label htmlFor="product">Product</Label>
                    <Select value={selectedProductId} onValueChange={setSelectedProductId}>
                      <SelectTrigger id="product">
                        <SelectValue placeholder="Select a product..." />
                      </SelectTrigger>
                      <SelectContent className="max-h-[200px]">
                        {products
                          .filter((p) => p.quantity > 0)
                          .map((product) => (
                            <SelectItem key={product.id} value={product.id}>
                              {product.name} - ({product.quantity} in stock)
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex gap-2">
                    <div className="flex-1">
                      <Label htmlFor="quantity">Quantity</Label>
                      <Input
                        id="quantity"
                        type="number"
                        min="1"
                        value={selectedQuantity}
                        onChange={(e) => setSelectedQuantity(e.target.value)}
                      />
                    </div>
                    <div className="flex items-end">
                      <Button type="button" onClick={handleAddToCart} variant="secondary">
                        Add to Cart
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Shopping Cart */}
              <div>
                <h4 className="font-semibold mb-4">Shopping Cart</h4>
                {cart.length > 0 ? (
                  <div className="space-y-3">
                    {cart.map((item) => (
                      <div key={item.productId} className="flex justify-between items-center bg-muted p-3 rounded">
                        <div className="flex-1">
                          <p className="font-medium">{item.name}</p>
                          <p className="text-sm text-muted-foreground">
                            Rs {item.price} × {item.quantity} = Rs {(item.price * item.quantity).toLocaleString()}
                          </p>
                        </div>
                        <Button
                          type="button"
                          variant="destructive"
                          size="sm"
                          onClick={() => handleRemoveFromCart(item.productId)}
                        >
                          Remove
                        </Button>
                      </div>
                    ))}

                    {/* Total */}
                    <div className="border-t pt-4 mt-4">
                      <div className="flex justify-between items-center text-lg font-bold">
                        <span>Total Amount:</span>
                        <span>Rs {calculateTotal().toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-4">Cart is empty</p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={() => setIsNewSaleOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleCompleteSale} disabled={!selectedCustomer || cart.length === 0}>
                  Complete Sale
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Sales Transactions */}
      <Card>
        <CardHeader>
          <CardTitle>Sales Transactions</CardTitle>
          <CardDescription>Total: {sales.length} transactions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Items</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sales.slice().reverse().map((sale) => {
                  const customer = getCustomerById(sale.customerId)
                  return (
                    <TableRow key={sale.id}>
                      <TableCell>{sale.saleDate}</TableCell>
                      <TableCell className="font-medium">{customer?.name}</TableCell>
                      <TableCell>{sale.items.length}</TableCell>
                      <TableCell className="font-semibold">Rs {sale.totalAmount.toLocaleString()}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleViewSale(sale.id)}
                            className="gap-1"
                          >
                            <Eye className="h-3 w-3" />
                            View
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handlePrintReceipt(sale.id)}
                            className="gap-1"
                          >
                            <Printer className="h-3 w-3" />
                            Print
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>

          {sales.length === 0 && (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No sales recorded yet</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* View Sale Details Modal */}
      <Dialog open={isViewOpen} onOpenChange={setIsViewOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Sale Details</DialogTitle>
          </DialogHeader>

          {selectedSaleId && getSaleDetails(selectedSaleId) ? (() => {
            const { sale, customer } = getSaleDetails(selectedSaleId)!
            return (
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Receipt #</p>
                  <p className="font-semibold">{sale.id}</p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground">Customer</p>
                  <p className="font-semibold">{customer?.name}</p>
                  <p className="text-sm">{customer?.phone}</p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground">Date</p>
                  <p className="font-semibold">{sale.saleDate}</p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-2">Items</p>
                  <div className="space-y-2 bg-muted p-3 rounded">
                    {sale.items.map((item) => {
                      const product = getProductById(item.productId)
                      return (
                        <div key={item.id} className="flex justify-between text-sm">
                          <span>{product?.name}</span>
                          <span>{item.quantity}x Rs {item.unitPrice}</span>
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total:</span>
                    <span>Rs {sale.totalAmount.toLocaleString()}</span>
                  </div>
                </div>

                <Button onClick={() => handlePrintReceipt(sale.id)} className="w-full gap-2">
                  <Printer className="h-4 w-4" />
                  Print Receipt
                </Button>
              </div>
            )
          })() : null}
        </DialogContent>
      </Dialog>
    </div>
  )
}
