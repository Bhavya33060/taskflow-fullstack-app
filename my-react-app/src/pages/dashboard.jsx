import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { api, Auth } from '../auth'

export default function DashboardPage() {
  const navigate = useNavigate()
  const [stats, setStats]   = useState({ total: '—', done: '—', pending: '—' })
  const user = Auth.getUser()

  // Redirect if not logged in
  useEffect(() => {
    if (!Auth.isLoggedIn()) navigate('/login')
  }, [navigate])

  // Load task stats
  useEffect(() => {
    async function load() {
      try {
        const data  = await api('GET', '/tasks')
        const tasks = Array.isArray(data) ? data : (data.tasks || data.content || [])
        const done  = tasks.filter(t => t.status === 'DONE' || t.completed).length
        setStats({ total: tasks.length, done, pending: tasks.length - done })
      } catch (_) { /* offline – keep dashes */ }
    }
    load()
  }, [])

  function handleLogout() {
    Auth.clear()
    navigate('/login')
  }

  return (
    <>
      <Navbar />
      <div className="page-wrapper" style={{ alignItems: 'flex-start' }}>
        <div className="dashboard-wrapper">

          {/* Welcome Banner */}
          <div className="welcome-banner">
            <div>
              <h2>Welcome, <span className="accent-text">{user?.name || 'User'}</span> 👋</h2>
              <p>{user?.role === 'ADMIN' ? 'You have administrator privileges.' : 'You are logged in as a standard user.'}</p>
            </div>
            <button className="btn btn-ghost" onClick={handleLogout}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                <polyline points="16 17 21 12 16 7"/>
                <line x1="21" y1="12" x2="9" y2="12"/>
              </svg>
              Logout
            </button>
          </div>

          {/* Stats */}
          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-label">Total Tasks</span>
              <span className="stat-value blue">{stats.total}</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">Completed</span>
              <span className="stat-value green">{stats.done}</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">Pending</span>
              <span className="stat-value orange">{stats.pending}</span>
            </div>
          </div>

          {/* Nav Cards */}
          <div>
            <h3 className="section-label">Quick Actions</h3>
            <div className="nav-cards">
              <Link to="/tasks" className="nav-card">
                <div className="nav-card-icon">✅</div>
                <h3>Manage Tasks</h3>
                <p>Create, view, and delete your tasks</p>
              </Link>
              <Link to="/tasks" className="nav-card">
                <div className="nav-card-icon">➕</div>
                <h3>Add New Task</h3>
                <p>Quickly add a new task to your list</p>
              </Link>
              <Link to="/tasks" className="nav-card">
                <div className="nav-card-icon">📊</div>
                <h3>View Progress</h3>
                <p>Track your completed tasks</p>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </>
  )
}
