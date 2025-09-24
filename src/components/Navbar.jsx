import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/auth'
import Logo from './Logo'

export default function Navbar() {
  const navigate = useNavigate()
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  const logout = useAuthStore((s) => s.logout)
  const [showProfileMenu, setShowProfileMenu] = useState(false)
  const dropdownRef = useRef(null)

  // Mock admin data - in real app, this would come from auth store or API
  const adminData = {
    name: 'John Admin',
    email: 'john.admin@buyyourneed.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    role: 'Administrator'
  }

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowProfileMenu(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/login')
    setShowProfileMenu(false)
  }

  const handleProfileClick = () => {
    setShowProfileMenu(!showProfileMenu)
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <header className="navbar">
      <div className="navbar-left">
       
        <div className="navbar-title">
          <h1>Admin Dashboard</h1>
          <span className="navbar-subtitle">E-commerce Management</span>
        </div>
      </div>

      <div className="navbar-right">
        {/* Notifications */}
        <div className="navbar-notifications">
          <button className="notification-btn">
            <span className="notification-icon">🔔</span>
            <span className="notification-badge">3</span>
          </button>
        </div>

        {/* Search */}
        <div className="navbar-search">
          <input 
            type="text" 
            placeholder="Search products, orders, customers..." 
            className="search-input"
          />
          <button className="search-btn">
            <span>🔍</span>
          </button>
        </div>

        {/* Admin Profile */}
        <div className="navbar-profile" ref={dropdownRef}>
          <button 
            className="profile-btn"
            onClick={handleProfileClick}
          >
            <div className="profile-avatar">
              <img 
                src={adminData.avatar} 
                alt={adminData.name}
                className="avatar-img"
              />
            </div>
            <div className="profile-info">
              <span className="profile-name">{adminData.name}</span>
              <span className="profile-role">{adminData.role}</span>
            </div>
            <span className="profile-arrow">
              {showProfileMenu ? '▲' : '▼'}
            </span>
          </button>

          {/* Profile Dropdown */}
          {showProfileMenu && (
            <div className="profile-dropdown">
              <div className="dropdown-header">
                <div className="dropdown-avatar">
                  <img 
                    src={adminData.avatar} 
                    alt={adminData.name}
                    className="dropdown-avatar-img"
                  />
                </div>
                <div className="dropdown-info">
                  <div className="dropdown-name">{adminData.name}</div>
                  <div className="dropdown-email">{adminData.email}</div>
                </div>
              </div>
              
              <div className="dropdown-divider"></div>
              
              <div className="dropdown-menu">
                <button className="dropdown-item">
                  <span className="dropdown-icon">👤</span>
                  <span>My Profile</span>
                </button>
                <button className="dropdown-item">
                  <span className="dropdown-icon">⚙️</span>
                  <span>Settings</span>
                </button>
                <button className="dropdown-item">
                  <span className="dropdown-icon">📊</span>
                  <span>Analytics</span>
                </button>
                <button className="dropdown-item">
                  <span className="dropdown-icon">❓</span>
                  <span>Help & Support</span>
                </button>
              </div>
              
              <div className="dropdown-divider"></div>
              
              <button className="dropdown-item logout-item" onClick={handleLogout}>
                <span className="dropdown-icon">🚪</span>
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
