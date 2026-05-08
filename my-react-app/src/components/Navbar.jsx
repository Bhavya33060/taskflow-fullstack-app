import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Auth } from '../auth'

export default function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const loggedIn = Auth.isLoggedIn()

  const active = (path) =>
    location.pathname === path ? { color: 'var(--accent)' } : {}

  function handleLogout() {
    Auth.clear()
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <Link to={loggedIn ? '/dashboard' : '/login'} className="navbar-brand">
        <span className="brand-dot"></span> TaskFlow
      </Link>
      <ul className="navbar-links">
        {!loggedIn && <>
          <li><Link to="/login"    style={active('/login')}>Login</Link></li>
          <li><Link to="/register" style={active('/register')}>Register</Link></li>
        </>}
        {loggedIn && <>
          <li><Link to="/dashboard" style={active('/dashboard')}>Dashboard</Link></li>
          <li><Link to="/tasks"     style={active('/tasks')}>Tasks</Link></li>
          <li>
            <button className="btn-logout" onClick={handleLogout}>
              Logout
            </button>
          </li>
        </>}
      </ul>
    </nav>
  )
}
