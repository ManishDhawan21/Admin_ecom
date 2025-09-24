import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuthStore } from '../store/auth'

export default function Signup() {
  const navigate = useNavigate()
  const login = useAuthStore((s) => s.login)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  })
  const [error, setError] = useState('')

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!formData.name || !formData.email || !formData.role || !formData.password || !formData.confirmPassword) {
      setError('All fields are required')
      return
    } 
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      return
    }

  }

  return (
    <div className="login-container">
      <div className="login-header">
        <div className="brand-logo">
          BuY<span className="brand-accent">yOur</span>NEED
        </div>
      </div>
      
      <div className="login-card">
        <div className="welcome-section">
          <h1 className="welcome-title">Create Account</h1>
          <p className="welcome-subtitle">Please enter your details to sign up</p>
        </div>
        
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-row">
            <div className="input-group">
              <input 
                className="login-input" 
                name="name"
                onChange={handleInputChange} 
                type="text" 
                placeholder="Name" 
                required
              />
            </div>
            
          </div>
          
          <div className="input-group">
            <input 
              className="login-input" 
              name="email"
              onChange={handleInputChange} 
              type="email" 
              placeholder="Email" 
              required
            />
          </div>
          
          <div className="input-group">
            <input 
              className="login-input" 
              name="password"
              onChange={handleInputChange} 
              type="password" 
              placeholder="Password" 
              required
            />
          </div>
          
          <div className="input-group">
            <input 
              className="login-input" 
              name="confirmPassword"
              onChange={handleInputChange} 
              type="password" 
              placeholder="Confirm Password" 
              required
            />
          </div>
          
          <button type="submit" className="login-btn">
            Sign Up
          </button>
        </form>
        
        <div className="divider">
          <span className="divider-text">or</span>
        </div>
        
        <button type="button" className="google-btn">
          <span className="google-text">Sign up with Google</span>
          <div className="google-logo">G</div>
        </button>
        
        <div className="signup-link">
          Already have an account? <Link to="/login" className="signup-text">Login</Link>
        </div>
      </div>
    </div>
  )
}


