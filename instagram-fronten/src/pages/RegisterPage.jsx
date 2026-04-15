// import { useState } from 'react'
// import { Link, useNavigate } from 'react-router-dom'
// import API from '../api'
// import { useAuth } from '../context/AuthContext'

// export default function RegisterPage() {
//   const navigate = useNavigate()
//   const { login } = useAuth()
//   const [form, setForm] = useState({ username: '', email: '', password: '' })

//   const submit = async (e) => {
//     e.preventDefault()
//     const { data } = await API.post('/api/auth/register', form)
//     await API.post('/api/users', {
//       userId: data.userId,
//       username: data.username,
//       bio: '',
//       profileImageUrl: ''
//     })
//     login(data)
//     navigate('/')
//   }

//   return (
//     <form className="auth-form" onSubmit={submit}>
//       <h2>Register</h2>
//       <input placeholder="Username" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />
//       <input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
//       <input placeholder="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
//       <button type="submit">Register</button>
//       <p>Already have account? <Link to="/login">Login</Link></p>
//     </form>
//   )
// }

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../api'
import { useAuth } from '../context/AuthContext'

export default function RegisterPage() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [form, setForm] = useState({ username: '', email: '', password: '' })
  const [error, setError] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    setError('')

    try {
      const { data } = await API.post('/api/auth/register', form)

      await API.post('/api/users', {
        userId: data.userId,
        username: data.username,
        bio: '',
        profileImageUrl: ''
      })

      login(data)
      navigate('/')
    } catch (err) {
      setError(err?.response?.data?.message || 'Register failed')
    }
  }

  return (
    <div className="auth-wrapper">
      <form className="auth-form" onSubmit={submit}>
        <h2>Register</h2>
        <div className="auth-subtitle">Create your account and start posting</div>

        <input
          placeholder="Username"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />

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

        <button type="submit">Register</button>

        <p>
          Already have account? <Link className="auth-link" to="/login">Login</Link>
        </p>
      </form>
    </div>
  )
}
