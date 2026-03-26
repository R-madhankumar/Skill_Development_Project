# DevTrack Frontend Integration Guide

## 📚 Step-by-Step API Connection

Backend is now running on `http://localhost:5000`. Connect your frontend with these exact steps.

---

## Step 1️⃣ Install Axios

```bash
cd frontend
npm install axios
```

---

## Step 2️⃣ Create API Client (`src/api/axios.ts`)

Create this file with auto-token injection:

```typescript
import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:5000/api'
})

// Automatically attach token to every request
api.interceptors.request.use(config => {
  const token = localStorage.getItem('devtrack_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// If token expired, redirect to login
api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('devtrack_token')
      localStorage.removeItem('devtrack_user')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

export default api
```

---

## Step 3️⃣ Connect Student Login Form

In your `StudentLogin.tsx` (or similar):

```typescript
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'

const StudentLogin = () => {
  const [regNo, setRegNo] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      // Backend expects email field, but register number works too
      const res = await api.post('/auth/login', {
        email: regNo,
        password
      })

      // Save token & user to localStorage
      localStorage.setItem('devtrack_token', res.data.token)
      localStorage.setItem('devtrack_user', JSON.stringify(res.data.user))

      // Redirect to dashboard
      navigate('/dashboard')
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleLogin}>
      <input
        type="text"
        placeholder="Register Number"
        value={regNo}
        onChange={e => setRegNo(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        required
      />
      {error && <div className="error">{error}</div>}
      <button disabled={loading}>
        {loading ? 'Logging in...' : 'Login'}
      </button>
    </form>
  )
}

export default StudentLogin
```

---

## Step 4️⃣ Connect Staff Login (with Secret Code)

In your `StaffLogin.tsx`:

```typescript
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'

const StaffLogin = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [secretCode, setSecretCode] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const res = await api.post('/auth/login', {
        email,
        password,
        secretCode
      })

      localStorage.setItem('devtrack_token', res.data.token)
      localStorage.setItem('devtrack_user', JSON.stringify(res.data.user))

      navigate('/staff-dashboard')
    } catch (err: any) {
      setError(err.response?.data?.message || 'Invalid credentials or wrong secret code')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleLogin}>
      <input
        type="email"
        placeholder="Staff Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Secret Code"
        value={secretCode}
        onChange={e => setSecretCode(e.target.value)}
        required
      />
      {error && <div className="error">{error}</div>}
      <button disabled={loading}>
        {loading ? 'Logging in...' : 'Login'}
      </button>
    </form>
  )
}

export default StaffLogin
```

---

## Step 5️⃣ Connect Dashboard to Real Data

Replace hardcoded values in `Dashboard.tsx`:

```typescript
import { useState, useEffect } from 'react'
import api from '../api/axios'

interface Stats {
  xp: number
  github: {
    totalRepos: number
    totalStars: number
    activeDays: number
  }
  leetcode: {
    easy: number
    medium: number
    hard: number
    total: number
  }
}

const Dashboard = () => {
  const [stats, setStats] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get('/students/me')
        setStats(res.data.stats)
      } catch (err) {
        setError('Failed to load stats')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) return <div>Loading...</div>
  if (error) return <div className="error">{error}</div>
  if (!stats) return <div>No stats found</div>

  return (
    <div className="dashboard">
      <h1>Your Dashboard</h1>
      
      {/* Replace your hardcoded numbers with these */}
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total XP</h3>
          <p className="value">{stats.xp}</p>
        </div>

        <div className="stat-card">
          <h3>LeetCode Solved</h3>
          <p className="value">{stats.leetcode.total}</p>
          <p className="detail">Easy: {stats.leetcode.easy} | Medium: {stats.leetcode.medium} | Hard: {stats.leetcode.hard}</p>
        </div>

        <div className="stat-card">
          <h3>GitHub Repos</h3>
          <p className="value">{stats.github.totalRepos}</p>
          <p className="detail">Stars: {stats.github.totalStars} | Active Days: {stats.github.activeDays}</p>
        </div>
      </div>

      {/* Link to profile setup if handles not set */}
      {stats.leetcode.total === 0 && stats.github.totalRepos === 0 && (
        <div className="alert">
          <p>👉 Set your LeetCode & GitHub handles to get real stats!</p>
          <button onClick={() => window.location.href = '/profile-setup'}>
            Go to Profile Setup →
          </button>
        </div>
      )}
    </div>
  )
}

export default Dashboard
```

---

## Step 6️⃣ Create Profile Setup Page

Create `src/pages/ProfileSetup.tsx`:

```typescript
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'

const ProfileSetup = () => {
  const [leetcodeHandle, setLeetcodeHandle] = useState('')
  const [githubHandle, setGithubHandle] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const navigate = useNavigate()

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!leetcodeHandle && !githubHandle) {
      setError('Please enter at least one handle')
      return
    }

    setLoading(true)
    setError('')

    try {
      await api.put('/students/handles', {
        leetcodeHandle: leetcodeHandle || undefined,
        githubHandle: githubHandle || undefined
      })

      setSuccess(true)
      setTimeout(() => {
        navigate('/dashboard')
      }, 2000)
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to save handles')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="profile-setup">
      <div className="setup-container">
        <h1>📊 Complete Your Profile</h1>
        <p>Your stats are fetched from LeetCode and GitHub. Add your usernames below.</p>

        <form onSubmit={handleSave}>
          <div className="form-group">
            <label>LeetCode Username</label>
            <input
              type="text"
              placeholder="e.g., tourist"
              value={leetcodeHandle}
              onChange={e => setLeetcodeHandle(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>GitHub Username</label>
            <input
              type="text"
              placeholder="e.g., R-madhankumar"
              value={githubHandle}
              onChange={e => setGithubHandle(e.target.value)}
            />
          </div>

          {error && <div className="error">{error}</div>}
          {success && <div className="success">✅ Profile updated! Redirecting...</div>}

          <button type="submit" disabled={loading}>
            {loading ? '⏳ Syncing Stats...' : '✅ Save & Sync Stats'}
          </button>
        </form>

        <div className="info-box">
          <h3>💡 How it works</h3>
          <ul>
            <li>We fetch your LeetCode problems solved (Easy/Medium/Hard)</li>
            <li>We fetch your GitHub repos, stars, and activity days</li>
            <li>XP is calculated automatically: Easy=2pts, Medium=5pts, Hard=10pts, Repos=3pts each, Stars=1pt each, Activity=2pts/day</li>
            <li>Stats sync every time you update your handles</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default ProfileSetup
```

---

## Step 7️⃣ Create Staff Panel (Student Roster + Export)

Create `src/pages/StaffPanel.tsx`:

```typescript
import { useState, useEffect } from 'react'
import api from '../api/axios'

interface StudentData {
  id: string
  name: string
  email: string
  regNo: string
  dept: string
  year: number
  section: string
  batch: string
  xp: number
  leetcode: { total: number }
  github: { totalRepos: number; activeDays: number }
}

const StaffPanel = () => {
  const [students, setStudents] = useState<StudentData[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [exporting, setExporting] = useState(false)

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await api.get('/staff/students')
        setStudents(res.data)
      } catch (err) {
        setError('Failed to load students')
      } finally {
        setLoading(false)
      }
    }

    fetchStudents()
  }, [])

  const handleExport = async () => {
    setExporting(true)
    try {
      // Open CSV download in new tab/window
      window.open('http://localhost:5000/api/staff/export', '_blank')
    } catch (err) {
      alert('Export failed')
    } finally {
      setExporting(false)
    }
  }

  if (loading) return <div>Loading...</div>
  if (error) return <div className="error">{error}</div>

  return (
    <div className="staff-panel">
      <div className="header">
        <h1>📊 Student Performance Panel</h1>
        <button onClick={handleExport} disabled={exporting} className="export-btn">
          {exporting ? '⏳ Exporting...' : '⬇️ Export to Excel'}
        </button>
      </div>

      <div className="stats-summary">
        <p><strong>Total Students:</strong> {students.length}</p>
        <p><strong>Avg XP:</strong> {Math.round(students.reduce((a, s) => a + s.xp, 0) / students.length)}</p>
      </div>

      <table className="students-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Reg No</th>
            <th>Dept</th>
            <th>Year</th>
            <th>XP</th>
            <th>LeetCode</th>
            <th>GitHub</th>
            <th>Activity</th>
          </tr>
        </thead>
        <tbody>
          {students.map(student => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.regNo}</td>
              <td>{student.dept}</td>
              <td>{student.year}</td>
              <td className="xp-badge">{student.xp}</td>
              <td>{student.leetcode.total} solved</td>
              <td>{student.github.totalRepos} repos</td>
              <td>{student.github.activeDays} days</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default StaffPanel
```

---

## Step 8️⃣ Update Protected Route (ProtectedRoute.tsx)

```typescript
import { Navigate } from 'react-router-dom'

interface ProtectedRouteProps {
  children: React.ReactNode
  requiredRole?: 'student' | 'staff'
}

const ProtectedRoute = ({ children, requiredRole }: ProtectedRouteProps) => {
  const token = localStorage.getItem('devtrack_token')
  const userStr = localStorage.getItem('devtrack_user')
  const user = userStr ? JSON.parse(userStr) : null

  if (!token || !user) {
    return <Navigate to="/login" />
  }

  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to={user.role === 'staff' ? '/staff-dashboard' : '/dashboard'} />
  }

  return <>{children}</>
}

export default ProtectedRoute
```

---

## Step 9️⃣ Update Routes in App.tsx

```typescript
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'

// Import your pages
import Login from './pages/Login'
import StaffLogin from './pages/StaffLogin'
import Dashboard from './pages/Dashboard'
import ProfileSetup from './pages/ProfileSetup'
import Leaderboard from './pages/Leaderboard'
import Projects from './pages/Projects'
import StaffPanel from './pages/StaffPanel'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/staff-login" element={<StaffLogin />} />

        {/* Protected student routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute requiredRole="student">
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile-setup"
          element={
            <ProtectedRoute requiredRole="student">
              <ProfileSetup />
            </ProtectedRoute>
          }
        />
        <Route
          path="/leaderboard"
          element={
            <ProtectedRoute requiredRole="student">
              <Leaderboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/projects"
          element={
            <ProtectedRoute requiredRole="student">
              <Projects />
            </ProtectedRoute>
          }
        />

        {/* Protected staff routes */}
        <Route
          path="/staff-dashboard"
          element={
            <ProtectedRoute requiredRole="staff">
              <StaffPanel />
            </ProtectedRoute>
          }
        />

        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
```

---

## 🧪 Quick Test Checklist

After connecting, test these flows in your browser:

- [ ] Register new student → auto login → redirects to dashboard
- [ ] Dashboard shows 0 XP initially
- [ ] Click "Go to Profile Setup"
- [ ] Enter your LeetCode handle → XP updates
- [ ] Enter your GitHub handle → more XP updates
- [ ] Log out, log back in → stats persist
- [ ] Staff login with secret code
- [ ] Staff sees student in table
- [ ] Export button downloads CSV

---

## 📱 API Response Examples

### Register / Login
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "67a8...",
    "name": "Madhan Kumar",
    "email": "madhan@srm.edu.in",
    "role": "student",
    "regNo": "922523205082",
    "dept": "CSE",
    "year": 2,
    "section": "A",
    "batch": "2023-27"
  }
}
```

### Get Profile (`/students/me`)
```json
{
  "user": { /* same as above */ },
  "stats": {
    "xp": 55,
    "github": {
      "totalRepos": 12,
      "totalStars": 45,
      "activeDays": 30
    },
    "leetcode": {
      "easy": 20,
      "medium": 10,
      "hard": 2,
      "total": 32
    }
  }
}
```

### Get Students (`/staff/students`)
```json
[
  {
    "id": "67a8...",
    "name": "Madhan Kumar",
    "regNo": "922523205082",
    "dept": "CSE",
    "year": 2,
    "xp": 55,
    "leetcode": { "total": 32 },
    "github": { "totalRepos": 12, "activeDays": 30 }
  }
  // ... more students
]
```

---

That's it! You now have everything to connect the frontend to  the backend. 🚀
