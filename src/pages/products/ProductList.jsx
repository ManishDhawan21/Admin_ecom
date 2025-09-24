import { NavLink } from 'react-router-dom'

export default function ProductList() {
  return (
    <div>
      <h1>Products</h1>
      <div style={{ margin: '12px 0' }}>
        <NavLink to="/products/new">Add Product</NavLink>
      </div>
      <ul>
        <li><NavLink to="/products/1">Sample Product #1</NavLink></li>
        <li><NavLink to="/products/2">Sample Product #2</NavLink></li>
      </ul>
    </div>
  )
}




