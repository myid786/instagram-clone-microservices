
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="nav">
      <Link to="/" className="brand">Instagram Clone</Link>

      <div className="nav-links">
        {user && <Link to="/">Home</Link>}   {/* 👈 YE ADD KIA */}

        {user && <Link to="/create">Create</Link>}
        {user && <Link to={`/profile/${user.username}`}>Profile</Link>}

        {user ? (
          <button onClick={handleLogout}>Logout</button>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </div>
  )
}