// ─── API BASE URL ─────────────────────────────────────────
export const API_BASE = 'http://localhost:2426'

// ─── AUTH HELPERS ─────────────────────────────────────────
export const Auth = {
  setToken  : (token) => localStorage.setItem('tf_token', token),
  getToken  : ()      => localStorage.getItem('tf_token'),
  setUser   : (user)  => localStorage.setItem('tf_user', JSON.stringify(user)),
  getUser: () => {
  try {
    return JSON.parse(localStorage.getItem('tf_user') || 'null')
  } catch {
    return null
  }
},
  clear     : ()      => {
    localStorage.removeItem('tf_token')
    localStorage.removeItem('tf_user')
  },
  isLoggedIn: ()      => !!localStorage.getItem('tf_token'),
}

// ─── HTTP HELPER ──────────────────────────────────────────
export async function api(method, path, body = null) {
  const headers = { 'Content-Type': 'application/json' }

  const token = Auth.getToken()
  if (token) headers['Authorization'] = `Bearer ${token}`

  const options = { method, headers }

  if (body) {
    options.body = JSON.stringify(body)
  }

  const res = await fetch(API_BASE + path, options)

  const data = await res.json().catch(() => ({}))

  if (!res.ok) {
    throw new Error(data.message || data.error || `HTTP ${res.status}`)
  }

  return data
}

// ─── FORMAT DATE ──────────────────────────────────────────
export function formatDate(iso) {
  if (!iso) return ''

  return new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })
}