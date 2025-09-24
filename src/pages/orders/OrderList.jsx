import { NavLink } from 'react-router-dom'

export default function OrderList() {
  return (
    <div>
      <h1>Orders</h1>
      <ul>
        <li><NavLink to="/orders/1001">Order #1001</NavLink></li>
        <li><NavLink to="/orders/1002">Order #1002</NavLink></li>
      </ul>
    </div>
  )
}




