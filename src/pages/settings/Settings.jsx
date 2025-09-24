import { NavLink, Outlet } from 'react-router-dom'

export default function Settings() {
  return (
    <div>
      <h1>Settings</h1>
      <div style={{ margin: '12px 0' }}>
        <nav style={{ display: 'flex', gap: '16px', marginBottom: '20px' }}>
          <NavLink to="/settings/profile">Profile</NavLink>
          <NavLink to="/settings/payment">Payment</NavLink>
          <NavLink to="/settings/shipping">Shipping</NavLink>
          <NavLink to="/settings/appearance">Appearance</NavLink>
        </nav>
      </div>
      <Outlet />
    </div>
  )
}


