import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { api, Auth } from '../auth'

export default function RegisterPage() {
  const navigate = useNavigate()
  const [form, setForm]       = useState({ name: '', email: '', password: '', role: '' })
  const [error, setError]     = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  async function handleSubmit(e) {
    e.preventDefault()
    setError(''); setSuccess('')

    if (!form.name || !form.email || !form.password || !form.role) {
      setError('Please fill in all fields.')
      return
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Please enter a valid email address.')
      return
    }

    setLoading(true)
    try {
      const data = await api('POST', '/auth/register', form)
      if (data.token) {
        Auth.setToken(data.token)
        Auth.setUser(data.user)
        setSuccess('Account created! Redirecting…')
        setTimeout(() => navigate('/dashboard'), 900)
      } else {
        setSuccess('Account created! Please sign in.')
        setTimeout(() => navigate('/login'), 1200)
      }
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.')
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
            <h1>Create account</h1>
            <p>Join TaskFlow and start managing your work</p>
          </div>

          {error   && <div className="alert alert-error"><span>✕</span>{error}</div>}
          {success && <div className="alert alert-success"><span>✓</span>{success}</div>}

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text" id="name" name="name"
                placeholder="Bhavya Sharma"
                value={form.name} onChange={handleChange}
                autoComplete="name" required
              />
            </div>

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
                placeholder="Min. 6 characters"
                value={form.password} onChange={handleChange}
                autoComplete="new-password" required
              />
            </div>

            <div className="form-group">
              <label htmlFor="role">Role</label>
              <select id="role" name="role" value={form.role} onChange={handleChange} required>
                <option value="" disabled>Select your role</option>
                <option value="USER">USER — Standard access</option>
                <option value="ADMIN">ADMIN — Full control</option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? <span className="spinner"></span> : 'Create Account'}
            </button>
          </form>

          <div className="divider">or</div>
          <div className="auth-footer">
            Already have an account? <Link to="/login">Sign in</Link>
          </div>
        </div>
      </div>
    </>
  )
}
