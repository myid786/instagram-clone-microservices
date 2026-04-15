 import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../api'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    setError('')

    try {
      const { data } = await API.post('/api/auth/login', form)
      login(data)
      navigate('/')
    } catch (err) {
      setError(err?.response?.data?.message || 'Login failed')
    }
  }

  return (
    <div className="auth-wrapper">
      <form className="auth-form" onSubmit={submit}>
        <h2>Login</h2>
        <div className="auth-subtitle">Welcome back to your Instagram clone</div>

        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          placeholder="Password"
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        {error && <p className="error-text">{error}</p>}

        <button type="submit">Login</button>

        <p>
          No account? <Link className="auth-link" to="/register">Register</Link>
        </p>
      </form>
    </div>
  )
}