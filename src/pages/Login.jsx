import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { SignIn } from '../api/api'

export default function Login() {
  const navigate = useNavigate()

  const [form, setFormData] = useState({ email: "", password: "" })
  const [error, setError] = useState("")

  const handleChange = (e) => {
    setFormData({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")

    const { email, password } = form
    if (!email || !password) {
      setError("Email and password are required")
      return
    }

    try {
      const res = await SignIn(form)
      console.log(res)
      if (!res.status=="success") throw new Error(res.message || "Login failed")

      // ✅ Adjust to your API response structure
      localStorage.setItem("token", res.token)
      localStorage.setItem("user", JSON.stringify(res.user))

      // 🚀 Redirect immediately after login
      navigate("/dashboard", { replace: true })
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="login-container">
      <h1>Login</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          required
        />
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Password"
          required
        />
        <button type="submit">Login</button>
      </form>

      <p>
        Don’t have an account? <Link to="/signup">Signup</Link>
      </p>
    </div>
  )
}
