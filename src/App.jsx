import { Outlet, NavLink } from 'react-router-dom'
import { useAuthStore } from './store/auth'
import Navbar from './components/Navbar'
import Logo from './components/Logo'
import './App.css'

function App() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  
  return (
    <div className="admin-app">
      <aside className="sidebar">
        <div className="brand">
          <Logo size={20} />
        </div>
        <nav className="nav">
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/products">Products</NavLink>
          <NavLink to="/categories">Categories</NavLink>
          <NavLink to="/orders">Orders</NavLink>
          <NavLink to="/users">Users</NavLink>
          <NavLink to="/analytics">Analytics</NavLink>
          <NavLink to="/coupons">Coupons</NavLink>
          <NavLink to="/reviews">Reviews</NavLink>
          <NavLink to="/inventory">Inventory</NavLink>
          <NavLink to="/settings">Settings</NavLink>
        </nav>
      </aside>
      <main className="content">
        <Navbar />
        <section className="page">
          <Outlet />
        </section>
      </main>
    </div>
  )
}

export default App
