import { useEffect, useState } from 'react'
import './App.css'

interface User {
  _id: string
  username: string
  email: string
}

interface Hospital {
  _id: number
  name: string
  city: string
  totalBeds: number
  availableBeds: number
}

async function api(url: string, options: RequestInit = {}) {
  const res = await fetch(url, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  const data = await res.json().catch(() => ({}))
  return { ok: res.ok, status: res.status, data }
}

function App() {
  const [user, setUser] = useState<User | null>(null)

  return (
    <main className="container">
      {user ? (
        <Dashboard user={user} onLogout={() => setUser(null)} />
      ) : (
        <Auth onLogin={setUser} />
      )}
    </main>
  )
}

function Auth({ onLogin }: { onLogin: (user: User) => void }) {
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    const body =
      mode === 'login'
        ? { username, password }
        : { username, email, password }

    const { ok, data } = await api(`/${mode}`, {
      method: 'POST',
      body: JSON.stringify(body),
    })

    setLoading(false)

    if (!ok) {
      setError(data.message || 'Something went wrong')
      return
    }

    onLogin(data.user)
  }

  return (
    <div className="card">
      <h1>Hospital Management</h1>
      <div className="tabs">
        <button
          className={mode === 'login' ? 'tab active' : 'tab'}
          onClick={() => setMode('login')}
        >
          Login
        </button>
        <button
          className={mode === 'register' ? 'tab active' : 'tab'}
          onClick={() => setMode('register')}
        >
          Register
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <label>
          Username
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </label>
        {mode === 'register' && (
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>
        )}
        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>
        {error && <p className="error">{error}</p>}
        <button type="submit" className="primary" disabled={loading}>
          {loading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Register'}
        </button>
      </form>
    </div>
  )
}

function Dashboard({
  user,
  onLogout,
}: {
  user: User
  onLogout: () => void
}) {
  const [hospitals, setHospitals] = useState<Hospital[]>([])
  const [form, setForm] = useState({
    name: '',
    city: '',
    totalBeds: '',
    availableBeds: '',
  })
  const [editing, setEditing] = useState<Hospital | null>(null)
  const [error, setError] = useState('')

  async function loadHospitals() {
    const { ok, data } = await api('/hospitals')
    if (ok) setHospitals(data)
  }

  useEffect(() => {
    loadHospitals()
  }, [])

  function handleInput(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')

    const body = {
      name: form.name,
      city: form.city,
      totalBeds: Number(form.totalBeds),
      availableBeds: Number(form.availableBeds),
    }

    const { ok, data } = editing
      ? await api(`/hospitals/${editing._id}`, {
          method: 'PUT',
          body: JSON.stringify(body),
        })
      : await api('/hospitals', {
          method: 'POST',
          body: JSON.stringify(body),
        })

    if (!ok) {
      setError(data.message || data.error || 'Something went wrong')
      return
    }

    setForm({ name: '', city: '', totalBeds: '', availableBeds: '' })
    setEditing(null)
    loadHospitals()
  }

  async function handleDelete(id: number) {
    const { ok } = await api(`/hospitals/${id}`, { method: 'DELETE' })
    if (ok) loadHospitals()
  }

  function startEdit(h: Hospital) {
    setEditing(h)
    setForm({
      name: h.name,
      city: h.city,
      totalBeds: String(h.totalBeds),
      availableBeds: String(h.availableBeds),
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function handleLogout() {
    await api('/logout', { method: 'POST' })
    onLogout()
  }

  return (
    <>
      <header className="topbar">
        <strong>Logged in as {user.username}</strong>
        <button onClick={handleLogout}>Logout</button>
      </header>

      <div className="card">
        <h2>{editing ? `Edit ${editing.name}` : 'Add Hospital'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="grid">
            <label>
              Name
              <input
                name="name"
                value={form.name}
                onChange={handleInput}
                required
              />
            </label>
            <label>
              City
              <input
                name="city"
                value={form.city}
                onChange={handleInput}
                required
              />
            </label>
            <label>
              Total Beds
              <input
                name="totalBeds"
                type="number"
                min="0"
                value={form.totalBeds}
                onChange={handleInput}
                required
              />
            </label>
            <label>
              Available Beds
              <input
                name="availableBeds"
                type="number"
                min="0"
                value={form.availableBeds}
                onChange={handleInput}
                required
              />
            </label>
          </div>
          {error && <p className="error">{error}</p>}
          <div className="actions">
            <button type="submit" className="primary">
              {editing ? 'Update' : 'Add'}
            </button>
            {editing && (
              <button
                type="button"
                onClick={() => {
                  setEditing(null)
                  setForm({ name: '', city: '', totalBeds: '', availableBeds: '' })
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="card">
        <h2>Hospitals ({hospitals.length})</h2>
        {hospitals.length === 0 ? (
          <p className="empty">No hospitals yet. Add one above.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>City</th>
                <th>Beds</th>
                <th>Available</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {hospitals.map((h) => (
                <tr key={h._id}>
                  <td>{h._id}</td>
                  <td>{h.name}</td>
                  <td>{h.city}</td>
                  <td>{h.totalBeds}</td>
                  <td>{h.availableBeds}</td>
                  <td className="row-actions">
                    <button onClick={() => startEdit(h)}>Edit</button>
                    <button onClick={() => handleDelete(h._id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  )
}

export default App
