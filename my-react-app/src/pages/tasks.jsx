import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { api, Auth, formatDate } from '../auth'

export default function TasksPage() {
  const navigate = useNavigate()
  const [tasks,    setTasks]    = useState([])
  const [form,     setForm]     = useState({ title: '', description: '' })
  const [loading,  setLoading]  = useState(false)
  const [fetching, setFetching] = useState(true)
  const [formErr,  setFormErr]  = useState('')
  const [formOk,   setFormOk]   = useState('')
  const [listErr,  setListErr]  = useState('')

  // Redirect if not logged in
  useEffect(() => {
    if (!Auth.isLoggedIn()) navigate('/login')
  }, [navigate])

  // Fetch tasks
  useEffect(() => {
    async function load() {
      setFetching(true)
      try {
        const data = await api('GET', '/tasks')
        setTasks(Array.isArray(data) ? data : (data.tasks || data.content || []))
      } catch (err) {
        setListErr('Could not load tasks: ' + err.message)
      } finally {
        setFetching(false)
      }
    }
    load()
  }, [])

  const handleChange = (e) =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  // Create task
  async function handleAddTask(e) {
    e.preventDefault()
    setFormErr(''); setFormOk('')
    if (!form.title.trim()) { setFormErr('Task title is required.'); return }

    setLoading(true)
    try {
      const newTask = await api('POST', '/tasks', { ...form, status: 'PENDING' })
      setTasks(prev => [newTask, ...prev])
      setForm({ title: '', description: '' })
      setFormOk('Task added!')
      setTimeout(() => setFormOk(''), 2500)
    } catch (err) {
      setFormErr(err.message || 'Failed to create task.')
    } finally {
      setLoading(false)
    }
  }

  // Delete task
  async function deleteTask(id) {
    try {
      await api('DELETE', `/tasks/${id}`)
      setTasks(prev => prev.filter(t => String(t.id) !== String(id)))
    } catch (err) {
      setListErr('Delete failed: ' + err.message)
    }
  }

  // Toggle done
  async function toggleTask(id, isDone) {
    const newStatus = isDone ? 'PENDING' : 'DONE'
    try {
      const updated = await api('PUT', `/tasks/${id}`, { status: newStatus })
      setTasks(prev => prev.map(t =>
        String(t.id) === String(id) ? { ...t, ...updated, status: newStatus } : t
      ))
    } catch (err) {
      setListErr('Could not update task: ' + err.message)
    }
  }

  return (
    <>
      <Navbar />
      <div className="page-wrapper" style={{ alignItems: 'flex-start' }}>
        <div className="tasks-wrapper">

          <h1 className="page-title">My Tasks</h1>
          <p className="page-subtitle">Create and manage everything you need to do.</p>

          <div className="tasks-layout">

            {/* ── LEFT: Form ── */}
            <aside>
              <div className="task-form-card">
                <h3 className="section-label" style={{ marginBottom: '1.25rem' }}>New Task</h3>

                {formErr && <div className="alert alert-error"><span>✕</span>{formErr}</div>}
                {formOk  && <div className="alert alert-success"><span>✓</span>{formOk}</div>}

                <form onSubmit={handleAddTask} noValidate>
                  <div className="form-group">
                    <label htmlFor="title">Title</label>
                    <input
                      type="text" id="title" name="title"
                      placeholder="e.g. Review pull request"
                      value={form.title} onChange={handleChange} required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="description">Description</label>
                    <textarea
                      id="description" name="description"
                      placeholder="Add some details…"
                      rows={3}
                      value={form.description} onChange={handleChange}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? <span className="spinner"></span> : '+ Add Task'}
                  </button>
                </form>
              </div>
            </aside>

            {/* ── RIGHT: List ── */}
            <main>
              <div className="task-list-section">
                <h3 className="section-label" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  All Tasks
                  <span className="count-badge">{tasks.length}</span>
                </h3>

                {listErr && <div className="alert alert-error"><span>✕</span>{listErr}</div>}

                {fetching ? (
                  <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                    <span className="spinner" style={{ borderTopColor: 'var(--accent)', borderColor: 'rgba(79,142,255,0.2)' }}></span>
                  </div>
                ) : tasks.length === 0 ? (
                  <div className="empty-state">
                    <div className="empty-icon">📭</div>
                    <p>No tasks yet. Create your first one!</p>
                  </div>
                ) : (
                  <div className="tasks-list">
                    {tasks.map(task => {
                      const isDone  = task.status === 'DONE' || task.completed === true
                      const statusKey = isDone ? 'done' : task.status === 'IN_PROGRESS' ? 'inprogress' : 'pending'
                      const statusLabel = { done: 'Done', inprogress: 'In Progress', pending: 'Pending' }[statusKey]

                      return (
                        <div className="task-card" key={task.id}>
                          <div
                            className={`task-check ${isDone ? 'done' : ''}`}
                            onClick={() => toggleTask(task.id, isDone)}
                            title={isDone ? 'Mark pending' : 'Mark done'}
                          />
                          <div className="task-body">
                            <div
                              className="task-title-text"
                              style={isDone ? { textDecoration: 'line-through', opacity: 0.5 } : {}}
                            >
                              {task.title}
                            </div>
                            {task.description && (
                              <div className="task-desc">{task.description}</div>
                            )}
                            <div className="task-meta">
                              <span className={`status-badge status-${statusKey}`}>{statusLabel}</span>
                              {task.createdAt && (
                                <span className="task-date">{formatDate(task.createdAt)}</span>
                              )}
                            </div>
                          </div>
                          <div className="task-actions">
                            <button className="btn btn-danger btn-sm" onClick={() => deleteTask(task.id)}>
                              Delete
                            </button>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            </main>

          </div>
        </div>
      </div>
    </>
  )
}
