import { useState } from 'react'
import { NavLink } from 'react-router-dom'

export default function Categories() {
  const [categories] = useState([
    { id: 1, name: 'Electronics', description: 'Electronic devices and gadgets', productCount: 45, status: 'active' },
    { id: 2, name: 'Clothing', description: 'Fashion and apparel', productCount: 32, status: 'active' },
    { id: 3, name: 'Home & Garden', description: 'Home improvement and garden supplies', productCount: 28, status: 'active' },
    { id: 4, name: 'Sports', description: 'Sports equipment and accessories', productCount: 19, status: 'active' },
    { id: 5, name: 'Books', description: 'Books and educational materials', productCount: 67, status: 'active' },
    { id: 6, name: 'Beauty', description: 'Beauty and personal care products', productCount: 23, status: 'inactive' }
  ])

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Categories</h1>
        <p className="page-subtitle">Manage product categories and organize your inventory</p>
        <button className="btn-primary">Add New Category</button>
      </div>

      <div className="content-card">
        <div className="card-header">
          <h3>All Categories</h3>
          <div className="header-actions">
            <input type="text" placeholder="Search categories..." className="search-input" />
            <select className="filter-select">
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Category Name</th>
                <th>Description</th>
                <th>Products</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((category) => (
                <tr key={category.id}>
                  <td className="category-name">{category.name}</td>
                  <td className="category-description">{category.description}</td>
                  <td className="product-count">{category.productCount}</td>
                  <td>
                    <span className={`status-badge ${category.status}`}>
                      {category.status}
                    </span>
                  </td>
                  <td className="actions">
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


