import { useState } from 'react'
import { NavLink } from 'react-router-dom'

export default function Orders() {
  const [orders] = useState([
    { id: 'ORD-001', customer: 'John Doe', email: 'john@example.com', amount: 299.99, status: 'completed', date: '2024-01-15', items: 3 },
    { id: 'ORD-002', customer: 'Jane Smith', email: 'jane@example.com', amount: 149.50, status: 'processing', date: '2024-01-15', items: 2 },
    { id: 'ORD-003', customer: 'Mike Johnson', email: 'mike@example.com', amount: 89.99, status: 'shipped', date: '2024-01-14', items: 1 },
    { id: 'ORD-004', customer: 'Sarah Wilson', email: 'sarah@example.com', amount: 199.99, status: 'completed', date: '2024-01-14', items: 4 },
    { id: 'ORD-005', customer: 'David Brown', email: 'david@example.com', amount: 79.99, status: 'pending', date: '2024-01-13', items: 2 },
    { id: 'ORD-006', customer: 'Lisa Davis', email: 'lisa@example.com', amount: 399.99, status: 'cancelled', date: '2024-01-12', items: 5 }
  ])

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  const getStatusColor = (status) => {
    const colors = {
      completed: '#10b981',
      processing: '#f59e0b',
      shipped: '#3b82f6',
      pending: '#6b7280',
      cancelled: '#ef4444'
    }
    return colors[status] || '#6b7280'
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Orders</h1>
        <p className="page-subtitle">View and manage customer orders</p>
        <div className="header-stats">
          <div className="stat-item">
            <span className="stat-value">2,847</span>
            <span className="stat-label">Total Orders</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">$125,430</span>
            <span className="stat-label">Total Revenue</span>
          </div>
        </div>
      </div>

      <div className="content-card">
        <div className="card-header">
          <h3>Recent Orders</h3>
          <div className="header-actions">
            <input type="text" placeholder="Search orders..." className="search-input" />
            <select className="filter-select">
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Email</th>
                <th>Amount</th>
                <th>Items</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td className="order-id">{order.id}</td>
                  <td className="customer-name">{order.customer}</td>
                  <td className="customer-email">{order.email}</td>
                  <td className="amount">{formatCurrency(order.amount)}</td>
                  <td className="item-count">{order.items}</td>
                  <td>
                    <span 
                      className="status-badge" 
                      style={{ backgroundColor: getStatusColor(order.status) }}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="date">{order.date}</td>
                  <td className="actions">
                    <NavLink to={`/orders/${order.id}`} className="btn-view">View</NavLink>
                    <button className="btn-edit">Edit</button>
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


