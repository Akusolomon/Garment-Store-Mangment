# Garment Shop Manager - Quick Start Guide

Welcome to your complete garment shop management system! This app helps you manage products, customers, and sales all in one place.

## Features

### 📊 Dashboard
- **Overview Statistics**: See total products in stock, stock value, total sales, and customer count at a glance
- **Recent Sales**: View your last 5 sales transactions
- **Low Stock Alert**: Get notified of products with less than 15 units in stock

### 📦 Products Module
Manage your inventory efficiently:
- **Add Products**: Create new products with name, category, size, price, and quantity
- **Edit Products**: Update product information anytime
- **Delete Products**: Remove products from inventory
- **Search**: Quickly find products by name, category, or size
- **Stock Levels**: See quantity in stock for each product (highlighted in amber if low)

### 👥 Customers Module
Manage customer information:
- **Register Customers**: Add new customers with name, phone, and address
- **Edit Customers**: Update customer details
- **Delete Customers**: Remove customers from your list
- **Search**: Find customers by name, phone number, or address

### 💰 Sales Module
Record and track sales transactions:
- **Create Sale**: Start a new sale by selecting a customer and adding products to cart
- **Shopping Cart**: Add/remove products with real-time total calculation
- **Automatic Stock Update**: Stock quantities automatically decrease after completing a sale
- **View Sale Details**: See detailed breakdown of each transaction
- **Print Receipt**: Generate professional receipts for customer records using browser print dialog

## How to Use

### Adding a Product
1. Go to **Products** tab
2. Click **Add Product** button
3. Fill in the details:
   - Product Name (e.g., Cotton T-Shirt)
   - Category (e.g., Tops, Bottoms, Dresses)
   - Size (e.g., M, L, 32, 34)
   - Price in Rs
   - Quantity in Stock
4. Click **Add**

### Registering a Customer
1. Go to **Customers** tab
2. Click **Register Customer** button
3. Fill in the details:
   - Customer Name
   - Phone Number
   - Address
4. Click **Register**

### Creating a Sale
1. Go to **Sales** tab
2. Click **New Sale** button
3. Select a customer from the dropdown
4. Add products to the cart:
   - Select a product (only in-stock items shown)
   - Enter quantity
   - Click **Add to Cart**
5. Review the shopping cart (shows product name, quantity, unit price, and total)
6. Click **Complete Sale** to finalize
7. Stock quantities will automatically update

### Printing a Receipt
1. Go to **Sales** tab
2. Find the transaction in the Sales Transactions table
3. Click **Print** button
4. A receipt will open in a new window with:
   - Receipt number and date
   - Customer details
   - All items purchased with prices
   - Total amount
5. Use your browser's print functionality (Ctrl+P / Cmd+P) to print or save as PDF

## Data Storage

All data is saved locally in your browser using localStorage. Data persists between sessions, so your information is safe even if you close the browser. Note: Clearing browser data/cookies will erase all shop data.

## Initial Data

The system comes pre-loaded with:
- **10 Sample Products**: Various garments with different categories, sizes, and prices
- **5 Sample Customers**: Ready to test the sales system
- **3 Sample Sales**: See how the system tracks transactions

## Tips & Tricks

- **Search Everywhere**: All modules have search functionality - use it to quickly find what you need
- **Low Stock Warning**: Products with quantity below 15 units are highlighted in amber on the dashboard
- **Fast Calculations**: Total amounts are calculated automatically as you add items to the cart
- **Easy Editing**: Click Edit on any product or customer to make changes
- **Delete Safely**: The system will ask for confirmation before deleting anything

## Troubleshooting

**Data disappeared?**
- Check if you cleared your browser cache or cookies
- Try refreshing the page
- Check browser console for any errors (F12 → Console tab)

**Can't add more items to cart?**
- The quantity you're trying to add exceeds available stock
- Check the product's available quantity and adjust

**Receipt not printing?**
- Make sure pop-ups are enabled in your browser
- Try using the browser's native print dialog (Ctrl+P or Cmd+P)

## File Structure

```
components/
  ├── modules/
  │   ├── ProductsModule.tsx    (Product management)
  │   ├── CustomersModule.tsx   (Customer management)
  │   └── SalesModule.tsx       (Sales transactions)
  └── ui/                        (shadcn/ui components)

hooks/
  └── useStore.ts              (Data management hook)

lib/
  └── store.ts                 (Mock data and utilities)

app/
  ├── page.tsx                 (Main dashboard)
  └── layout.tsx               (App layout)
```

Enjoy managing your garment shop!
