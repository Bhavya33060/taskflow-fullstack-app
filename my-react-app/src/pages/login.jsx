import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { api, Auth } from '../auth'

export default function LoginPage() {
  const navigate = useNavigate()
  const [form, setForm]     = useState({ email: '', password: '' })
  const [error, setError]   = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  async function handleSubmit(e) {
    e.preventDefault()
    setError(''); setSuccess('')

    if (!form.email || !form.password) {
      setError('Please fill in all fields.')
      return
    }

    setLoading(true)
    try {
      const data = await api('POST', '/auth/login', form)
      Auth.setToken(data.token)
      Auth.setUser(data.user)
      setSuccess('Login successful! Redirecting…')
      setTimeout(() => navigate('/dashboard'), 900)
    } catch (err) {
      setError(err.message || 'Invalid credentials. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Navbar />
      <div className="page-wrapper">
        <div className="auth-card">
          <div className="auth-header">
            <h1>Welcome back</h1>
            <p>Sign in to your TaskFlow account</p>
          </div>

          {error   && <div className="alert alert-error"><span>✕</span>{error}</div>}
          {success && <div className="alert alert-success"><span>✓</span>{success}</div>}

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email" id="email" name="email"
                placeholder="you@example.com"
                value={form.email} onChange={handleChange}
                autoComplete="email" required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password" id="password" name="password"
                placeholder="••••••••"
                value={form.password} onChange={handleChange}
                autoComplete="current-password" required
              />
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? <span className="spinner"></span> : 'Sign In'}
            </button>
          </form>

          <div className="divider">or</div>
          <div className="auth-footer">
            Don't have an account? <Link to="/register">Create one</Link>
          </div>
        </div>
      </div>
    </>
  )
}
