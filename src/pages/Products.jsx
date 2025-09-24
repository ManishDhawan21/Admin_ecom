import { useState } from 'react'
import { NavLink } from 'react-router-dom'

export default function Products() {
  const [products] = useState([
    { id: 1, name: 'Wireless Headphones', category: 'Electronics', price: 99.99, stock: 45, status: 'active', sku: 'WH-001' },
    { id: 2, name: 'Smart Watch', category: 'Electronics', price: 199.99, stock: 23, status: 'active', sku: 'SW-002' },
    { id: 3, name: 'Laptop Stand', category: 'Electronics', price: 29.99, stock: 67, status: 'active', sku: 'LS-003' },
    { id: 4, name: 'Phone Case', category: 'Electronics', price: 19.99, stock: 89, status: 'active', sku: 'PC-004' },
    { id: 5, name: 'Bluetooth Speaker', category: 'Electronics', price: 49.99, stock: 34, status: 'active', sku: 'BS-005' },
    { id: 6, name: 'Gaming Mouse', category: 'Electronics', price: 79.99, stock: 12, status: 'low-stock', sku: 'GM-006' },
    { id: 7, name: 'Mechanical Keyboard', category: 'Electronics', price: 129.99, stock: 0, status: 'out-of-stock', sku: 'MK-007' },
    { id: 8, name: 'USB Cable', category: 'Electronics', price: 9.99, stock: 156, status: 'active', sku: 'UC-008' }
  ])

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  const getStatusColor = (status) => {
    const colors = {
      active: '#10b981',
      'low-stock': '#f59e0b',
      'out-of-stock': '#ef4444',
      inactive: '#6b7280'
    }
    return colors[status] || '#6b7280'
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Products</h1>
        <p className="page-subtitle">Manage your product catalog, inventory and pricing</p>
        <div className="header-actions">
          <NavLink to="/products/new" className="btn-primary">Add New Product</NavLink>
          <NavLink to="/products/list" className="btn-secondary">View All Products</NavLink>
        </div>
      </div>

      <div className="content-card">
        <div className="card-header">
          <h3>Product Overview</h3>
          <div className="header-actions">
            <input type="text" placeholder="Search products..." className="search-input" />
            <select className="filter-select">
              <option value="all">All Categories</option>
              <option value="electronics">Electronics</option>
              <option value="clothing">Clothing</option>
              <option value="home">Home & Garden</option>
            </select>
            <select className="filter-select">
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="low-stock">Low Stock</option>
              <option value="out-of-stock">Out of Stock</option>
            </select>
          </div>
        </div>

        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>SKU</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td className="product-name">{product.name}</td>
                  <td className="product-sku">{product.sku}</td>
                  <td className="product-category">{product.category}</td>
                  <td className="product-price">{formatCurrency(product.price)}</td>
                  <td className="stock-count">{product.stock}</td>
                  <td>
                    <span 
                      className="status-badge" 
                      style={{ backgroundColor: getStatusColor(product.status) }}
                    >
                      {product.status.replace('-', ' ')}
                    </span>
                  </td>
                  <td className="actions">
                    <NavLink to={`/products/${product.id}`} className="btn-view">View</NavLink>
                    <button className="btn-edit">Edit</button>
                    <button className="btn-delete">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}


