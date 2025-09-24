import { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'

export default function Dashboard() {
  const [dashboardData, setDashboardData] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    totalProducts: 0,
    totalCustomers: 0,
    recentOrders: [],
    topProducts: [],
    salesChart: [],
    revenueGrowth: 0,
    orderGrowth: 0,
    customerGrowth: 0,
    productGrowth: 0
  })

  useEffect(() => {
    // Simulate API call to fetch dashboard data
    const fetchDashboardData = () => {
      setDashboardData({
        totalRevenue: 125430,
        totalOrders: 2847,
        totalProducts: 156,
        totalCustomers: 1243,
        revenueGrowth: 12.5,
        orderGrowth: 8.3,
        customerGrowth: 15.2,
        productGrowth: 3.1,
        recentOrders: [
          { id: 'ORD-001', customer: 'John Doe', amount: 299.99, status: 'completed', date: '2024-01-15' },
          { id: 'ORD-002', customer: 'Jane Smith', amount: 149.50, status: 'processing', date: '2024-01-15' },
          { id: 'ORD-003', customer: 'Mike Johnson', amount: 89.99, status: 'shipped', date: '2024-01-14' },
          { id: 'ORD-004', customer: 'Sarah Wilson', amount: 199.99, status: 'completed', date: '2024-01-14' },
          { id: 'ORD-005', customer: 'David Brown', amount: 79.99, status: 'pending', date: '2024-01-13' }
        ],
        topProducts: [
          { name: 'Wireless Headphones', sales: 245, revenue: 12250 },
          { name: 'Smart Watch', sales: 189, revenue: 18900 },
          { name: 'Laptop Stand', sales: 156, revenue: 4680 },
          { name: 'Phone Case', sales: 298, revenue: 2980 },
          { name: 'Bluetooth Speaker', sales: 134, revenue: 6700 }
        ],
        salesChart: [
          { month: 'Jan', sales: 12000 },
          { month: 'Feb', sales: 15000 },
          { month: 'Mar', sales: 18000 },
          { month: 'Apr', sales: 16000 },
          { month: 'May', sales: 22000 },
          { month: 'Jun', sales: 25000 }
        ]
      })
    }

    fetchDashboardData()
  }, [])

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
      pending: '#6b7280'
    }
    return colors[status] || '#6b7280'
  }

  const getGrowthIcon = (growth) => {
    return growth >= 0 ? '↗️' : '↘️'
  }

  const getGrowthColor = (growth) => {
    return growth >= 0 ? '#10b981' : '#ef4444'
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Dashboard</h1>
        <p className="dashboard-subtitle">Welcome back! Here's what's happening with your store today.</p>
      </div>

      {/* Key Metrics Cards */}
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-header">
            <div className="metric-icon revenue">💰</div>
            <div className="metric-growth" style={{ color: getGrowthColor(dashboardData.revenueGrowth) }}>
              {getGrowthIcon(dashboardData.revenueGrowth)} {dashboardData.revenueGrowth}%
            </div>
          </div>
          <div className="metric-value">{formatCurrency(dashboardData.totalRevenue)}</div>
          <div className="metric-label">Total Revenue</div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <div className="metric-icon orders">📦</div>
            <div className="metric-growth" style={{ color: getGrowthColor(dashboardData.orderGrowth) }}>
              {getGrowthIcon(dashboardData.orderGrowth)} {dashboardData.orderGrowth}%
            </div>
          </div>
          <div className="metric-value">{dashboardData.totalOrders.toLocaleString()}</div>
          <div className="metric-label">Total Orders</div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <div className="metric-icon products">🛍️</div>
            <div className="metric-growth" style={{ color: getGrowthColor(dashboardData.productGrowth) }}>
              {getGrowthIcon(dashboardData.productGrowth)} {dashboardData.productGrowth}%
            </div>
          </div>
          <div className="metric-value">{dashboardData.totalProducts}</div>
          <div className="metric-label">Total Products</div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <div className="metric-icon customers">👥</div>
            <div className="metric-growth" style={{ color: getGrowthColor(dashboardData.customerGrowth) }}>
              {getGrowthIcon(dashboardData.customerGrowth)} {dashboardData.customerGrowth}%
            </div>
          </div>
          <div className="metric-value">{dashboardData.totalCustomers.toLocaleString()}</div>
          <div className="metric-label">Total Customers</div>
        </div>
      </div>

      {/* Charts and Tables Section */}
      <div className="dashboard-content">
        {/* Sales Chart */}
        <div className="chart-card">
          <div className="card-header">
            <h3>Sales Overview</h3>
            <NavLink to="/analytics" className="view-all-link">View All</NavLink>
          </div>
          <div className="chart-container">
            <div className="simple-chart">
              {dashboardData.salesChart.map((item, index) => (
                <div key={item.month} className="chart-bar">
                  <div 
                    className="bar" 
                    style={{ 
                      height: `${(item.sales / 25000) * 100}%`,
                      backgroundColor: '#3b82f6'
                    }}
                  ></div>
                  <div className="bar-label">{item.month}</div>
                  <div className="bar-value">{formatCurrency(item.sales)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="table-card">
          <div className="card-header">
            <h3>Recent Orders</h3>
            <NavLink to="/orders" className="view-all-link">View All</NavLink>
          </div>
          <div className="table-container">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {dashboardData.recentOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="order-id">{order.id}</td>
                    <td>{order.customer}</td>
                    <td className="amount">{formatCurrency(order.amount)}</td>
                    <td>
                      <span 
                        className="status-badge" 
                        style={{ backgroundColor: getStatusColor(order.status) }}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="date">{order.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="dashboard-bottom">
        {/* Top Products */}
        <div className="table-card">
          <div className="card-header">
            <h3>Top Products</h3>
            <NavLink to="/products" className="view-all-link">View All</NavLink>
          </div>
          <div className="table-container">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Sales</th>
                  <th>Revenue</th>
                </tr>
              </thead>
              <tbody>
                {dashboardData.topProducts.map((product, index) => (
                  <tr key={index}>
                    <td className="product-name">{product.name}</td>
                    <td className="sales-count">{product.sales}</td>
                    <td className="revenue">{formatCurrency(product.revenue)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="actions-card">
          <div className="card-header">
            <h3>Quick Actions</h3>
          </div>
          <div className="actions-grid">
            <NavLink to="/products/new" className="action-item">
              <div className="action-icon">➕</div>
              <div className="action-text">Add Product</div>
            </NavLink>
            <NavLink to="/orders" className="action-item">
              <div className="action-icon">📋</div>
              <div className="action-text">View Orders</div>
            </NavLink>
            <NavLink to="/analytics" className="action-item">
              <div className="action-icon">📊</div>
              <div className="action-text">Analytics</div>
            </NavLink>
            <NavLink to="/users" className="action-item">
              <div className="action-icon">👥</div>
              <div className="action-text">Manage Users</div>
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  )
}


