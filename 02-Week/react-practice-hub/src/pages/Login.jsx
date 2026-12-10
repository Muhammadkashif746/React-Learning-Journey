import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import DayCard from '../components/DayCard'
import { useApp } from '../context'

const code = `<Route path="dashboard" element={
  <ProtectedRoute><Dashboard /></ProtectedRoute>
} />

// No user? Redirect:
<Navigate to="/login" state={{ from: location.pathname }} replace />`

export default function Login() {
  const [name, setName] = useState('')
  const { login } = useApp()
  const navigate = useNavigate()
  const location = useLocation()

  function handleSubmit(e) {
    e.preventDefault()
    if (!name.trim()) return
    login(name.trim())
    navigate(location.state?.from || '/dashboard', { replace: true })
  }

  return (
    <DayCard day={10} title="Log in" learned="React Router gives each page its own URL. Protected routes send logged-out visitors here, then bring them back after login. This is a practice login, not real security." code={code}
      steps={["I set up all routes in App.jsx with a shared Layout.", "ProtectedRoute redirects to /login with <Navigate> if nobody is logged in.", "I save the page you wanted in the route state, so login sends you back there.", "/shop/:id uses useParams, and the * route is the 404 page."]}
      challenge="Add a /profile page that is also protected."
    >
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="flex-1 rounded border border-stone-300 bg-transparent px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent dark:border-white/20" />
        <button className="rounded bg-accent dark:text-stone-900 px-4 py-2 hover:opacity-90 font-medium text-white">Log in</button>
      </form>
    </DayCard>
  )
}
